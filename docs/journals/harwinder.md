# Weekly Progress Journal — Harwinder Singh (Roll No: 1024030075)

**Project Name:** CodeRoom — Real-Time Collaborative Code Editor  
**Role:** Frontend Developer and UI/UX Specialist

## Week 1 (Aug 3–Aug 9): Project Inception and UI Planning

* Joined the UCS503P project team and helped define the problem: collaborators needed a shared coding space rather than repeatedly exchanging code files.
* Contributed to the initial scope for a browser-based room workflow with a welcome screen, editor area, participant list, and room controls.
* Reviewed React UI options and the existing project stack, including CodeMirror, React Router, toast notifications, and avatar display.
* Sketched the user path from entering a username to creating or joining a room, then working in the shared editor.

## Week 2 (Aug 10–Aug 16): React Setup and Visual Foundations

* Set up the React frontend under `code/frontend/` and reviewed the component structure before adding page-level UI.
* Established global layout and style foundations in `App.css` and `index.css`, including typography, colors, spacing, and reusable button/input styles.
* Updated the public HTML metadata and page title so the browser identifies the app as CodeRoom.
* Checked that the screen structure could accommodate both room entry and the editing workspace.

## Week 3 (Aug 17–Aug 23): Components and Workspace Layout

* Built the connected-user display with the `Client.js` component and avatar rendering.
* Designed the editor-page sidebar to hold participant presence and room actions while keeping the editor as the main working area.
* Connected component responsibilities: the page owns room-level state and actions, while the editor component owns CodeMirror setup and editor events.
* Prepared UI and component-structure material for the project presentation and documentation.

## Week 4 (Aug 24–Aug 30): Room Entry and Form Interaction

* Implemented the room-entry controls in `Home.js` for a username and room ID.
* Added the create-room interaction using a generated room identifier and connected the Join action to the editor route.
* Added validation feedback when the required room ID or username is missing.
* Added keyboard interaction so Enter can submit the room-entry form, and checked that the flow provides feedback when inputs are incomplete.

## Week 5 (Aug 31–Sep 6): Editor UI and Collaborator Presence

* Implemented the `Editor.js` wrapper around CodeMirror and connected editor changes to the room event flow.
* Integrated the `Client.js` list with the participant state supplied to the editor page so active collaborators can be represented in the workspace.
* Added the Copy Room ID and Leave controls to the editor page and included user feedback for the copy action.
* Coordinated editor and page behavior with the backend event names so room updates could be displayed in the frontend.

## Week 6 (Sep 7–Sep 13): Interface Polish and Documentation

* Refined the welcome and editor page appearance and removed dated branding from the interface assets where applicable.
* Reviewed the workspace layout at different viewport sizes and noted the need to keep collaborator presence usable on smaller screens.
* Organized frontend files and documented the responsibilities of the Home, EditorPage, Editor, and Client components.
* Worked with the team on README, MkDocs pages, project diagrams, and the initial project report materials.

## Later Feature Work (dates not recorded in the original journal)

The team later reported the following UI and editor enhancements. The calendar dates for this work were not present in the original journal, so they are left undated here rather than guessed.

### Welcome screen and workspace refresh

* Redesigned the welcome screen and editor workspace in `Home.js` and `App.css` to make the room workflow and active editor clearer.
* Updated the room page to present language selection, collaborator information, room ID copying, and code download actions together.
* Added mobile-friendly collaborator display so participants remain accessible on narrow screens.

### Language-aware editor

* Added language definitions and starter snippets for JavaScript, Python, Java, and C++ in `languages.js`.
* Added the matching CodeMirror modes in `Editor.js` and connected language selection to the editor page.
* Worked with the backend changes so the selected language could be shared with room participants and restored for a late joiner.

### Run and assistance workflows

* Added the Run action and output panel for the four supported languages.
* Coordinated frontend run requests with backend connection and CORS preflight fixes so browser requests could reach the configured run service.
* Added chatbot access and an AI-help workflow where a suggested code change can be reviewed and applied in the editor.

## Reflection and Follow-up

* The editor page brings together several workflows, so keeping room state, participant display, and editor state consistent is an ongoing integration concern.
* The test register should be used to record actual browser/runtime results before any feature is marked passed in a submission report.
* As a final delivery step, keep the updated frontend files synchronized with the public repository so the report, journal, and submitted source describe the same revision.

## 2026-12-01: UI verification and course-site branding

* Added automated checks for the room-entry screen, new-room UUID generation, and required-field validation.
* Ran the frontend test suite: 3 tests passed, 0 failed.
* Built the optimized React frontend successfully.
* Reviewed the UCS503 template and brought its TIET logo and course identity into the CodeRoom MkDocs theme and home page.
* Reorganized current design diagrams into dedicated SVG files and archived the old raster diagrams after checking their claims against source.
* Recorded the source-revision limitation: the present checkout has a JavaScript editor and room/code events; it does not contain the later-reported language selector, run endpoint, chatbot, or AI help.
* Added test and build logs as evidence. Two-browser, backend and runtime integration cases remain unrun.
