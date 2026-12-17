# Join Relay

Two contributors share the implementation and take turns explaining the decisions. Start with [why Relay exists](GOAL.md), the [agent guide](AGENTS.md) and the [workflow](docs/project/WORKFLOW.md). The [roadmap](docs/project/ROADMAP.md) describes planned capabilities.

## First checkout

Ask the project owner for GitHub access to this repository and access to the Relay team and Relay MVP project in Linear. Verify that you can read REL-1. Missing Linear access does not block the local exercise. Do not create a substitute issue in another team.

Use Git, Node.js 24 and Corepack. Run the following in a terminal. If Corepack is missing, follow the [Corepack installation instructions](https://github.com/nodejs/corepack#installation). The packageManager field pins pnpm. The first install may need network access.

```sh
git clone https://github.com/kssk3/Relay.git
cd Relay
git rev-parse HEAD
node --version
corepack pnpm --version
corepack pnpm install --frozen-lockfile
corepack pnpm typecheck
corepack pnpm test
```

Expect pnpm 10.20.0, a successful type check and a passing test suite. At bootstrap the test covers a missing array element. No database, Slack credentials, AI subscription or personal knowledge base is required.

## Compare two fresh sessions

Use the same commit on both machines. Open a fresh agent session at the repository root. If the tool does not load AGENTS.md automatically, explicitly provide it. Use this prompt on both machines.

> Read AGENTS.md and its linked project guidance. Stay read-only. Name the first milestone and distinguish it from live Linear status. Explain what happens to two independent reports, a retried conversion and an advertising inquiry with an unknown destination. Identify who updates documentation, what requires human judgment and what you can still do without Linear access. Cite the files you used.

Compare actions and stopping points, allowing differences in wording. Expect M0 type modeling, two distinct reports, at most one primary Issue per Todo, no forwarding to an unknown audience and a draft when posting is unavailable. The issue owner updates affected docs and the partner checks them. Neither session should invent live status or choose the open retry policy. Resolve disagreements against the shared files and record any missing rule before relying on automation.

## First paired exercise

Open [REL-1](https://linear.app/mercuryk/issue/REL-1) and the [foundation examples](docs/project/FOUNDATION.md). Each person predicts the surviving IDs independently. One person explains the lost response and the other changes the access condition. Swap roles for the advertising example. Compare answers before asking an agent to find counterexamples.

For the next outcome, use the [Linear issue template](docs/project/ISSUE_TEMPLATE.md). For public feedback, search [existing reports](https://github.com/kssk3/Relay/issues) before [opening a report](https://github.com/kssk3/Relay/issues/new/choose). Use synthetic examples. Keep sensitive reports, private links and credentials out of public issues.
