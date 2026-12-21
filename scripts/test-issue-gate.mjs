import { execFileSync, spawnSync } from 'node:child_process'
import { cpSync, mkdtempSync, rmSync, readFileSync, writeFileSync } from 'node:fs'
import test from 'node:test'
import assert from 'node:assert/strict'
import { checkMessage, checkPR, verifyIssue } from './issue-gate.mjs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const branch = 'chore/REL-7-issue-gate'
const title = '[REL-7] Enforce the issue gate'
const reflection = ['반복되는 누락을 줄이려 했다.', '처음엔 번호만 확인했다.', '없는 번호도 통과해서 조회를 분리했다.'].join('\n')
const body = '## Linear 이슈\nREL-7\n\n## 작성자 기록\n'+reflection+'\n\n## 검증\nNode tests passed\n\n## 문서 영향\nUpdated the workflow\n\n## 남은 위험\nHooks are optional'
const pr = {head:{ref:branch},title,body}
test('branch and subject must agree', () => {
  assert.equal(checkMessage(branch,title),'REL-7')
  for (const bad of ['dev','main','','feat/no-id','feat/REL-0-x',branch+';echo']) {
    assert.throws(()=>checkMessage(bad,title))
  }
  for (const bad of ['text','[REL-70] text','[REL-7] ', 'text\n'+title]) {
    assert.throws(()=>checkMessage(branch,bad))
  }
})
test('PR requires an exact issue and completed template', () => {
  assert.equal(checkPR({...pr,body:body.replaceAll('\n','\r\n')}),'REL-7')
  for (const bad of [null,'',body.replace('REL-7','REL-77'),body.replace('Node tests passed','<!-- TODO -->'),body+'\n## Linear 이슈\nREL-8']) {
    assert.throws(()=>checkPR({...pr,body:bad}))
  }
})
test('PR rejects unclosed comments before counting required fields', () => {
  const check = text => checkPR({...pr, body:text})
  const hint = '<!-- 안내\n두 번째 줄 -->\n'
  assert.equal(check(body.replace(reflection, hint + reflection)), 'REL-7')
  for (const invalid of [
    body.replace(reflection, '<!--' + reflection),
    body.replace('Node tests passed', hint + '<!-- Node tests passed'),
    body + '\n<!--'
  ]) {
    assert.throws(() => check(invalid), /Unclosed HTML comment/)
  }
})
test('Linear must confirm the same issue in Relay MVP', async () => {
  const issue = {identifier:'REL-7',team:{key:'REL'},project:{id:'project'}}
  const response = data => async () => Response.json(data)
  await verifyIssue('REL-7','key','project',response({data:{issue}}))
  for (const bad of [null,{...issue,identifier:'REL-8'},{...issue,project:null},{...issue,team:{key:'OTHER'}}]) {
    await assert.rejects(verifyIssue('REL-7','key','project',response({data:{issue:bad}})))
  }
  await assert.rejects(verifyIssue('REL-7','key','project',response({errors:[{}],data:{issue}})))
  await assert.rejects(verifyIssue('REL-7','','project',response({data:{issue}})))
  await assert.rejects(verifyIssue('REL-7','key','project',async()=>new Response('',{status:503})))
})


test('real commits in a disposable clone enforce the subject and branch', t => {
  const cwd = mkdtempSync(join(tmpdir(), 'relay hooks '))
  t.after(() => rmSync(cwd, {recursive:true, force:true}))
  const options = {cwd,stdio:'pipe',env:{...process.env,GIT_CONFIG_GLOBAL:'/dev/null',GIT_CONFIG_NOSYSTEM:'1'}}
  const git = (...args) => execFileSync('git',args,options)
  for (const name of ['.githooks','scripts']) cpSync(name,join(cwd,name),{recursive:true})
  git('init','-b','dev')
  git('config','user.name','Test')
  git('config','user.email','test@example.invalid')
  const install = () => execFileSync(process.execPath,['scripts/install-hooks.mjs'],options)
  git('config','core.hooksPath','existing')
  assert.throws(install,/Existing hooks path/)
  git('config','--unset','core.hooksPath')
  install()
  install()
  const commit = msg => git('commit','--allow-empty','-m',msg)
  assert.throws(()=>commit(title),/issue branch/)
  git('switch','-c',branch)
  assert.throws(()=>commit('No issue'),/Start the subject/)
  assert.throws(()=>commit('[REL-8] Other issue'),/Start the subject/)
  commit(title)
  assert.equal(git('rev-list','--count','HEAD').toString().trim(),'1')
})

test('require three to five Korean lines after stripping template hints', () => {
  const check = text => checkPR({...pr,body:body.replace(reflection,text)})
  for (const bad of ['하나\n둘','하나\n둘\n<!-- 셋 -->','one\ntwo\nthree',reflection+'\n넷\n다섯\n여섯']) {
    assert.throws(()=>check(bad))
  }
  assert.equal(check(reflection+'\n넷\n다섯'),'REL-7')
})


test('real template and trusted event publish a head status without live credentials', t => {
  const root = mkdtempSync(join(tmpdir(), 'relay-event-'))
  t.after(() => rmSync(root, {recursive:true, force:true}))
  const template = readFileSync('.github/pull_request_template.md', 'utf8')
  assert.throws(() => checkPR({...pr, body: template}))
  const values = ['REL-7', reflection, '테스트', '문서', '위험']
  const filled = template.replace(/<!--[\s\S]*?-->/g, () => values.shift())
  const file = join(root,'event.json')
  const sha = 'a'.repeat(40)
  const mock = join(root,'mock.mjs')
  writeFileSync(mock, `
    globalThis.fetch = async (url, config) => {
      if (url.startsWith('https://api.github.com/repos/kssk3/Relay/pulls?')) {
        return Response.json(JSON.parse(process.env.CURRENT))
      }
      if (url === 'https://api.linear.app/graphql') {
        return Response.json({data:{issue:{identifier:'REL-7',team:{key:'REL'},project:{id:'project'}}}})
      }
      if (url !== 'https://api.github.com/repos/kssk3/Relay/statuses/${sha}') throw Error('Wrong endpoint')
      console.log(JSON.parse(config.body).state)
      return new Response()
    }`)
  const active = {...pr,number:7,head:{ref:branch,sha},base:{ref:'dev'},body:filled}
  const invalid = {...active,body:template}
  for (const [event,current,result] of [
    [active,[active],'success'],
    [invalid,[invalid],'failure'],
    [active,[invalid],'failure'],
    [active,[active,{...invalid,number:8}],'failure'],
    [active,[],'failure']
  ]) {
    writeFileSync(file,JSON.stringify({repository:{full_name:'kssk3/Relay'},pull_request:event}))
    const run = spawnSync(process.execPath,['--import',mock,'scripts/check-linear-pr.mjs'],{
      encoding:'utf8',env:{GITHUB_EVENT_PATH:file,GITHUB_TOKEN:'fake',LINEAR_READ_KEY:'fake',
        RELAY_PROJECT_ID:'project',CURRENT:JSON.stringify(current)}
    })
    assert.equal(run.stdout.trim(),'pending\n'+result,run.stderr)
    assert.equal(run.status,result === 'success' ? 0 : 1)
  }
})

test('uncommented author hints cannot count as a reflection', () => {
  const template = readFileSync('.github/pull_request_template.md', 'utf8')
  const hints = template.match(/## 작성자 기록\s*<!--([\s\S]*?)-->/)[1].trim()
  assert.throws(() => checkPR({...pr, body:body.replace(reflection,hints)}))
})
