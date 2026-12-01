# 📅 Project Timeline & Gantt Chart

## Project Overview

- **Project Name:** CodeRoom - Real-Time Collaborative Code Editor
- **Team Members:** Yuvraj Jasuja & Harwinder Singh
- **Project Start Date:** August 3, 2026 (`2026-08-03`)
- **Initial prototype milestone:** September 13, 2026 (`2026-09-13`)
- **Updated visual timeline:** August 3–December 1, 2026
- **Verification status:** Frontend UI smoke tests passed 3/3 on December 1; multi-client/backend integration remains unrun.

The original dated schedule describes the initial prototype. The updated image below includes subsequent team-reported enhancements and verification/planning windows; later dates are indicative and features still require source verification, as noted on the chart.

---

## Visual Gantt Chart

[Open the full-size Gantt chart PNG](deliverables/CodeRoom_Gantt_Through_01_Dec_2026.png).

![CodeRoom Gantt chart through December 1, 2026](deliverables/CodeRoom_Gantt_Through_01_Dec_2026.png)

The original phase-level Mermaid schedule follows for reference.

```mermaid
gantt
    title CodeRoom Project Execution Timeline (Aug 2026 - Sep 2026)
    dateFormat  YYYY-MM-DD
    axisFormat  %b %d

    section Phase 1: Project Inception & Planning
    Project ideation and problem statement       :done, p1_1, 2026-08-03, 2026-08-09
    UI wireframing and UX requirements           :done, p1_2, 2026-08-03, 2026-08-09
    Research MERN, Socket.IO and CodeMirror      :done, p1_3, 2026-08-03, 2026-08-09

    section Phase 2: Environment & Git Setup
    Initialize GitHub repository and folders     :done, p2_1, 2026-08-10, 2026-08-16
    Configure Express/Node.js & Socket.IO server  :done, p2_2, 2026-08-10, 2026-08-16
    Set up React frontend and dependencies       :done, p2_3, 2026-08-10, 2026-08-16
    Create CSS theme and HTML baseline           :done, p2_4, 2026-08-10, 2026-08-16

    section Phase 3: Core Development
    Define real-time event protocols             :done, p3_1, 2026-08-17, 2026-08-23
    Build component hierarchy & sidebar layout   :done, p3_2, 2026-08-17, 2026-08-23
    Implement Home page & room creation/joining   :done, p3_3, 2026-08-24, 2026-08-30
    Build room ID and dynamic routing logic      :done, p3_4, 2026-08-24, 2026-08-30
    Implement form validation and interactions  :done, p3_5, 2026-08-24, 2026-08-30

    section Phase 4: Real-Time Editor Integration
    Integrate CodeMirror editor                  :done, p4_1, 2026-08-31, 2026-09-06
    Implement CODE_CHANGE & SYNC_CODE events     :done, p4_2, 2026-08-31, 2026-09-06
    Implement live client list & disconnects     :done, p4_3, 2026-08-31, 2026-09-06
    Build Editor.js and avatar list integration  :done, p4_4, 2026-08-31, 2026-09-06
    Add copy Room ID and leave-room actions      :done, p4_5, 2026-08-31, 2026-09-06

    section Phase 5: Testing, Documentation & Delivery
    Resolve merge conflicts & standardize repo   :done, p5_1, 2026-09-07, 2026-09-13
    Configure MkDocs & GitHub Actions pipeline   :done, p5_2, 2026-09-07, 2026-09-13
    Create README, docs and project structure    :done, p5_3, 2026-09-07, 2026-09-13
    UI polish, asset cleanup & responsive testing:done, p5_4, 2026-09-07, 2026-09-13
    Multi-client browser verification and QA     :done, p5_5, 2026-09-07, 2026-09-13
```

---

## Detailed Task & Progress Breakdown

### Phase 1: Project Inception & Planning (Aug 3, 2026 – Aug 9, 2026)

| Task | Assigned To | Progress | Start Date | End Date | Status |
| :--- | :--- | :---: | :---: | :---: | :---: |
| Project ideation and problem statement | Yuvraj Jasuja | 100% | 08/03/2026 | 08/09/2026 | Completed |
| UI wireframing and UX requirements | Harwinder Singh | 100% | 08/03/2026 | 08/09/2026 | Completed |
| Research MERN, Socket.IO and CodeMirror | Yuvraj Jasuja | 100% | 08/03/2026 | 08/09/2026 | Completed |

