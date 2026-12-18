# Relay

**English** · [한국어](README.ko.md)

Relay is a desktop-first workspace for personal ideas and team requests. Capture a thought with a shortcut, dictate it to a connected personal agent on the move, or start a request in team chat. A **Todo** keeps the note or request. An **Issue** tracks work the team decides to deliver.

**Development status** · The repository contains a TypeScript workspace and a setup test. The journeys and protocol examples below are product targets. The desktop app, sync, API, AI, Slack and MCP integrations are still planned.

**Joining the project?** Start with [Contributing](CONTRIBUTING.md) and the [documentation index](docs/index.md). Give your agent this line from the repository root.

```text
Read AGENTS.md and docs/how-to/agent-onboarding.md. Run the read-only onboarding in Korean.
```

## From a personal idea to a team outcome

1. **Capture** · Use a desktop shortcut to note a photo sorting task. At an exhibition, tell a connected personal agent, “Save an idea in Relay to mark the north entrance on the map.”
2. **Sync** · The agent saves a private Todo over remote MCP. The next time the desktop opens, both items appear in the personal inbox.
3. **Share selectively** · Send just the map idea's title to the exhibition team. A dinner note and the photo task stay private.
4. **Coordinate** · A colleague requests directions from Exit 2 in Slack. AI drafts the team template and suggests an owner. After access checks and notification, a reviewer decides whether to link both requests to one map Issue.
5. **Follow up** · After design and engineering deliver the map, the requester can check it in the original conversation. An inquiry may end with a reply alone.

Explore the [three-person AX learning goals](GOAL.md) and [delivery sequence](docs/project/ROADMAP.md). Linear tracks work on Relay. The Todos and Issues above belong to Relay itself.

## One place to ask, different ways to finish

| What someone asks | What the team does | What the requester receives |
|---|---|---|
| “Can we move the event banner above the fold? Here’s a reference.” | Design reviews the placement. If approved, a design Issue tracks the mockup and a linked task can track implementation. | A preview to review and confirmation when the change ships. |
| “An advertiser sent a campaign brief. Can we take the booking?” | Advertising receives a restricted notice and checks availability. The budget stays out of the notification. | An answer. Production work starts only if agreed. |
| “Can you review this proposal before Friday?” | A reviewer checks the linked document and follows up in context. | Feedback without a duplicate work item. |

An agent suggests the team. Workspace rules determine where a notification may go. If ownership is unclear, a reviewer can ask for context before anything is forwarded.

## From a signup problem to a fix

> I typed the wrong email during signup. When I go back, I can’t edit the field.

Alex writes a private **Todo** and chooses what to share with the team. A reviewer asks which browser Alex used. The team tracks the fix in an **Issue**, while Alex follows the original request and can tell the team if the problem persists.

### Two reports or one retry?

| What happens | What Relay should preserve |
| --- | --- |
| Sam independently reports the same signup problem. | Two Todos. Alex and Sam each need a way to follow up without seeing each other’s private notes. |
| The reviewer opens an Issue for Alex’s Todo, loses the response and retries. | One primary Issue for that Todo, even if the server receives the action twice. |

The distinction matters after the fix ships. If signup works for Alex but still fails for Sam, the team needs to know whose problem remains unresolved.

## How a reviewer opens an Issue

```mermaid
sequenceDiagram
    autonumber
    participant W as Reviewer
    participant H as Web API
    participant C as Relay core
    participant D as Storage
    W->>H: HTTPS POST /todos/{id}/issue
    H->>C: Convert Todo
    C->>C: Check access
    C->>D: Link Issue in SQL transaction
    D-->>C: Committed Issue ID
    C-->>H: Linked Issue
    H-->>W: JSON with Issue ID
```

If the response gets lost, the reviewer can retry without creating a second primary Issue.

## A Slack mention creates a Todo

This example routes through MCP. A Slack adapter could also call the same use case directly.

```mermaid
sequenceDiagram
    autonumber
    participant S as Slack
    participant B as Bot and worker
    participant M as MCP server
    participant R as Relay core
    S->>B: HTTPS event
    B->>B: Verify and queue once
    B-->>S: HTTP 200
    B->>M: MCP tools/call · create_todo
    M->>R: Create Todo
    R->>R: Authorize and save
    R-->>M: Saved Todo ID
    M-->>B: Tool result
    B->>S: HTTPS chat.postMessage
```

Slack gets an acknowledgment when the event is queued. The employee gets a receipt in the thread after the Todo is saved. Follow-up replies add context to the same request. Delivery of a notification does not mean a team has accepted the work. An authorized reviewer can answer, link existing work or approve a new Issue.

## Design references

[Linear Customer Requests](https://linear.app/docs/customer-requests) illustrates how reports connect to engineering work. [Plane Intake](https://docs.plane.so/core-concepts/intake) shows how reviewers handle duplicate submissions. [Plain’s Linear integration](https://plain.com/docs/product/integrations/linear) shows how teams follow up after an Issue closes.

[Linear Asks](https://linear.app/docs/linear-asks-slack) illustrates how a shared channel can collect requests for a team.

See [Why Relay exists](GOAL.md) for the product goals and the reasoning behind this project. To join development, start with [Contributing](CONTRIBUTING.md).
