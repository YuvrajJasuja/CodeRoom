# UML and Design Diagrams

The diagrams below are standalone SVGs in [`docs/diagrams/`](diagrams/README.md). They describe the current source tree. In particular, the current backend has no database or code execution endpoint, and the editor initializes in JavaScript mode.

## 1. Use case

![Use case diagram](diagrams/01-use-case.svg)

## 2. Data flow

![Data flow diagram](diagrams/02-data-flow.svg)

## 3. Logical in-memory data model

![Logical data model](diagrams/03-logical-data-model.svg)

This is a conceptual model of live room state; the project does not persist it in a database.

## 4. Activity: join and collaborate

![Activity diagram](diagrams/04-activity.svg)

## 5. Class and module view

![Class diagram](diagrams/05-class-modules.svg)

## 6. Join and code synchronization sequence

![Sequence diagram](diagrams/06-sequence.svg)

## 7. Room communication flow

![Communication diagram](diagrams/07-communication.svg)

## 8. Deployment view

![Deployment diagram](diagrams/08-deployment.svg)

The deployment view shows the repository’s documented deployment arrangement: a browser frontend and a Node/Express Socket.IO server. The MkDocs documentation is built and published separately through GitHub Pages Actions.

## 9. Application components

![Component diagram](diagrams/09-components.svg)
