# Why Relay exists

Capture an idea wherever it occurs. Let its author decide what becomes team work, then follow it to an answer or a delivered change. The first client is a desktop app. A compatible personal agent should be able to capture a Todo while that app is closed.

## Why learn as a team?

We bring different professional experience and basic technical skills. We practice AI transformation (AX) by bringing real workflow problems to the group, doing a task manually, using an agent for repeatable steps and checking what changed. Each of us develops depth in one area and learns to trace, test and change work in the others. Everyone designs, implements and validates across rotating roles. We learn Linear together. TypeScript is our common language for tracing decisions across boundaries.

Each contributor should leave with an individual portfolio case. Preserve a sanitized baseline, the decision you owned, the agent's contribution, a peer challenge, a failure or tradeoff and reproducible evidence. Report measured results only. A portfolio can explain an unsuccessful experiment.

## The problem that started it

“I entered the wrong email during signup. When I go back, I can’t edit the field.”

The employee knows what went wrong. They may have no idea which team owns the form or how to write an engineering ticket. If the report stays in chat, the team can lose the context and the employee has to ask for updates.

Relay keeps the original request visible to its author. The employee chooses what to share from a private Todo. A reviewer decides whether to connect it to an Issue. The delivery team can work on the fix while the employee follows progress and reports whether it helped.

## What changed as we explored the problem?

A designer needs a reference and a target placement. An advertising team might only need to answer a booking inquiry. Both need the original context, an owner and a way to report the result. A Todo preserves that responsibility even when no Issue is needed. Keep the kind of request separate from the team that handles it so a reorganization does not change what people asked for.

Our own collaboration is a source of examples. When a handoff fails, record the missing information and compare how another tool handles it before adding a feature.

## Why build it ourselves?

One small product lets each contributor follow the same decision through a TypeScript type, desktop input, a route, an HTTP request, a permission check and a SQL transaction. A lost response after a successful write makes each layer's guarantees tangible.

Study products and open-source implementations to discover problems early. Spend the saved time understanding design choices, reproducing failures and testing a simpler alternative. Agents can accelerate setup. Each contributor owns the critical decisions and must be able to change the solution without relying on a generated answer.

A useful internal tool and a portfolio of reproducible engineering decisions are long-term outcomes. The first proof is much smaller.

## What counts as progress?

- **Personal capture** — Save locally, reopen the app and find the Todo. Later, capture remotely with the desktop closed and see one synchronized item on return.
- **Team work** — One employee submits a Todo, an authorized reviewer links it to an Issue, and the employee can check progress without seeing another person's private report.
- **Reliability** — Retrying a conversion after a lost response creates no second primary Issue. Two people reporting the same symptom still have two reports.
- **Learning** — Each contributor can trace that request, explain where a guarantee is enforced, reproduce a failure and adapt the implementation when a requirement changes.
- **Collaboration** — A partner can resume from the repository and the shared issue, explain the decision and test a variation without private chat history.

## When the work drifts

Before expanding an issue, answer three questions.

1. **Purpose** — Which user problem or skill from this document would the change address?
2. **Timing** — Which example in the active issue needs it now?
3. **Evidence** — What could the requester do or the learner explain after the change that they cannot today?

If the connection is weak, name the detour in one sentence and return to the smallest unfinished example in the current issue. If the proposed change genuinely changes the goal, surface the tradeoff for the team to resolve. Keep the original motivation intact when updating this document.

For example, a retry experiment helps explain the first conversion rule. Building a Slack bot to run that experiment adds a new channel before the rule is clear. Keep the bot on the [roadmap](docs/project/ROADMAP.md) and test the rule with two calls first.
