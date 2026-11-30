# Test Cases

This is the verification register for CodeRoom. Cases executed locally are marked with their observed result; cases without evidence remain “Not run.” The checked-out source is the baseline room editor. Multi-language execution, chatbot, and AI cases await the corresponding code revision.

The downloadable [CSV test register](Test_Cases.csv) contains the planned test cases and the recorded execution status.

## Functional and integration cases

| ID | Area | Setup / action | Expected result | Status |
|---|---|---|---|---|
| TC-01 | Home screen | Render the Home page in the React test environment. | Room entry form, room ID / username inputs, and Join button render. | **PASS** — automated UI test |
| TC-02 | Input validation | Submit room creation or joining with required fields empty. | The user receives validation feedback and is not sent into an invalid room. | **PASS** — automated UI test; toast asserted |
| TC-03 | Create room | Select “new room” in the Home page test. | A UUID-shaped room ID is populated. | **PASS** — automated UI test |
| TC-04 | Join room | Open a valid room ID from a second browser session. | The second participant joins that room and appears in the collaborator UI. | Not run |
| TC-05 | Invalid room / connection | Attempt to join with an invalid ID or unavailable backend. | A clear connection or join error is shown; the interface does not pretend the user joined. | Not run |
| TC-06 | Code synchronization | With two clients in one room, type a short line in client A. | Client B receives the same code; the update does not require a manual refresh. | Not run |
| TC-07 | Language synchronization | Change the selected language in client A. | Client B shows the same selected language and matching editor mode. | Not run |
| TC-08 | Late join snapshot | Add code and select a language, then join from client B. | Client B receives the current room code and selected language. | Not run |
| TC-09 | Room isolation | Join two different room IDs in separate clients and edit one room. | The other room does not receive the first room’s code or language updates. | Not run |
| TC-10 | Presence join | Join an occupied room from another browser. | Existing room members see the newly joined collaborator. | Not run |
| TC-11 | Presence leave | Close or leave one participant’s session. | Remaining participants’ collaborator list updates to remove that participant. | Not run |
| TC-12 | JavaScript editing and run | Select JavaScript, enter a simple program such as `console.log(2 + 3)`, then run it. | The configured runtime returns `5` in the output panel, or a visible runtime error if execution is unavailable. | Not run |
| TC-13 | Python editing and run | Select Python, enter `print(2 + 3)`, then run it. | The configured runtime returns `5` in the output panel, or a visible runtime error if unavailable. | Not run |
| TC-14 | Java editing and run | Select Java, enter a minimal valid program for the configured runner, then run it. | Compilation/execution output is shown, or the compiler/runtime error is visible. | Not run |
| TC-15 | C++ editing and run | Select C++, enter a minimal valid program for the configured runner, then run it. | Compilation/execution output is shown, or the compiler/runtime error is visible. | Not run |
| TC-16 | Run request preflight | From the browser, trigger the run request and inspect the OPTIONS preflight/network response. | CORS preflight permits the configured frontend origin and required method/headers; the browser can make the request. | Not run |
| TC-17 | Run error handling | Submit invalid code or stop/unconfigure the execution service. | Error details are presented in the output area without freezing the editor. | Not run |
| TC-18 | Chatbot | Open the chatbot and submit a short coding question. | The chatbot interface accepts the prompt and displays a response or a clear service error. | Not run |
| TC-19 | AI suggestion apply | Request a code suggestion, review it, and choose the apply action. | The suggestion can be reviewed before applying, and the selected code is inserted into the editor. | Not run |
| TC-20 | Room ID copy | Use the copy-room-ID action. | The room ID is copied and the interface gives feedback. | Not run |
| TC-21 | Download code | Download a file after entering a short program. | A file is downloaded with the current editor contents and an appropriate extension for the selected language. | Not run |
| TC-22 | Mobile collaborator UI | Open an active room at a narrow mobile viewport. | Collaborator identities remain visible and usable without obscuring the editor controls. | Not run |
| TC-23 | Documentation build | Run `mkdocs build` from the repository root. | MkDocs produces the static site with navigation, diagrams, and document links. | **PASS** — local build, 2026-12-01 |
| TC-24 | Pages workflow | Push a change to `main` and inspect GitHub Actions. | The documentation build completes, then the Pages deployment job publishes the site. | Not run |

## Execution record

| Date | Tester | Environment / commit | Passed | Failed | Blocked | Notes |
|---|---|---|---:|---:|---:|---|
| 2026-12-01 | Harwinder Singh | macOS, Node v24, Jest/jsdom and MkDocs | 4 | 0 | 0 | TC-01 to TC-03 UI tests passed (3/3); TC-23 MkDocs build passed. Frontend production build passed separately. No two-browser/backend integration run was performed. |  |

## Reporting a defect

For a failed case, record the case ID, exact steps, expected and actual results, browser console or server logs with secrets removed, and whether the issue is repeatable. Do not paste API keys, access tokens, or private credentials into the issue or journal.

## Evidence

- [Frontend test output](deliverables/test-evidence/frontend-tests.txt) · [browser preview](deliverables/test-evidence/frontend-tests.html)
- [Frontend build output](deliverables/test-evidence/frontend-build.txt) · [browser preview](deliverables/test-evidence/frontend-build.html)
- Re-run tests from `code/frontend/`: `CI=true node node_modules/react-scripts/bin/react-scripts.js test --watchAll=false --runInBand --verbose`.
- Re-run the production build with `node node_modules/react-scripts/bin/react-scripts.js build`.
