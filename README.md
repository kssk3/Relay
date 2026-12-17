# Relay

Relay connects an employee’s request to the engineering work that resolves it. Employees describe a problem once, track progress on the original **Todo**, and confirm whether the fix worked. The team manages implementation in a linked **Issue**.

> I typed the wrong email during signup. When I go back, I can’t edit the field.

A personal Todo starts as a private note. The employee chooses what to submit. A reviewer can ask which browser they used before opening an Issue.

**Early development** · These diagrams describe the intended experience. The endpoints and integrations are not live.

## A submitted Todo gets one primary Issue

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

Slack gets an acknowledgment when the event is queued. The employee gets a receipt in the thread after the Todo is saved. Follow-up replies add context to the same request. A human decides whether to open an Issue.
