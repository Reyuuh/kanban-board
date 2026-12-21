# Kanban Board

A full-stack Kanban board built with **Angular 22** and an **Express + MongoDB** API. You can create, rename, delete and drag tasks between columns, and the order is saved on the server.

I built it to get properly comfortable with modern Angular (signals, standalone components, the new control flow). Before this I mostly worked in React, so I wanted a project where I had to do things "the Angular way" instead of translating React habits.

**Live demo:** [kanban-snowy-eight.vercel.app](https://kanban-snowy-eight.vercel.app)

![Screenshot of the Kanban board](/web/public/images/Early-kanban-concept.png)

---

## Features

- **Three columns:** To do, In progress and Done, each with a live task count
- **Drag and drop** between and within columns. The UI updates instantly and rolls back if the server says no
- **Create, rename and delete** tasks. Rename by double-clicking the title or through the card's ••• menu
- **Edit mode** with Save / Cancel. Enter and Escape work too, and the input is focused and selected automatically
- **Keyboard-accessible options menu** (arrow keys, Escape, focus handling) using Angular CDK Menu
- **Loading and error states**, with a dismissible error banner if the API fails
- **Responsive layout**: columns stack on mobile and sit side by side on desktop
- Styling based on a Figma design, built with CSS custom properties as design tokens

## Tech stack

| | |
|---|---|
| **Frontend** | Angular 22 (standalone components, signals), Angular CDK (Drag & Drop, Menu), RxJS, TypeScript |
| **Backend** | Node.js, Express 5, Mongoose, TypeScript, Helmet, CORS |
| **Database** | MongoDB Atlas |
| **Hosting** | Vercel (frontend and API as two separate projects) |

## How it's put together

```mermaid
flowchart LR
    B[Browser] --> W["Angular app<br/>(Vercel)"]
    W -- "/api/* rewrite" --> A["Express API<br/>(Vercel)"]
    A --> D[(MongoDB Atlas)]
```

The frontend calls `/api/...` on its own domain. In production, `vercel.json` rewrites those requests to the API project, and locally the Angular dev server proxies them to `localhost:3000`. The Angular code never needs to know where the API actually lives.

### A few decisions I'm happy with

**A signal-based store instead of NgRx.** `TaskService` keeps the tasks in a private writable signal and only exposes a read-only version, along with `loading` and `error` signals. Components read the state and call methods like `add()`, `rename()` and `move()`, but they can't change the state directly. For an app this size that gives me most of what a store library would, without the boilerplate.

**Optimistic drag and drop.** When you drop a card, the service updates the signal right away so it feels instant, and keeps a snapshot of the previous state. If the request fails, it puts the snapshot back and shows an error.

**The server owns the order.** The `PATCH /api/tasks/:id/move` route closes the gap in the old column, clamps the new position so it can't go past the end, makes room in the new column and then saves the task. The frontend only sends "put this task here".

**Small components with clear jobs.** The board handles drag and drop and decides where cards go. `TaskCard` handles how a card looks and behaves, using signal `input()`s and `output()`s. The card's styles live on its own `:host`, so the board doesn't style its children from outside.

**Newer Angular features where they actually helped:**
- `@let` in the template, so each column filters its tasks once instead of three times
- `viewChild()` + `effect()` to auto-focus the edit input when it appears, without lifecycle hooks
- `@if` / `@for` / `@empty` control flow throughout

## Running it locally

**You'll need:** Node.js (I use v26, anything recent should work) and a MongoDB connection string. A free MongoDB Atlas cluster is enough.

```bash
git clone https://github.com/Reyuuh/kanban-board.git
cd kanban-board
```

**1. API**

```bash
cd api
npm install
```

Create `api/.env`:

```env
MONGODB_URI=your-mongodb-connection-string
# optional
PORT=3000
CORS_ORIGIN=http://localhost:4200
```

```bash
npm run dev     # API on http://localhost:3000
```

**2. Frontend** (in a second terminal)

```bash
cd web
npm install
npm start       # app on http://localhost:4200
```

If you use VS Code, the **dev: api + web** task in `.vscode/tasks.json` starts both at once.

## API

All routes are under `/api`.

| Method | Route | What it does |
|---|---|---|
| `GET` | `/health` | Health check |
| `GET` | `/tasks` | All tasks, sorted by column and position |
| `POST` | `/tasks` | Create a task (`{ title, status? }`) at the bottom of its column |
| `PATCH` | `/tasks/:id` | Rename a task (`{ title }`) |
| `PATCH` | `/tasks/:id/move` | Move a task (`{ status, order }`) and reorder both columns |
| `DELETE` | `/tasks/:id` | Delete a task |

Invalid ids, failed validation and broken JSON all return `400` through one central error handler.

## Project structure

```
kanban-board/
├── api/                  Express + Mongoose API
│   └── src/
│       ├── models/       Task schema
│       ├── routes/       /api/tasks routes
│       └── server.ts     App setup, middleware, error handler
└── web/                  Angular app
    └── src/app/
        ├── board/        Columns + drag and drop
        ├── task-card/    A single card: view, edit mode, options menu
        ├── task-form/    "Add task" form
        └── tasks/        Task model + TaskService (signal store)
```

## What I learned

- **Signals change how you think about state.** Having one source of truth in a service, with `computed`, `effect` and `viewChild` all built on the same idea, felt simpler than juggling subscriptions everywhere.
- **Optimistic updates are mostly about the unhappy path.** Moving the card instantly was easy. Getting the rollback right when the request fails is the part that took thought.
- **Who owns the styles matters.** Moving the card's styles onto `:host` inside `TaskCard` made the board CSS a lot cleaner, and taught me how Angular's style encapsulation actually works.
- **CSS fails silently.** `200 ms` instead of `200ms`, or a `border` with only a color, just gets ignored without an error. DevTools became my best friend for this.
- **Deploying is part of the project.** Setting up two Vercel projects with a rewrite between them, and a dev proxy that does the same thing locally, taught me more about how frontend and backend talk to each other than any tutorial did.

## What's next

- [ ] Description, due date, tag and priority on each task (API + UI)
- [ ] Sidebar and a header banner with a progress bar, to match the full Figma design
- [ ] Tests for `TaskService` and the API routes

---

Made by [Reyuuh](https://github.com/Reyuuh). Feedback is always welcome.
