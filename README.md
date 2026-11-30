# 💻 CodeRoom: Real-Time Collaborative Code Editor

### A shared coding workspace for live collaboration, multi-language editing, and AI-assisted programming

[![Frontend](https://img.shields.io/badge/Frontend-React%20%2F%20CodeMirror-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Backend](https://img.shields.io/badge/Backend-Node.js%20%2F%20Express-339933?style=flat-square&logo=nodedotjs&logoColor=white)](https://expressjs.com/)
[![Real-time](https://img.shields.io/badge/Collaboration-Socket.IO-010101?style=flat-square&logo=socketdotio&logoColor=white)](https://socket.io/)
[![Documentation](https://img.shields.io/badge/Docs-MkDocs%20%2F%20LaTeX-008080?style=flat-square)](https://www.mkdocs.org/)
[![Course](https://img.shields.io/badge/TIET-UCS503P%20Software%20Engineering-crimson?style=flat-square)](https://www.thapar.edu/)

---

## Overview

Collaborative programming is often slowed down by sharing code manually, keeping files in sync, and switching between separate tools for discussion and execution. **CodeRoom** is a browser-based workspace where people can join a room and work on the same code together. Edits and the selected programming language are synchronized with room participants through Socket.IO, and late joiners receive the current room state.

The editor supports JavaScript, Python, Java, and C++. Participants can see who is in the room, run code and view output, use the integrated chatbot, and ask the AI helper for coding suggestions that can be applied in the editor.

---

## Key Features

- **Room-based collaboration:** Create a coding room or join one with its room ID.
- **Live code and language synchronization:** Room participants receive code updates and the selected language; new participants are given the current room state.
- **Multi-language editor:** Select JavaScript, Python, Java, or C++ with matching CodeMirror syntax modes and starter snippets.
- **Collaborator presence:** See active room members, including on mobile layouts.
- **Run code and view output:** Run supported-language code from the editor and inspect results in the output panel.
- **AI coding help:** Ask for help and review suggested code, then apply a suggestion to the editor.
- **Integrated chatbot:** Open the chatbot from the workspace for assistance while coding.
- **Room and file actions:** Copy the room ID, download the current code, and leave the room.
- **Connection handling:** Backend connection and CORS preflight handling support browser requests for code execution.

---

## System Architecture

CodeRoom separates the browser workspace, real-time room coordination, and code execution / assistance features.

```mermaid
flowchart TD
    subgraph Client["React Frontend"]
        Home["Welcome and Room Entry"]
        Editor["CodeMirror Editor"]
        Language["Language Selection"]
        Presence["Collaborator List"]
        Output["Run Output Panel"]
        AI["AI Help and Chatbot"]
    end

    subgraph Server["Node.js / Express Backend"]
        HTTP["HTTP API"]
        Socket["Socket.IO Server"]
        Rooms["Room and Participant State"]
        Exec["Code Run Request Handling"]
    end

    subgraph Sync["Room Synchronization"]
        CodeEvent["Code Change Events"]
        LangEvent["Language Change Events"]
        Snapshot["Current State for Joining Users"]
        PresenceEvent["Join and Disconnect Events"]
    end

    subgraph Services["Execution and Assistance"]
        Runtime["Language Runtime / Execution Service"]
        Assistant["AI Assistance and Chatbot"]
    end

    Home --> Socket
    Editor --> CodeEvent
    Language --> LangEvent
    CodeEvent --> Socket
    LangEvent --> Socket
    Socket --> Rooms
    Rooms --> Snapshot
    Rooms --> PresenceEvent
    PresenceEvent --> Presence
    Snapshot --> Editor
    Snapshot --> Language
    Editor --> Exec
    Exec --> HTTP
    HTTP --> Runtime
    Runtime --> Output
    AI --> Assistant
```

---

## Evaluation Metrics & Targets

These are project evaluation criteria; measured values should be recorded during testing.

| Metric | Target | Verification scope |
| :--- | :--- | :--- |
| Code and language synchronization | Consistent state for room participants | Compare editor contents and language across clients after edits and language changes. |
| Late-join synchronization | Joining client receives current room state | Join an active session and compare its code and selected language. |
| Room isolation | Room updates stay within the relevant room | Confirm edits and language changes do not appear in another room. |
| Code execution | Output or error is shown for the selected supported language | Run JavaScript, Python, Java, and C++ examples and inspect the output panel. |
| Responsive collaborator list | Participants remain visible and usable on mobile | Check the room workspace at mobile viewport sizes. |
| AI suggestion workflow | Suggested code can be reviewed and applied | Request a suggestion and apply it to the editor. |

---

## Repository Structure

```text
CodeRoom/
├── .github/workflows/                        # GitHub Pages documentation workflow
├── code/                                      # Full-stack application
│   ├── backend/                               # Node.js, Express, and Socket.IO server
│   │   ├── Actions.js                         # Socket event names
│   │   ├── server.js                          # Server entry point
│   │   └── package.json                       # Backend dependencies and scripts
│   └── frontend/                              # React application
│       ├── src/                               # Components, editor, pages, and socket logic
│       ├── public/                            # Static frontend assets
│       └── package.json                       # Frontend dependencies and scripts
├── docs/                                      # MkDocs documentation source and diagrams
├── journals/                                  # Team engineering journals
├── project-proposal/                          # LaTeX proposal and presentation
├── project-report-prototype-stage/             # Prototype-stage report materials
├── project-report-final/                       # Final report source and PDF
├── Makefile                                   # Development and documentation shortcuts
├── mkdocs.yml                                 # Documentation site configuration
├── pyproject.toml                              # MkDocs dependencies
└── README.md                                   # Project overview and setup
```

---

## Getting Started

### 1. Prerequisites

- **Node.js** and **npm**
- **Python 3.9+** (for the MkDocs documentation site)

### 2. Run the application locally

Install frontend and backend dependencies from the repository root:

```bash
cd code/frontend && npm install
cd ../backend && npm install
```

Start the backend in one terminal:

```bash
cd code/backend
npm run dev
```

Start the frontend in another terminal:

```bash
cd code/frontend
npm start
```

Open the local URL printed by the frontend development server. Configure the frontend’s backend endpoint for the environment where the backend is running before using room collaboration and code execution.

### 3. Run the documentation site

```bash
python -m pip install .
make docs-serve
```

MkDocs serves the site at `http://127.0.0.1:8000/`. To build it without starting the server, run `make docs-build`.

---

## Project Documentation

- [Documentation home](docs/index.md)
- [System architecture](docs/architecture.md)
- [Project proposal](docs/proposal.md)
- [Timeline and Gantt chart](docs/timeline.md)
- [Nine UML and design diagrams](docs/uml-diagrams.md)
- [Manual test case register](docs/testing.md)
- [Prototype-stage report](docs/prototype.md) ([PDF](project-report-prototype-stage/prototype_report.pdf))
- [Engineering journals](docs/journals.md)
- [Final report source and PDF](project-report-final/)
- [Proposal source and PDF](project-proposal/)
- [Proposal presentation](project-proposal/realtime_code_editor_presentation_v2.pptx)

---

## Authors & Team Information

Developed for **UCS503P: Software Engineering Project** at **Thapar Institute of Engineering and Technology (TIET), Patiala**, under the supervision of **Dr. Jeelani Asif**.

| Name | Roll Number | Email | Department | Role |
| :--- | :--- | :--- | :--- | :--- |
| **Yuvraj Jasuja** | `1024030069` | [`yjasuja_be24@thapar.edu`](mailto:yjasuja_be24@thapar.edu) | Computer Engineering | Team Lead, Full-Stack Architect, and Git Coordinator |
| **Harwinder Singh** | `1024030075` | [`harwinder_be24@thapar.edu`](mailto:harwinder_be24@thapar.edu) | Computer Engineering | Frontend Developer and UI/UX Specialist |

---

<p align="center"><b>CodeRoom</b> • Real-Time Collaborative Code Editor • Academic Year 2026–27</p>
