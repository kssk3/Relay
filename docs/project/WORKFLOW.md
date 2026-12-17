# Working through a Relay issue

## Choose one outcome

Use the active Linear issue for scope and status. Check the [project goal](../../GOAL.md) and [roadmap](ROADMAP.md). Identify the base commit, affected paths, exclusions, success and failure examples, learning mode and authorized stopping point. During M0, use the [foundation exercises](FOUNDATION.md) for context.

## Decide who does what

| Mode | Learner | Agent |
|---|---|---|
| DEEP | Predict a result, write the key tests and implementation, justify a tradeoff and make a small independent change. | Explain the principle and a failure case. Use a separate example. Leave the target solution to the learner unless explicitly requested. |
| GUIDED | Follow a working example, then solve a variation. | Give prerequisites, file and insertion point, a complete reference example, commands and expected results. |
| FAST | Confirm the purpose and impact. | Handle repetitive setup and fixtures, check the result and report evidence. |

Treat type modeling, routing, caching, SQL, authentication, authorization and key management as hands-on topics. Reconsider delegated work if it affects permissions or data integrity.

## Learn from an existing solution

For DEEP and GUIDED issues, start with the decision that is hard to make. Look for relevant prior projects and Obsidian insights when available. Choose a product workflow, primary article, source file or regression test that exposes the same problem. Keep research proportional to the decision.

1. Observe a concrete input and outcome. Look for the constraint in documentation, tests or the author's explanation.
2. Separate observed behavior, stated intent, your interpretation and what Relay has reproduced. Mark unknown intent explicitly.
3. Predict what would break if the design were removed. Reproduce the smallest useful case or follow a reference implementation in a separate example.
4. Adapt the idea to Relay. Compare it with a simpler alternative using the same input and acceptance criteria. Record what was adopted, changed or rejected and why.
5. Have the learner explain the failure condition and solve a variation. A passing test and an independent explanation are separate evidence.

For example, distinguish a repeated delivery of one message from two employees describing the same symptom. Test the two inputs before choosing a deduplication key.

### Capture the decision in the issue

Use the existing issue for a short record of the decision. For a design exercise, a worked example can show the reasoning. Reserve claims about runtime behavior for executed checks.

- **Reference** — Link to the relevant behavior or code. Identify the author's stated reason if available.
- **Prediction** — Describe one input that would expose a difference between the alternatives.
- **Choice** — Explain the constraint in Relay, the alternative rejected and the cost of the choice.
- **Evidence** — Distinguish the predicted outcome from the observed result. Identify what still needs a test.

## Implement and verify

1. For behavior changes, write a failing test and confirm the intended failure. Make the smallest change that passes, then refactor and check affected callers.
2. Check documentation content and links for documentation edits. Test concurrency claims against a real database.
3. Record changed paths, commands, outcomes, limits and the next step in the issue or current brief. After candidate checks pass, obtain independent read-only review for nontrivial code.
4. Resolve blocking findings and repeat affected checks. Keep the issue open while required learning evidence is missing.
5. Publish only to the authorized destination and verify remote state. Merge and deployment each require their own authority.
