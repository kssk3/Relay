# Why Relay exists

Build a small internal service where an employee can report a problem once and follow it through to resolution. Use that service to learn TypeScript deeply enough to design, explain and change the system independently.

## The problem that started it

“I entered the wrong email during signup. When I go back, I can’t edit the field.”

The employee knows what went wrong. They may have no idea which team owns the form or how to write an engineering ticket. If the report stays in chat, the team can lose the context and the employee has to ask for updates.

Relay keeps the original request visible to its author. The employee chooses what to share from a private Todo. A reviewer decides whether to connect it to an Issue. The delivery team can work on the fix while the employee follows progress and reports whether it helped.

## Why build it ourselves?

One small product lets the learner follow the same decision through a TypeScript type, a browser route, an HTTP request, a permission check and a SQL transaction. A lost response after a successful write makes each layer's guarantees tangible.

Study products and open-source implementations to discover problems early. Spend the saved time understanding design choices, reproducing failures and testing a simpler alternative. Agents can accelerate setup. The learner owns the critical decisions and must be able to change the solution without relying on a generated answer.

A useful internal tool and a portfolio of reproducible engineering decisions are long-term outcomes. The first proof is much smaller.

## What counts as progress?

- **Product** — One employee submits a Todo, an authorized reviewer links it to an Issue, and the employee can check progress without seeing another person's private report.
- **Reliability** — Retrying a conversion after a lost response creates no second primary Issue. Two people reporting the same symptom still have two reports.
- **Learning** — The learner can trace that request, explain where a guarantee is enforced, reproduce a failure and adapt the implementation when a requirement changes.

## When the work drifts

Before expanding an issue, answer three questions.

1. **Purpose** — Which user problem or skill from this document would the change address?
2. **Timing** — Which example in the active issue needs it now?
3. **Evidence** — What could the requester do or the learner explain after the change that they cannot today?

If the connection is weak, name the detour in one sentence and return to the smallest unfinished example in the current issue. If the proposed change genuinely changes the goal, surface the tradeoff for the owner to decide. Keep the original motivation intact when updating this document.

For example, a retry experiment helps explain the first conversion rule. Building a Slack bot to run that experiment adds a new channel before the rule is clear. Keep the bot on the [roadmap](docs/project/ROADMAP.md) and test the rule with two calls first.
