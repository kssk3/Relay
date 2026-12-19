import { readFileSync } from 'node:fs'
import { checkPR, verifyIssue } from './issue-gate.mjs'

const { GITHUB_EVENT_PATH, GITHUB_TOKEN, LINEAR_READ_KEY, RELAY_PROJECT_ID } = process.env
const { pull_request: pr, repository } = JSON.parse(readFileSync(GITHUB_EVENT_PATH, 'utf8'))
if (repository.full_name !== 'kssk3/Relay' || pr.base.ref !== 'dev' || !/^[a-f0-9]{40}$/.test(pr.head.sha)) {
  throw Error('Unexpected pull request target.')
}

// pull_request_target runs on the base. Publish the result on the actual head.
async function status(state) {
  const response = await fetch('https://api.github.com/repos/kssk3/Relay/statuses/' + pr.head.sha, {
    method: 'POST', redirect: 'error', signal: AbortSignal.timeout(10000),
    headers: {Authorization: 'Bearer ' + GITHUB_TOKEN, 'Content-Type':'application/json'},
    body: JSON.stringify({state, context:'relay/linear-issue', description:'Relay issue and PR template'})
  })
  if (!response.ok) throw Error('Could not publish the issue check.')
}

// A commit status is shared by every PR pointing to that commit.
async function currentPR() {
  const response = await fetch('https://api.github.com/repos/kssk3/Relay/pulls?state=open&base=dev&per_page=100', {
    headers: {Authorization: 'Bearer ' + GITHUB_TOKEN},
    redirect: 'error', signal: AbortSignal.timeout(10000)
  })
  if (!response.ok || response.headers.get('link')?.includes('rel="next"')) {
    throw Error('Cannot verify all open dev pull requests.')
  }
  const matching = (await response.json()).filter(item => item.head.sha === pr.head.sha)
  if (matching.length !== 1 || matching[0].number !== pr.number) {
    throw Error('Use a unique head commit for each open dev PR and rerun the current check.')
  }
  return checkPR(matching[0])
}

await status('pending')
try {
  const id = await currentPR()
  await verifyIssue(id, LINEAR_READ_KEY, RELAY_PROJECT_ID)
  if (await currentPR() !== id) throw Error('Issue changed during verification.')
} catch (error) {
  await status('failure')
  throw error
}
await status('success')
