# Relay agent guide v1.2

Start here on every Relay task. Read [GOAL.md](GOAL.md) first to understand why the project exists and how to recognize drift.

## Find the right context

- For planning or implementation, read the [workflow](docs/project/WORKFLOW.md) for delivery rules and the [roadmap](docs/project/ROADMAP.md) for scope. Check the current Linear issue and its learning mode. Use the [foundation exercises](docs/project/FOUNDATION.md) for M0.
- For a question, answer in Korean by default. Ground the explanation in the relevant project document and point to the section or file. Check the actual code, tests or Linear status before claiming what works or what is complete. Flag discrepancies between plans and observed behavior.
- If a suggestion would take the project off course, apply the [drift check](GOAL.md#when-the-work-drifts). Explain the tradeoff and return to the current outcome. A roadmap entry does not authorize implementation.

## Work with the learner

Preserve learner-written code and tests. Ask one prediction question at a time. When the learner asks for an explanation or answer, give it directly with an example. Follow the [reference study method](docs/project/WORKFLOW.md#learn-from-an-existing-solution) before proposing a pattern for a DEEP or GUIDED issue.

Keep business rules consistent across web, mobile, Slack and MCP. Validate external input at runtime. Check the actual actor and workspace before executing an action. Distinguish a model's proposed tool call from a confirmed result.

## Write for the right audience

Write all repository Markdown in English, including headings, examples and future additions. Keep the [README](README.md) focused on the product and user experience. Use the goal for motivation, the roadmap for sequencing, the workflow for process and Linear for current progress. Keep personal paths, private notes, conversations and credentials out of public artifacts.
