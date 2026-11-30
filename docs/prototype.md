# Prototype-Stage Report

## Project

**CodeRoom — Real-Time Collaborative Code Editor** is a browser-based shared coding workspace prepared for UCS503P Software Engineering Project at Thapar Institute of Engineering and Technology.

> **Revision note (1 December 2026):** The feature scope below includes later work reported by the team. The checked-out source reviewed for this delivery is an earlier baseline: JavaScript-only editor, room membership, code broadcasting, and participant presence. The language selector, run endpoint, chatbot, and AI helper are not present in that source snapshot.

## Prototype objective

The team-reported prototype scope was intended to demonstrate the main collaboration loop: a user creates or joins a room, edits code in a browser-based editor, and shares code and language changes with other participants in the same room. The prototype also presents multi-language editing, room member presence, code execution, chatbot, and AI-help workflows.

## Prototype scope

- React welcome screen and room creation/joining flow.
- CodeMirror editor with JavaScript, Python, Java, and C++ modes and starter snippets.
- Node.js, Express, and Socket.IO backend for room membership and real-time state updates.
- Synchronization of current code and selected language, including a room snapshot for late joiners.
- Collaborator list with a mobile layout.
- Run control and output panel for supported languages, using the configured backend/runtime connection.
- Integrated chatbot and AI-help flow for reviewing and applying suggested code.
- Room ID copying and source download actions.

## Prototype architecture and flow

The browser frontend handles room entry, editing, collaborator presence, and editor actions. Socket.IO transports room events to the Node.js server. The server maintains active room state and sends updates to participants in that room. Run requests use the configured HTTP backend route; assistance flows use the configured chatbot/AI integration.

```mermaid
flowchart LR
    Browser[React and CodeMirror browser client]
    Socket[Socket.IO connection]
    Server[Node.js and Express backend]
    Room[In-memory room and participant state]
    Run[Configured execution endpoint]
    Help[Configured chatbot / AI assistance]
    Browser <--> Socket
    Socket <--> Server
    Server <--> Room
    Browser --> Run
    Browser --> Help
```

## Prototype demonstration checklist

| Demonstration | Expected observation |
|---|---|
| Create a room | The user reaches the editor with a room ID. |
| Join the same room from another client | Both clients appear as collaborators. |
| Edit code or change language | The other participant receives the room update. |
| Join an active room late | The joining client receives the current code and language. |
| Run a supported-language snippet | Output or a visible execution error appears in the output panel. |
| Request AI help | A suggestion is available for review and can be applied. |
| View on a mobile layout | Collaborator presence remains accessible. |

These are demonstration expectations, not a record of executed test results. Use the [test case register](testing.md) to record actual results.

## Prototype limitations

- Active room state is managed by the real-time server; persistent room history and saved projects are outside the described prototype scope.
- Robust merge handling for simultaneous edits, authentication, and multi-file project workspaces are future extensions.
- Code execution and AI/chat assistance depend on their configured service endpoints and runtime availability.
- A hosted demo should use isolated execution for untrusted source code and deployment-specific CORS configuration.

## Related deliverables

- [Prototype-stage report PDF](https://github.com/YuvrajJasuja/CodeRoom/blob/main/project-report-prototype-stage/prototype_report.pdf) and [LaTeX source](https://github.com/YuvrajJasuja/CodeRoom/blob/main/project-report-prototype-stage/prototype_report.tex)
- [Final report PDF](https://github.com/YuvrajJasuja/CodeRoom/blob/main/project-report-final/report.pdf)
- Project proposal: [PDF](https://github.com/YuvrajJasuja/CodeRoom/blob/main/project-proposal/proposal_pdf.pdf) and [LaTeX source](https://github.com/YuvrajJasuja/CodeRoom/blob/main/project-proposal/Main.tex)
- [Proposal presentation](https://github.com/YuvrajJasuja/CodeRoom/blob/main/project-proposal/realtime_code_editor_presentation_v2.pptx)
- [UML and design diagrams](uml-diagrams.md)
- [Test cases](testing.md)
- [Timeline and Gantt chart](timeline.md)


[Open the prototype report PDF](deliverables/prototype-report.pdf).
