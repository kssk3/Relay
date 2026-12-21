import { readFileSync } from 'node:fs'

const branchPattern = /^(?:feat|fix|chore|docs|refactor|security|test|spike)\/(REL-[1-9]\d{0,8})-[a-z0-9]+(?:-[a-z0-9]+)*$/

export function checkMessage(branch, message) {
  const id = branchPattern.exec(branch)?.[1]
  if (!id) throw Error('Use an issue branch such as docs/REL-7-update-guide from dev.')
  const subject = message.split(/\r?\n/, 1)[0].trim()
  if (!subject.startsWith('[' + id + '] ')) {
    throw Error('Start the subject with [' + id + '] followed by a summary.')
  }
  return id
}

export function checkPR(pr) {
  const id = checkMessage(pr.head.ref, pr.title)
  const hints = readFileSync(new URL('../.github/pull_request_template.md', import.meta.url), 'utf8')
    .replaceAll('<!--','').replaceAll('-->','').split('\n').map(line => line.trim())
  const text = (pr.body ?? '').replaceAll('\r','').replace(/<!--[\s\S]*?(-->|$)/g, (_, end) => {
    if (!end) throw Error('Unclosed HTML comment in PR body.')
    return ''
  })
  const fields = text.split(/^## /m)
  const headings = ['Linear 이슈','작성자 기록','검증','문서 영향','남은 위험']
  if (fields.length !== headings.length + 1 || fields.shift().trim()) throw Error('Use the Relay PR template.')
  for (const [i, heading] of headings.entries()) {
    const [name,...lines] = fields[i].split('\n')
    const value = lines.join('\n').trim()
    if (heading === '작성자 기록') {
      const notes = lines.map(line => line.trim()).filter(Boolean)
      if (notes.length < 3 || notes.length > 5 || notes.some(line => hints.includes(line) || !/[가-힣]/u.test(line))) {
        throw Error('작성자가 직접 한국어로 3~5줄을 작성해 주세요.')
      }
    }
    if (name.trim() !== heading || !value || (i === 0 && value !== id)) {
      throw Error('Complete PR section: ' + heading + (i === 0 ? ' with ' + id : ''))
    }
  }
  return id
}

export async function verifyIssue(id, key, project, request = fetch) {
  if (!key || !project) throw Error('Configure Linear read access and project ID.')
  const res = await request('https://api.linear.app/graphql', {
    method: 'POST', redirect: 'error', signal: AbortSignal.timeout(10000),
    headers: {Authorization:key, 'Content-Type':'application/json'},
    body: JSON.stringify({
      query: 'query($id:String!){ issue(id:$id){ identifier team { key } project { id } } }',
      variables: {id}
    })
  })
  if (!res.ok) throw Error('Linear lookup failed.')
  const {data, errors} = await res.json()
  const issue = data?.issue
  if (errors?.length || issue?.identifier !== id || issue.team?.key !== 'REL' || issue.project?.id !== project) {
    throw Error('Cannot confirm a Relay MVP issue.')
  }
}
