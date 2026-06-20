# Build a Drag-and-Drop Kanban Task Manager with React

## Project Overview

Kanban Task Manager is a responsive single-page task management application built using React. The application follows the Kanban workflow methodology by organizing tasks into three stages:

* To Do
* In Progress
* Done

Users can create, edit, delete, search, filter, and move tasks between columns using drag-and-drop functionality. Task data is persisted using the browser's Local Storage API, ensuring that tasks remain available even after page refreshes.

The project demonstrates modern frontend development concepts including component-based architecture, state management with React Hooks, drag-and-drop interactions, form validation, local storage persistence, responsive design, and containerized deployment using Docker.

---

# Features

## Task Management

* Create new tasks
* Edit existing tasks
* Delete tasks
* Assign priority levels
* Set due dates
* Unique task identification

## Kanban Workflow

* Three workflow columns:

  * To Do
  * In Progress
  * Done
* Drag-and-drop task movement between columns
* Real-time task updates

## Filtering and Search

* Filter tasks by priority

  * Low
  * Medium
  * High
* Search tasks by:

  * Title
  * Description

## Data Persistence

* Tasks are automatically saved to Local Storage
* Task positions are preserved after browser refresh
* No backend or database required

## Responsive Design

* Mobile responsive layout
* Tablet responsive layout
* Desktop optimized layout

## Docker Support

* Dockerized production build
* Nginx web server deployment
* Docker Compose support
* Multi-stage Docker build optimization

---

# Technology Stack

## Frontend

* React
* Vite
* JavaScript (ES6+)

## Styling

* Tailwind CSS

## State Management

* React Hooks

  * useState
  * useEffect

## Form Handling

* React Hook Form

## Drag and Drop

* DnD Kit

  * @dnd-kit/core
  * @dnd-kit/sortable

## Date Handling

* date-fns

## Containerization

* Docker
* Docker Compose
* Nginx

---

# Project Architecture

The application follows a component-based architecture.

```text
App
│
├── KanbanBoard
│   │
│   ├── Column (To Do)
│   │   └── TaskCard
│   │
│   ├── Column (In Progress)
│   │   └── TaskCard
│   │
│   └── Column (Done)
│       └── TaskCard
│
└── TaskForm
```

### Responsibilities

#### App.jsx

* Global state management
* Task CRUD operations
* Local storage persistence
* Search functionality
* Priority filtering
* Drag-and-drop state updates

#### KanbanBoard.jsx

* Renders all board columns
* Passes task data and handlers

#### Column.jsx

* Renders a single Kanban column
* Configures droppable areas

#### TaskCard.jsx

* Displays task information
* Implements draggable functionality
* Handles edit and delete actions

#### TaskForm.jsx

* Task creation
* Task editing
* Form validation

---

# Folder Structure