---

### Phase 2: Environment & Git Setup (Aug 10, 2026 – Aug 16, 2026)

| Task | Assigned To | Progress | Start Date | End Date | Status |
| :--- | :--- | :---: | :---: | :---: | :---: |
| Initialize GitHub repository and folders | Yuvraj Jasuja | 100% | 08/10/2026 | 08/16/2026 | Completed |
| Configure Express/Node.js and Socket.IO server | Yuvraj Jasuja | 100% | 08/10/2026 | 08/16/2026 | Completed |
| Set up React frontend and dependencies | Harwinder Singh | 100% | 08/10/2026 | 08/16/2026 | Completed |
| Create CSS theme and HTML baseline | Harwinder Singh | 100% | 08/10/2026 | 08/16/2026 | Completed |

---

### Phase 3: Core Development (Aug 17, 2026 – Aug 30, 2026)

| Task | Assigned To | Progress | Start Date | End Date | Status |
| :--- | :--- | :---: | :---: | :---: | :---: |
| Define real-time event protocols | Yuvraj Jasuja | 100% | 08/17/2026 | 08/23/2026 | Completed |
| Build component hierarchy and sidebar layout | Harwinder Singh | 100% | 08/17/2026 | 08/23/2026 | Completed |
| Implement Home page and room creation/joining | Yuvraj Jasuja | 100% | 08/24/2026 | 08/30/2026 | Completed |
| Build room ID and dynamic routing logic | Yuvraj Jasuja | 100% | 08/24/2026 | 08/30/2026 | Completed |
| Implement form validation and interactions | Harwinder Singh | 100% | 08/24/2026 | 08/30/2026 | Completed |

---

### Phase 4: Real-Time Editor Integration (Aug 31, 2026 – Sep 6, 2026)

| Task | Assigned To | Progress | Start Date | End Date | Status |
| :--- | :--- | :---: | :---: | :---: | :---: |
| Integrate CodeMirror editor | Yuvraj Jasuja | 100% | 08/31/2026 | 09/06/2026 | Completed |
| Implement CODE_CHANGE and SYNC_CODE events | Yuvraj Jasuja | 100% | 08/31/2026 | 09/06/2026 | Completed |
| Implement live client list and disconnect broadcasts | Yuvraj Jasuja | 100% | 08/31/2026 | 09/06/2026 | Completed |
| Build Editor.js and avatar list integration | Harwinder Singh | 100% | 08/31/2026 | 09/06/2026 | Completed |
| Add copy Room ID and leave-room actions | Harwinder Singh | 100% | 08/31/2026 | 09/06/2026 | Completed |

---

### Phase 5: Testing, Documentation & Delivery (Sep 7, 2026 – Sep 13, 2026)

| Task | Assigned To | Progress | Start Date | End Date | Status |
| :--- | :--- | :---: | :---: | :---: | :---: |
| Resolve merge conflicts and standardize repository | Yuvraj Jasuja | 100% | 09/07/2026 | 09/13/2026 | Completed |
| Configure MkDocs and GitHub Actions pipeline | Yuvraj Jasuja | 100% | 09/07/2026 | 09/13/2026 | Completed |
| Create README, docs and project structure | Yuvraj Jasuja | 100% | 09/07/2026 | 09/13/2026 | Completed |
| UI polish, asset cleanup and responsive testing | Harwinder Singh | 100% | 09/07/2026 | 09/13/2026 | Completed |
| Multi-client browser verification and QA | Harwinder Singh | 100% | 09/07/2026 | 09/13/2026 | Completed |

---

## Later Feature Additions

The project was subsequently expanded with the following features. They are part of the current project description, but this source timeline does not record when each was completed:

- Refreshed welcome screen and editor workspace.
- JavaScript, Python, Java, and C++ editor modes, language selection, and starter snippets.
- Synchronization of selected language and current room state for late joiners.
- Run control and output panel, with backend connection and CORS preflight handling.
- Chatbot and AI-assisted suggestions that can be applied to the editor.
- Mobile-friendly collaborator presence, room ID copying, and code download.

See the [detailed team journals](journals.md) and [test case register](testing.md) for the feature log and verification plan.
