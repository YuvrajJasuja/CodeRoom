# 🏛️ System Architecture

The source in this checkout combines a React coding workspace with a Node.js and Express backend. Socket.IO manages room membership and relays code changes to participants. The current source does not include a database, run-code HTTP endpoint, language synchronization, chatbot, or AI-help integration. Those were listed by the team as later work, but are not present in this checkout.

## High-level architecture

```mermaid
flowchart TD
    subgraph Client["React Frontend"]
        Home["Welcome and Room Entry"]
        Editor["CodeMirror Editor"]
        Presence["Collaborator UI"]
    end

    subgraph Backend["Node.js / Express Backend"]
        HTTP["HTTP Requests"]
        Socket["Socket.IO"]
        State["Room State"]
    end

    subgraph RoomEvents["Room Events"]
        Code["Code Changes"]
        Snapshot["Current code on join"]
        Members["Join and Leave Updates"]
    end


    Home --> Socket
    Editor --> Code --> Socket --> State
    State --> Snapshot --> Editor
    State --> Members --> Presence
```

## Room collaboration flow

1. A user creates a room or enters a room ID and joins the session.
2. The frontend connects to the Socket.IO server and joins the corresponding room.
3. The server updates the participant list and broadcasts room membership changes.
4. Code changes are sent to the server and relayed to other participants in that room.
5. The client can request the current editor text when a participant joins.
6. Disconnect events update the remaining participants’ collaborator list.

## Code editing

The checked-in CodeMirror component initializes the editor in JavaScript mode. The backend does not expose a code-execution endpoint in this revision.

## Diagrams

The [deployment diagram](diagrams/CodeRoom%20Deployment%20Architecture.png) is also available as a standalone image in the dedicated `docs/diagrams/` folder. It represents the team’s intended deployment design. The checked-out source uses Create React App rather than Vite, keeps room state in memory, and has no MongoDB or REST data API integration.

## GitHub Pages documentation workflow

The `.github/workflows/docs.yml` workflow builds the MkDocs site for pushes and pull requests targeting `main`. On a push to `main`, it uploads the generated `site/` artifact and deploys it to GitHub Pages. The workflow uses the `pages` and `id-token` permissions required by the deployment action. A successful deployment still depends on GitHub Pages being enabled for the repository with **GitHub Actions** selected as its build and deployment source.
