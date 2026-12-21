# Join Relay

Contributors with different professional backgrounds rotate implementation, learning and product validation. Basic Git and coding knowledge is assumed. Linear experience is optional. Start with [why Relay exists](GOAL.md), the [agent guide](AGENTS.md) and the [workflow](docs/project/WORKFLOW.md). The [roadmap](docs/project/ROADMAP.md) describes planned capabilities.

## Start with your agent

In a fresh session at the repository root, paste the following.

```text
Read AGENTS.md and docs/how-to/agent-onboarding.md. Run the read-only onboarding in Korean.
```

Compare all four reports at the same revision. Follow the [documentation index](docs/index.md) to choose a tutorial, task guide, reference or explanation.

If your tool does not load repository instructions automatically, start each change with this prompt.

```text
Read AGENTS.md and follow its links for this issue. Before handoff or PR preparation, apply docs/project/WORKFLOW.md under Documentation impact to the final diff. Report affected pages and checks or explain why the guidance remains accurate. Do not publish.
```

The [documentation impact check](docs/project/WORKFLOW.md#documentation-impact) works from the checkout without personal notes. Repeat it after review edits.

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

## First team exercise

Use the [Linear walkthrough](docs/tutorials/first-linear-issue.md) with [REL-1](https://linear.app/mercuryk/issue/REL-1). Predict independently before comparing. Capture one decision and one counterexample per role. Rotate roles on the next outcome.

For the next outcome, use the [Linear issue template](docs/project/ISSUE_TEMPLATE.md). For public feedback, search [existing reports](https://github.com/kssk3/Relay/issues) before [opening a report](https://github.com/kssk3/Relay/issues/new/choose). Use synthetic examples. Keep sensitive reports, private links and credentials out of public issues.
