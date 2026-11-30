# Weekly Progress Journal — Yuvraj Jasuja (Roll No: 1024030069)

**Project Name:** CodeRoom — Real-Time Collaborative Code Editor  
**Role:** Team Lead, Full-Stack Architect, and Git Coordinator

## Week 1 (Aug 3–Aug 9): Project Inception and Architecture

* Formed the UCS503P project team and discussed the everyday problem of collaborating on code while keeping multiple copies synchronized.
* Finalized CodeRoom as a browser-based collaborative editor and outlined the initial room-based workflow.
* Evaluated the project stack: React for the interface, CodeMirror for editing, Node.js and Express for the backend, and Socket.IO for live communication.
* Planned the initial user, room, editor, and server responsibilities and the basic join, edit, and disconnect flow.

## Week 2 (Aug 10–Aug 16): Repository and Backend Setup

* Set up the `CodeRoom` GitHub repository and organized the frontend and backend under `code/`.
* Created the Node.js/Express server entry point and initialized the HTTP server used by Socket.IO.
* Added matching frontend and backend action constants so both ends could refer to the same room event names.
* Established local development scripts and kept generated dependency directories out of the source repository.

## Week 3 (Aug 17–Aug 23): Socket Event Design and Documentation Setup

* Defined the initial room event vocabulary, including join, joined, code change, code synchronization, and disconnect notifications.
* Implemented the first server-side participant mapping and room membership flow using Socket.IO rooms.
* Planned how the server would distribute updates to participants in the same room while keeping separate rooms isolated.
* Set up the MkDocs documentation structure and the GitHub Actions workflow used to build and deploy the project documentation.

## Week 4 (Aug 24–Aug 30): Room Creation and Frontend Integration

* Connected the room-creation/joining interface to the dynamic editor route using the room ID.
* Added frontend checks for missing room information and connected the route state to the username entered by the participant.
* Integrated the Home and EditorPage flow with the Socket.IO client initialization.
* Reviewed repository hygiene, including ignore rules for generated files and dependency folders.

## Week 5 (Aug 31–Sep 6): Real-Time Editing and Presence

* Implemented server handling for joining a room and returned the current participant list to room members.
* Added code-change broadcasting to the room and the sync-code event used to send editor state to a joining participant.
* Implemented disconnect notifications so the remaining clients can remove departed participants from their lists.
* Coordinated event payloads with the frontend editor and client-list components and resolved repository integration issues.

## Week 6 (Sep 7–Sep 13): Documentation, Integration, and Initial Review

* Organized the project materials into the code, docs, journals, proposal, prototype report, and final report areas.
* Maintained the project README and MkDocs pages, including architecture, synchronization, timeline, diagrams, and journals.
* Reviewed the GitHub Actions Pages workflow permissions and the build/deploy sequence.
* Coordinated multi-client review of the base room workflow and recorded follow-up areas such as stronger simultaneous-edit handling and persistence.

## Later Feature Work (dates not recorded in the original journal)

The team later reported additional synchronization and execution work. Exact calendar dates were not present in the original journal, so this section records the work without assigning guessed dates.

### Room language and late-join state

* Extended the shared event model to include selected language as well as editor text.
* Updated the room synchronization flow so a late joiner can receive the current code and language state.
* Kept frontend and backend action constants aligned while adding the new room events and payload fields.

### Run service integration

* Added backend support for browser-triggered code execution requests for JavaScript, Python, Java, and C++.
* Investigated the browser-to-backend connection path and CORS preflight behavior that prevented run requests from completing.
* Coordinated the server response shape with the output panel so execution output and errors could be presented to the user.

### Project delivery

* Helped integrate the expanded editor workflow with the language selector, collaborator interface, chatbot, and AI-help entry points.
* Maintained the proposal, final report, diagrams, test register, journals, and GitHub Pages documentation as the feature scope expanded.
* Kept test outcomes separate from the test plan so unexecuted cases are not presented as passed.

## Reflection and Follow-up

* Room-scoped state and event names must remain consistent across `code/frontend/src/Actions.js` and `code/backend/Actions.js`.
* The documented run, language synchronization, and AI/chat flows should be checked against the exact source revision submitted to GitHub.
* The test register should be completed with real execution results and environment details before final evaluation.

## 2026-12-01: Documentation structure and verification

* Reviewed the current source tree and adjusted the architecture documentation so it describes the checked-out React, Express, and Socket.IO implementation.
* Added nine standalone project diagrams, including deployment, and kept the superseded initial raster diagrams in an archive with a note explaining why they are not current.
* Generated a Gantt PDF while retaining the original dated schedule and leaving dates for later features unspecified.
* Added a CSV test-case register and organized proposal, presentation, reports, and journal links for the MkDocs Pages site.
* Ran the automated frontend UI checks (3/3 passed), the frontend production build, and a strict MkDocs build.
* Logged the boundary of today’s evidence: UI smoke tests and builds passed; multi-client synchronization and backend execution were not exercised.
