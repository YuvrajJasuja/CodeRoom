# 🏛️ System Architecture

CodeRoom combines a React coding workspace with a Node.js and Express backend. Socket.IO manages collaboration rooms and broadcasts code, language, and participant updates. The editor also includes code execution, chatbot, and AI-help workflows.

## High-level architecture

```mermaid
flowchart TD
    subgraph Client["React Frontend"]
        Home["Welcome and Room Entry"]
        Editor["CodeMirror Editor"]
        Language["Language Selection"]
        Presence["Collaborator UI"]
        Output["Output Panel"]
        AI["Chatbot and AI Help"]
    end

    subgraph Backend["Node.js / Express Backend"]
        HTTP["HTTP Requests"]
        Socket["Socket.IO"]
        State["Room State"]
        Run["Code Run Request"]
    end

    subgraph RoomEvents["Room Events"]
        Code["Code Changes"]
        LanguageChange["Selected Language"]
        Snapshot["Current Code and Language"]
        Members["Join and Leave Updates"]
    end

    Runtime["Execution Runtime"]
    Assistant["AI Assistance"]

    Home --> Socket
    Editor --> Code --> Socket --> State
    Language --> LanguageChange --> Socket
    State --> Snapshot --> Editor
    Snapshot --> Language
    State --> Members --> Presence
    Editor --> Run --> HTTP --> Runtime --> Output
    AI --> Assistant
```

## Room collaboration flow

1. A user creates a room or enters a room ID and joins the session.
2. The frontend connects to the Socket.IO server and joins the corresponding room.
3. The server updates the participant list and broadcasts room membership changes.
4. Code changes and language selections are sent to the server and relayed to participants in that room.
5. When a participant joins an active room, the current code and language are synchronized to their editor.
6. Disconnect events update the remaining participants’ collaborator list.

## Code editing and execution

The CodeMirror editor offers language modes and starter snippets for JavaScript, Python, Java, and C++. A user selects a language, edits collaboratively, then uses **Run** to submit code for execution. The result or error is shown in the output panel. The backend connection and CORS preflight handling are configured to allow the browser to make run requests.

## AI help and chatbot

The workspace provides an integrated chatbot and an AI-help flow. The AI helper returns a code suggestion for the user to review; the user can apply the suggested code to the editor. The repository documentation does not prescribe a particular model provider or service implementation.

## Responsive collaboration interface

The editor workspace includes a collaborator list that remains accessible on mobile layouts. The room ID can be copied from the workspace, and the current code can be downloaded.

## Diagrams

The repository includes supporting diagrams in `docs/`:

- [System architecture](System%20Architecture.png)
- [Synchronization flow](Sync%20Flow.png)
- [Dataflow diagrams](Dataflow%20Diagrams.png)
- [Use case](use-case.png)
- [Activity diagram](activity%20diagram.png)
- [ER diagram](er%20diagram.png)

The [UML diagrams page](uml-diagrams.md) adds nine readable diagrams covering use cases, classes, join/synchronization sequences, execution activity, room lifecycle, components, deployment, and the logical data model.

## GitHub Pages documentation workflow

The `.github/workflows/docs.yml` workflow builds the MkDocs site for pushes and pull requests targeting `main`. On a push to `main`, it uploads the generated `site/` artifact and deploys it to GitHub Pages. The workflow uses the `pages` and `id-token` permissions required by the deployment action. A successful deployment still depends on GitHub Pages being enabled for the repository with **GitHub Actions** selected as its build and deployment source.
