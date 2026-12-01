# UML and Design Diagrams

These diagrams document the CodeRoom project flows. The standalone deployment diagram is included from the dedicated diagram folder. The current source checkout is the baseline JavaScript editor; the run, language-selection, chatbot, and AI diagrams are team-reported scope, not verified in this checkout.

## 1. Use case diagram

```mermaid
flowchart LR
    U[Student / Collaborator]
    subgraph CodeRoom
      UC1((Create room))
      UC2((Join room))
      UC3((Edit shared code))
      UC4((Select language))
      UC5((Run code))
      UC6((View collaborators))
      UC7((Ask AI for help))
      UC8((Download code))
    end
    U --- UC1
    U --- UC2
    U --- UC3
    U --- UC4
    U --- UC5
    U --- UC6
    U --- UC7
    U --- UC8
```

## 2. Class diagram

```mermaid
classDiagram
    class User {
      +String username
      +String socketId
      +joinRoom(roomId)
      +leaveRoom(roomId)
    }
    class Room {
      +String roomId
      +String code
      +String language
      +addMember(user)
      +removeMember(socketId)
      +broadcastState()
    }
    class Editor {
      +String sourceCode
      +String selectedLanguage
      +onCodeChange(code)
      +runCode()
      +downloadCode()
    }
    class SocketClient {
      +connect()
      +emit(event, payload)
      +on(event, handler)
    }
    class RunRequest {
      +String language
      +String sourceCode
      +execute()
    }
    User "*" --> "1" Room : participates in
    Editor --> SocketClient : sends room events
    SocketClient --> Room : synchronizes state
    Editor --> RunRequest : submits source
```

## 3. Join and synchronize sequence

```mermaid
sequenceDiagram
    actor Participant
    participant UI as React workspace
    participant Socket as Socket.IO client
    participant Server as Node/Socket.IO server
    participant Room as Room state
    Participant->>UI: Enter name and room ID
    UI->>Socket: connect and emit JOIN
    Socket->>Server: JOIN(roomId, username)
    Server->>Room: add participant
    Room-->>Server: current code and language
    Server-->>Socket: JOINED(snapshot, participants)
    Socket-->>UI: apply snapshot and presence
    UI-->>Participant: show shared editor and collaborators
```

## 4. Code and language update sequence

```mermaid
sequenceDiagram
    actor A as Collaborator A
    participant EditorA as Editor A
    participant Server as Socket.IO server
    participant EditorB as Editor B
    actor B as Collaborator B
    A->>EditorA: edit code or select language
    EditorA->>Server: CODE_CHANGE / LANGUAGE_CHANGE
    Server->>Server: update room state
    Server-->>EditorB: broadcast to room members
    EditorB-->>B: render synchronized state
```

## 5. Code execution activity diagram

```mermaid
flowchart TD
    Start([Start]) --> Choose[Choose language]
    Choose --> Edit[Write or update source]
    Edit --> Run[Select Run]
    Run --> Validate{Source and language valid?}
    Validate -- No --> Error[Show validation or request error]
    Validate -- Yes --> Request[Send run request to backend]
    Request --> Execute[Execute using configured language runtime]
    Execute --> Result{Execution successful?}
    Result -- Yes --> Output[Show program output]
    Result -- No --> ErrorOutput[Show runtime or compiler error]
    Output --> End([End])
    Error --> End
    ErrorOutput --> End
```

## 6. Room lifecycle state diagram

```mermaid
stateDiagram-v2
    [*] --> Home
    Home --> Connecting: create or join room
    Connecting --> Active: connection and JOIN succeed
    Connecting --> Home: connection fails
    Active --> Active: code or language changes
    Active --> Active: participant joins or leaves
    Active --> Reconnecting: socket disconnects
    Reconnecting --> Active: connection restored
    Reconnecting --> Home: user leaves or reconnect fails
    Active --> Home: leave room
    Home --> [*]
```

## 7. Component diagram

```mermaid
flowchart LR
    subgraph Browser[Browser application]
      Home[Home and room entry]
      Page[Editor page]
      Editor[CodeMirror editor]
      Presence[Collaborator list]
      RunnerUI[Run and output panel]
      HelpUI[Chatbot and AI help]
      Home --> Page
      Page --> Editor
      Page --> Presence
      Page --> RunnerUI
      Page --> HelpUI
    end
    subgraph Backend[Backend application]
      Express[Express HTTP API]
      Socket[Socket.IO room events]
      State[Room and participant state]
      Express --> State
      Socket --> State
    end
    Runtime[Configured code execution runtime]
    Assistant[Configured AI assistance service]
    Editor <--> Socket
    RunnerUI --> Express
    Express --> Runtime
    HelpUI --> Assistant
```

## 8. Deployment diagram

```mermaid
flowchart TB
    User[User browser]
    Frontend[React static frontend]
    Backend[Node.js and Express server]
    Realtime[Socket.IO endpoint]
    Runner[Execution service / language runtimes]
    AI[AI assistance endpoint]
    User -->|HTTPS| Frontend
    Frontend -->|HTTP API| Backend
    Frontend <-->|WebSocket / polling| Realtime
    Backend --> Runner
    Frontend -->|configured request| AI
```

The exact hosts, runtime provider, and AI provider depend on deployment configuration; this is a logical deployment view rather than a record of a specific production host.

### Standalone deployment diagram

![Deployment diagram](diagrams/CodeRoom%20Deployment%20Architecture.png)

## 9. Logical data model

```mermaid
classDiagram
    class User {
      +username
      +socketId
    }
    class Room {
      +roomId
      +currentCode
      +selectedLanguage
    }
    class Participant {
      +joinedAt
      +connectionStatus
    }
    class CodeSnapshot {
      +sourceCode
      +language
      +updatedAt
    }
    Room "1" o-- "0..*" Participant : contains
    Participant "*" --> "1" User : identifies
    Room "1" --> "0..1" CodeSnapshot : current state
```

This is a logical model for documentation. The current prototype manages room and participant state through Socket.IO; it does not claim persistent database storage.
