# Relay

[English](README.md) · **한국어**

Relay는 직원이 평소 쓰는 말로 업무를 요청하고 결과까지 확인할 수 있는 사내 협업 서비스입니다. 담당 팀을 몰라도 Slack 공통 채널에 요청을 남길 수 있습니다. Relay는 요청을 **Todo**로 기록해 담당 팀에 전달하고, 디자인이나 개발처럼 실제 작업이 필요할 때 **Issue**로 연결합니다.

**현재 개발 중입니다.** 이 저장소에는 TypeScript 개발 환경과 초기 테스트가 있습니다. 아래 내용은 목표로 하는 동작이며, API와 Slack 연동은 아직 사용할 수 없습니다.

## 한 곳에서 요청하고, 업무에 맞게 마무리하기

| 요청 예시 | 담당 팀의 처리 방법 | 요청자가 받는 결과 |
|---|---|---|
| “스크롤하지 않아도 이벤트 배너가 보이도록 올려 주세요. 참고할 시안도 첨부합니다.” | 디자인팀이 위치를 검토합니다. 변경이 확정되면 디자인 Issue로 시안 제작을 관리하고 필요에 따라 구현 작업을 연결합니다. | 검토할 시안과 실제 반영 여부 |
| “광고주가 캠페인 제안서를 보내왔어요. 이 일정에 광고를 받을 수 있을까요?” | 광고팀은 예산을 제외한 알림을 받고 일정을 확인합니다. 광고 진행이 확정되면 제작을 시작합니다. | 광고 집행 가능 여부 |
| “금요일 전까지 이 기획서를 검토해 주실 수 있나요?” | 검토자가 링크된 문서를 읽고 기존 대화에서 답변합니다. | 중복 작업을 만들지 않고 전달받는 피드백 |

에이전트는 담당 팀을 제안하고, 워크스페이스에 설정된 규칙에 따라 알림을 보낼 수 있는 채널이 결정됩니다. 담당 팀이 불분명하면 다른 채널에 전달하기 전에 검토자가 추가 정보를 요청할 수 있습니다.

## 회원가입 불편 사항이 해결되기까지

> 회원가입할 때 이메일을 잘못 입력했어요. 이전 단계로 돌아갔는데 이메일을 수정할 수 없어요.

Alex는 비공개 **Todo**를 작성하고 팀에 공유할 내용을 선택합니다. 검토자는 어떤 브라우저를 사용했는지 물어봅니다. 개발팀은 **Issue**에서 수정 작업을 관리합니다. Alex는 처음 남긴 요청에서 진행 상황을 확인하고 문제가 계속되면 다시 알릴 수 있습니다.

### 두 사람의 제보일까요, 한 요청의 재시도일까요?

| 상황 | Relay가 지켜야 할 원칙 |
|---|---|
| Sam도 같은 회원가입 문제를 별도로 제보합니다. | Todo 두 개를 유지합니다. Alex와 Sam은 상대방의 비공개 메모를 보지 않고 각자 후속 상황을 확인할 수 있어야 합니다. |
| 검토자가 Alex의 Todo에서 Issue를 생성했지만 응답을 받지 못해 재시도합니다. | 서버가 같은 요청을 두 번 받아도 해당 Todo에 연결된 대표 Issue는 하나만 유지합니다. |

수정 사항을 배포한 뒤 Alex는 가입할 수 있지만 Sam은 여전히 가입하지 못할 수 있습니다. 각 제보를 따로 보존하면 누구에게 문제가 남아 있는지 확인할 수 있습니다.

## 검토자가 Issue를 생성하는 과정

```mermaid
sequenceDiagram
    autonumber
    participant W as 검토자
    participant H as 웹 API
    participant C as Relay 코어
    participant D as 저장소
    W->>H: HTTPS POST /todos/{id}/issue
    H->>C: Todo 전환 요청
    C->>C: 접근 권한 확인
    C->>D: SQL 트랜잭션에서 Issue 연결
    D-->>C: 커밋된 Issue ID
    C-->>H: 연결된 Issue
    H-->>W: Issue ID가 담긴 JSON
```

검토자가 응답을 받지 못해 재시도하더라도 대표 Issue가 중복으로 생성되지 않습니다.

## Slack에서 봇을 멘션해 Todo를 만드는 과정

```mermaid
sequenceDiagram
    autonumber
    participant S as Slack
    participant B as 봇과 워커
    participant M as MCP 서버
    participant R as Relay 코어
    S->>B: HTTPS 이벤트
    B->>B: 검증 후 큐에 한 번만 등록
    B-->>S: HTTP 200
    B->>M: MCP tools/call · create_todo
    M->>R: Todo 생성 요청
    R->>R: 권한 확인 후 저장
    R-->>M: 저장된 Todo ID
    M-->>B: 도구 실행 결과
    B->>S: HTTPS chat.postMessage
```

이벤트가 큐에 들어가면 봇은 Slack에 수신 확인을 보냅니다. Todo 저장이 끝나면 요청자는 원래 스레드에서 접수 안내를 받습니다. 이후 답글은 같은 요청에 추가됩니다. 알림 전송과 담당 팀의 업무 수락은 별도로 확인합니다. 권한이 있는 검토자는 직접 답변하거나, 기존 작업을 연결하거나, 새 Issue 생성을 승인할 수 있습니다.

## 설계에 참고한 서비스

[Linear Customer Requests](https://linear.app/docs/customer-requests)에서는 제보를 개발 작업에 연결하는 방법을, [Plane Intake](https://docs.plane.so/core-concepts/intake)에서는 중복 요청을 처리하는 방법을 살펴볼 수 있습니다. [Plain의 Linear 연동](https://plain.com/docs/product/integrations/linear)은 Issue가 종료된 뒤 요청자에게 후속 안내를 하는 과정을 보여 줍니다.

[Linear Asks](https://linear.app/docs/linear-asks-slack)에서는 공통 채널에서 팀의 업무 요청을 접수하는 방식을 살펴볼 수 있습니다.

프로젝트를 시작한 이유와 목표는 [GOAL.md](GOAL.md)에 정리했습니다. 개발에 참여하려면 [기여 안내](CONTRIBUTING.md)부터 읽어 주세요. 두 문서는 영어로 작성되어 있습니다.
