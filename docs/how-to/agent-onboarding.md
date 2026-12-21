# Onboard a fresh agent

Use this guide when asked for onboarding or a project introduction. Output a report in Korean unless the contributor asks otherwise. Treat the repository as sufficient context.

## Inspect without changing anything

1. Read [AGENTS.md](../../AGENTS.md), [GOAL.md](../../GOAL.md), a README, [Contributing](../../CONTRIBUTING.md) and the [documentation index](../index.md). Follow the workflow, roadmap, foundation and capture links. Do not restart this guide when a link points back here.
2. From a checkout, inspect the revision, branch, working tree and tracked files with the following read-only commands. Read package metadata, TypeScript configuration and the source files those paths identify. With a repository connector, use the available ref and file reads instead. If the revision or local state is unavailable, say so.
3. With read access to Linear, confirm team Relay, project Relay MVP and [REL-1](https://linear.app/mercuryk/issue/REL-1). Otherwise mark live status unknown and use the repository exercise. Do not infer completion from the roadmap or create a replacement issue.
4. Do not install dependencies, run tests, modify files, sync branches, post messages, change external state or read secrets during this analysis. Separate setup and implementation require their own request. Never include private paths or unrelated workspace data in a shared report.

```sh
git rev-parse HEAD
git status --short --branch
git ls-files
```

## Return one short report and stop

- **Evidence** — revision, local differences if visible, access limits, and paths supporting each implementation claim. Report unexecuted checks as unverified.
- **Purpose** — who uses Relay and why the contributors are learning AI transformation (AX) through it.
- **Product** — trace a private idea from a compatible remote agent to desktop and selective sharing. Contrast an advertising reply with design work requiring an Issue. Explain what stays private, what AI suggests and who authorizes action.
- **Scope** — separate implemented behavior, proposed milestones, unresolved choices and live Linear status. Identify the first desktop release and the later remote capture goal.
- **Collaboration** — explain the three rotating roles, learning modes, documentation ownership and one example of individual portfolio evidence.
- **Next action** — point to the [first exercise](../tutorials/first-linear-issue.md). Leave the retry response undecided. Do not begin the exercise automatically.

## Check documentation guidance without editing

In the report, cite the [documentation impact check](../project/WORKFLOW.md#documentation-impact). For a changed setup command, identify the guide and examples to update in the same PR. For an internal rename with unchanged behavior, explain when the existing docs remain accurate. Report how you found the instructions (automatic, explicit prompt or unknown). This checks discovery only. Leave files and issues untouched.

## Compare across machines

Compare all four reports against the same commit. Look for agreement on behavior and stopping points. At bootstrap, a setup test is the only executable example. If reports disagree, compare the cited source before changing a rule. A local tool or personal note cannot silently become a project prerequisite.
