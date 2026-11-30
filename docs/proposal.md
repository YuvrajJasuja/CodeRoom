# 📜 Project Proposal

## Project

**CodeRoom — Real-Time Collaborative Code Editor** is a browser-based coding workspace developed for UCS503P Software Engineering Project at Thapar Institute of Engineering and Technology, Patiala.

## Problem

When students or developers work together remotely, they often exchange files or paste code into chat. This makes it harder to keep code versions aligned, discuss changes in context, and test a solution together.

## Goal and objectives

CodeRoom provides a shared programming workspace in which participants can:

- Create or join coding rooms using a room ID.
- Edit code together with real-time code and language synchronization.
- Start a session with a shared current state for late joiners.
- See active collaborators on desktop and mobile screens.
- Edit JavaScript, Python, Java, and C++ with matching syntax modes and starter snippets.
- Run code and view output in the workspace.
- Get chatbot and AI coding assistance, review a suggestion, and apply it to the editor.
- Copy room IDs and download code.

## Solution approach

The React frontend provides the welcome screen, collaborative editor, language selector, collaborator interface, run output, and AI-assistance entry points. CodeMirror handles language-aware editing. The Node.js and Express backend hosts the application endpoints and Socket.IO server. Room events synchronize editor code, language selection, and participant changes. Code execution requests use the backend connection configured for browser access.

## Technology stack

| Area | Technology |
| :--- | :--- |
| Frontend | React, CodeMirror, CSS |
| Real-time collaboration | Socket.IO client and server |
| Backend | Node.js and Express |
| Documentation | MkDocs Material, Markdown, LaTeX |
| Source control and Pages deployment | GitHub and GitHub Actions |

## Evaluation criteria

- Code and selected language stay consistent across users in a room.
- Late joiners receive the active room’s current code and language.
- Room activity stays isolated between rooms.
- The collaborator list works across desktop and mobile layouts.
- The run workflow returns output or errors for JavaScript, Python, Java, and C++.
- AI suggestions can be reviewed and applied from the editor workflow.

## Scope and future work

The team-reported extended scope includes room collaboration, language selection, code execution with an output panel, responsive collaborator presence, a chatbot, and AI suggestions. These extended features are described as requirements/project history; they are not present in the source snapshot reviewed for this delivery. Possible next steps include authentication, persistent project storage, multi-file workspaces, stronger concurrent-edit conflict handling, and expanded deployment and security controls.

See the [formal proposal source](https://github.com/YuvrajJasuja/CodeRoom/blob/main/project-proposal/Main.tex), [proposal PDF](https://github.com/YuvrajJasuja/CodeRoom/blob/main/project-proposal/proposal_pdf.pdf), and [proposal presentation](https://github.com/YuvrajJasuja/CodeRoom/blob/main/project-proposal/realtime_code_editor_presentation_v2.pptx). Use the [main README](https://github.com/YuvrajJasuja/CodeRoom/blob/main/README.md) for setup instructions.
