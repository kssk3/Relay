# M0 exercises · From a report to an Issue

Use the [project goal](../../GOAL.md) to assess the decisions below. The [workflow](WORKFLOW.md) explains the learning modes. Linear owns progress.

| Issue | Mode | Exercise | Evidence |
|---|---|---|---|
| REL-1 | DEEP | Define requester and reviewer responsibilities | Explain the cases below and choose a retry response. |
| REL-2 | FAST | Prepare TypeScript tooling | Reject an invalid assignment and run the setup test. |
| REL-3 | DEEP | Explore strict type checking | Distinguish an omitted property from explicit undefined. |
| REL-4 | DEEP | Separate identifiers | Show that swapping TodoId and IssueId fails type checking. |
| REL-5 | DEEP | Model required data by state | Reject a converted Todo missing its Issue ID. |
| REL-6 | DEEP | Test state transitions | Allow submission and reject direct conversion of a private draft. |

## REL-1 · A signup email that cannot be edited

An employee chooses which fields of a private draft to submit to a team. An authorized reviewer can create a primary Issue. Developers may also open Issues independently of a report.

### Observe before deciding

- [Linear Customer Requests](https://linear.app/docs/customer-requests) connects reports to product work. What should remain separate when two people report the same symptom?
- [Plane Intake](https://docs.plane.so/core-concepts/intake) gives reviewers several ways to handle submissions. Which decisions require reviewer permissions?
- [Plain's Linear integration](https://plain.com/docs/product/integrations/linear) prompts follow-up after completion or cancellation. What can the requester still need?

Treat linking multiple reports to one Issue and tracking individual confirmations as design options. These examples do not settle Relay's policy.

### Compare two histories

Both histories use the same sentence, “I cannot edit my signup email.” Work through one history at a time.

| History | First action | Second action |
|---|---|---|
| A · Separate reports | Alex submits Todo T1. | Sam independently submits Todo T2. |
| B · Lost response | A reviewer converts T1. The database commits Issue I1, but the response never arrives. | The same reviewer retries the conversion of T1. |

Before reading the checks, predict which identifiers should survive each history. Explain what would go wrong if the system used the sentence alone to identify a retry.

### Proposed examples

| Input | Expected observation |
|---|---|
| Two employees submit identical wording | Preserve two distinct reports. |
| A reviewer retries the same conversion | At most one primary Issue exists. |
| A reviewer from another workspace tries to convert | Deny the action without disclosing the linked record. |
| Storage fails before commit | Leave no partial link or success notification. |

### Decide how the API should respond

The server commits the Issue but the response is lost. The same authorized reviewer retries. Should the API return the existing Issue or report a conflict?

Compare both responses against history B. Describe the next action the client would take in each case and how it could discover I1. Then change one condition. What if the reviewer lost access before retrying?

Use the [decision record](WORKFLOW.md#capture-the-decision-in-the-issue) in REL-1. Leave the response policy open until the contributors agree. Later, verify concurrent requests with PostgreSQL. An in-memory example alone cannot prove that guarantee.

### Compare team outcomes

Use these as paper exercises for REL-1. They do not require Slack, an AI model or a new module. Separate the original message, the Todo that tracks the request and the optional Issue that tracks execution.

| Request or event | Expected outcome | Partner's variation |
|---|---|---|
| Advertising receives a booking inquiry | Answer and resolve the Todo without an Issue. | The destination is unclear. Hold for review without forwarding the brief. |
| Design approves moving a banner | Keep the reference visible to authorized viewers and track the approved change in a primary Issue. | Engineering is also needed. Explore a linked task while retaining one primary Issue. |
| A proposal needs feedback | Return feedback or link authorized existing work. | The requester cannot see the linked document. What may the receipt reveal? |
| Slack redelivers an event | Preserve one Todo for that delivery identity. | Two people use identical text. Keep both requests. |
| Notification fails after saving | Retry delivery separately from intake. | Delivery succeeds. What would prove that a team accepted responsibility? |

For each case name who can see the source, who may act and what would count as resolution. Compare [Linear Asks](https://linear.app/docs/linear-asks-slack) with the proposed answer-only path. Record one difference and one unresolved question in REL-1.

### Extend the case after REL-1

Use the [capture reference](../reference/capture.md) to try a second context without expanding the live issue. A personal agent saves a map idea while desktop is closed. Desktop later shows that item and a separate photo reminder. Only the map title goes to the team. Another person requests directions in Slack.

The owner traces identity across synchronization. The partner retries after a lost response. The validator checks that neither the private dinner note nor the photo reminder reaches the team. Compare one shared delivery Issue with two separate reports. Record a proposed rule and what would falsify it.

## REL-2 · Development environment

Follow [First checkout](../../CONTRIBUTING.md#first-checkout) for setup and workspace checks. Run the focused test from the root with `corepack pnpm --filter @relay/todo-core test`.

Use `todo/core/src/todo.ts` and `todo/core/src/todo.test.ts` for the first domain exercise.