```text
my-kanban-app/
│
├── public/
│
├── src/
│   │
│   ├── components/
│   │   ├── Column.jsx
│   │   ├── KanbanBoard.jsx
│   │   ├── TaskCard.jsx
│   │   └── TaskForm.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── .gitignore
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

---

# Core Requirements Implemented

## Requirement 1: Initial Board Rendering

Implemented:

* To Do column
* In Progress column
* Done column

Test IDs:

```text
column-todo
column-in-progress
column-done
```

Status: Completed

---

## Requirement 2: Add Task Form

Implemented:

* Title input
* Description textarea
* Priority selector
* Due date picker
* Submit button

Test IDs:

```text
add-task-button
task-title-input
task-description-input
task-priority-select
task-duedate-input
task-submit-button
```

Status: Completed

---

## Requirement 3: Task Creation

Implemented:

* New tasks added to To Do column
* Unique ID generation using Date.now()

Status: Completed

---

## Requirement 4: Drag and Drop

Implemented using:

```text
@dnd-kit/core
```

Features:

* Draggable task cards
* Droppable columns
* Dynamic task movement
* State updates after drop

Status: Completed

---

## Requirement 5: Edit Task

Implemented:

* Pre-filled edit form
* Update task details
* Preserve column location

Status: Completed

---

## Requirement 6: Delete Task

Implemented:

* Delete button on every task
* Immediate removal from board

Status: Completed

---

## Requirement 7: Column Counters

Implemented:

```text
column-counter-todo
column-counter-in-progress
column-counter-done
```

Counters update automatically when:

* Tasks are created
* Tasks are moved
* Tasks are deleted

Status: Completed

---

## Requirement 8: Priority Filter

Implemented:

```text
priority-filter
```

Supports:

* All
* Low
* Medium
* High

Status: Completed

---

## Requirement 9: Search Filter

Implemented:

```text
search-input
```

Searches:

* Task title
* Task description

Real-time filtering supported.

Status: Completed

---

## Requirement 10: Local Storage Persistence

Implemented:

```javascript
localStorage.setItem(...)
localStorage.getItem(...)
```

Features:

* Automatic save
* Automatic load
* Task position persistence

Status: Completed

---

# State Management

Application state is maintained using React Hooks.

Main state structure:

```javascript
{
  todo: [],
  "in-progress": [],
  done: []
}
```

Benefits:

* Simple updates
* Easy drag-and-drop handling
* Straightforward persistence

---

# Local Storage Implementation

Tasks are automatically stored using:

```javascript
useEffect(() => {
  localStorage.setItem(
    "kanban-tasks",
    JSON.stringify(tasks)
  );
}, [tasks]);
```

Benefits:

* No backend required
* Fast persistence
* Session recovery

---

# Drag and Drop Implementation

Implemented using DnD Kit.

Components used:

```javascript
DndContext
useDraggable
useDroppable
```

Workflow:

1. User drags task
2. Column detects drop
3. onDragEnd executes
4. State updates
5. UI re-renders

---

# Responsive Design

Responsive layouts implemented using Tailwind CSS.

### Mobile

```text
1 Column Layout
```

### Tablet

```text
2 Column Layout
```

### Desktop

```text
3 Column Layout
```

Features:

* Flexible grid system
* Responsive spacing
* Mobile-friendly interactions

---

# Docker Implementation

## Dockerfile

A multi-stage Docker build is used.

### Build Stage

* Node.js Alpine image
* Install dependencies
* Generate production build

### Production Stage

* Nginx Alpine image
* Serve static build files

Benefits:

* Smaller image size
* Faster deployment
* Production ready

---

## Docker Compose

Container orchestration is handled using:

```yaml
services:
  kanban-app:
    build: .
    container_name: kanban-app
    ports:
      - "8080:80"
```

---

# Installation

## Clone Repository

```bash
git clone <repository-url>
cd my-kanban-app
```

## Install Dependencies

```bash
npm install
```

## Start Development Server

```bash
npm run dev
```

Application:

```text
http://localhost:5173
```

---

# Production Build

Build application:

```bash
npm run build
```

Preview build:

```bash
npm run preview
```

---

# Docker Usage

Build image:

```bash
docker build -t my-kanban-app .
```

Run container:

```bash
docker run -d -p 8080:80 my-kanban-app
```

Open:

```text
http://localhost:8080
```

---

# Docker Compose Usage

Start:

```bash
docker compose up -d
```

Stop:

```bash
docker compose down
```

Rebuild:

```bash
docker compose up --build -d
```

---

# Quality Verification

The project has been verified for:

* Successful application build
* ESLint validation
* Drag-and-drop functionality
* Search functionality
* Priority filtering
* Edit functionality
* Delete functionality
* Local storage persistence
* Responsive layout behavior
* Docker containerization

---

# Challenges Faced

## Drag-and-Drop Event Handling

Issue:

* Edit and delete buttons conflicted with drag events.

Resolution:

* Added event propagation control to prevent drag listeners from intercepting button clicks.

---

## Cross-Column Task Editing

Issue:

* Editing initially worked only for tasks in the To Do column.

Resolution:

* Updated edit logic to search and update tasks regardless of their current column.

---

## Local Storage Synchronization

Issue:

* Ensuring drag-and-drop changes persisted after refresh.

Resolution:

* Added automatic state synchronization through useEffect.

---

## Docker Port Conflicts

Issue:

* Port 8080 was already occupied by an existing container.

Resolution:

* Removed the existing container and restarted using Docker Compose.

---

# Future Improvements

Potential enhancements include:

* Task labels and categories
* User authentication
* Dark mode support
* Task comments
* Task attachments
* Activity history
* Backend API integration
* Database persistence
* Multi-user collaboration
* Real-time synchronization
* Keyboard-accessible drag-and-drop
* Advanced filtering and sorting
* Task archiving
* Due date reminders
* Unit and integration testing

---

# Conclusion

This project demonstrates the implementation of a modern Kanban-style task management application using React and related frontend technologies. It incorporates drag-and-drop interactions, local persistence, responsive design principles, reusable component architecture, and containerized deployment practices. The application satisfies all specified functional requirements and provides a scalable foundation for future enhancements.
