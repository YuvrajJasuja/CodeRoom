# CodeRoom: Real-Time Collaborative Code Editor

**UCS503P Software Engineering Project · Thapar Institute of Engineering & Technology, Patiala · Academic Year 2026–27**

[![Frontend](https://img.shields.io/badge/Frontend-React-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/) [![Backend](https://img.shields.io/badge/Backend-Node.js%20%2F%20Express-339933?style=flat-square&logo=nodedotjs&logoColor=white)](https://expressjs.com/) [![Real-time](https://img.shields.io/badge/Collaboration-Socket.IO-010101?style=flat-square&logo=socketdotio&logoColor=white)](https://socket.io/) [![Docs](https://img.shields.io/badge/Documentation-MkDocs-008080?style=flat-square)](https://www.mkdocs.org/)

## Project overview

CodeRoom is a browser-based shared programming workspace. Participants create or join a room and edit code together. The checked-out source uses React, CodeMirror, Node.js, Express, and Socket.IO for room membership, code updates, and participant presence.

The team has also reported later additions including multiple language modes, code execution, chatbot and AI assistance, mobile collaborator presentation, and code download. These features are recorded in the journals, but are not present in the source revision currently checked out: the editor is JavaScript-only, and the server has no run-code HTTP endpoint. This distinction is reflected in the current architecture and test register.

## Current source behavior

- Create a room ID or enter an existing ID and username.
- Join a Socket.IO room and display connected participants.
- Edit JavaScript in CodeMirror and broadcast code changes to the room.
- Copy the room ID and leave the workspace.
- Build a static MkDocs site and deploy it through GitHub Actions to GitHub Pages.

## Repository layout

```text
CodeRoom/
├── .github/workflows/docs.yml
├── code/
│   ├── frontend/                         # React application and UI tests
│   └── backend/                          # Express and Socket.IO server
├── docs/
│   ├── assets/                           # Local TIET logo and branding CSS
│   ├── diagrams/                         # Nine current standalone SVG diagrams
│   ├── archive/original-diagrams/         # Earlier raster diagrams, retained for history
│   ├── deliverables/                     # Reports, proposal, slides, CSV, Gantt and evidence
│   └── journals/                         # MkDocs journal copies
├── journals/
│   ├── 1024030069-Yuvraj/journal_0069.md
│   └── 1024030075-Harwinder/journal_0075.md
├── project-proposal/                     # Proposal LaTeX, PDF and presentation
├── project-report-prototype-stage/        # Prototype report source and PDF
├── project-report-final/                 # Final report source and PDF
├── mkdocs.yml
└── README.md
```

## Run locally

Requirements: Node.js/npm and Python 3.9 or newer for the documentation site.

```bash
cd code/backend && npm install && npm start
```

In another terminal:

```bash
cd code/frontend && npm install && npm start
```

For the documentation site:

```bash
python -m pip install .
make docs-serve
```

## Verification

Run frontend tests from `code/frontend/`:

```bash
CI=true node node_modules/react-scripts/bin/react-scripts.js test --watchAll=false --runInBand --verbose
```

Build the frontend with:

```bash
node node_modules/react-scripts/bin/react-scripts.js build
```

Build the documentation with `mkdocs build --strict`.

## Project documentation and deliverables

- [MkDocs documentation home](docs/index.md)
- [Architecture](docs/architecture.md)
- [Nine standalone diagrams, including deployment](docs/uml-diagrams.md)
- [Test register](docs/testing.md) · [CSV register](docs/Test_Cases.csv)
- [Gantt chart PDF](docs/deliverables/Gantt_Chart.pdf) · [LaTeX source](docs/deliverables/Gantt_Chart.tex)
- [Proposal source](project-proposal/Main.tex) · [PDF](project-proposal/proposal_pdf.pdf) · [presentation](project-proposal/realtime_code_editor_presentation_v2.pptx)
- [Prototype-stage report](project-report-prototype-stage/prototype_report.pdf)
- [Final report](project-report-final/report.pdf)
- [Team journals](journals/)

The docs workflow builds on pushes and pull requests targeting `main`. On pushes to `main`, it publishes the MkDocs site using GitHub Pages Actions.

## Team

| Name | Roll number | Department | Role |
|---|---:|---|---|
| Yuvraj Jasuja | 1024030069 | Computer Engineering | Team lead, full-stack architecture, Git coordination |
| Harwinder Singh | 1024030075 | Computer Engineering | Frontend development, UI/UX |
