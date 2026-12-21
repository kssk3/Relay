import { spawnSync, execFileSync } from 'node:child_process'
import { chmodSync, existsSync, readdirSync } from 'node:fs'

const git = (...args) => execFileSync('git', args, {encoding:'utf8'}).trim()
const current = spawnSync('git', ['config','--get','core.hooksPath'], {encoding:'utf8'})
if (current.status !== 1 && (current.status !== 0 || current.stdout.trim() !== '.githooks')) {
  throw Error('Existing hooks path or Git error. Inspect git config --show-origin --get core.hooksPath first.')
}
if (current.status === 1) {
  const hooks = git('rev-parse','--git-path','hooks')
  if (existsSync(hooks) && readdirSync(hooks).some(name => !name.endsWith('.sample'))) {
    throw Error('Existing Git hooks found. Integrate the Relay check without replacing them.')
  }
}
chmodSync('.githooks/commit-msg', 0o755)
git('config','--local','core.hooksPath','.githooks')
console.log('Relay commit-msg enabled for this clone and its linked worktrees.')
