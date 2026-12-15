# Task App (React)

A small single-page to-do app built with React, React Router and React Bootstrap, with tasks saved in the browser's localStorage.

Built in July 2024 as a learning project, when I was getting into React during my frontend work. It is intentionally small: there is no backend and no user accounts.

Live version (GitHub Pages): https://zaeem007-debug.github.io/mohammad-zaeem-taskapp/
Walkthrough video: https://www.loom.com/share/20ed0068f77342d9b127098687c26973

## Screenshots

Task list:

![Task list](docs/task-list.png)

Adding a task:

![Add task form](docs/add-task.png)

## Features

- Add a task with a description and an initial status (Completed or Incomplete).
- Each task records the date and time it was created.
- Toggle a task between complete and incomplete.
- Delete a task.
- Tasks persist across page reloads via `localStorage` (per browser, no server).
- Two routes (`/` for the list, `/addTask` for the form) plus a "Page not found" route, using `HashRouter` so it works on GitHub Pages.

## Tech stack

- React 18 (Create React App / `react-scripts` 5)
- React Router 6
- React Bootstrap 2 and Bootstrap 5, plus a CSS module for layout
- `gh-pages` for deployment

## Running locally

Requires Node.js (tested with Node 22) and npm.

```bash
npm install
npm start          # development server on http://localhost:3000
npm run build      # production build into build/
```

Deploying to GitHub Pages: `npm run deploy` builds the app and pushes `build/` to the `gh-pages` branch.

## Project structure

```
public/                    static HTML shell and icons
src/
  index.js                 entry point, wraps the app in HashRouter, loads Bootstrap CSS
  App.js                   renders the router
  components/
    RouterSetup.js         route table: /, /addTask, and a catch-all
    TaskList.js            list view: toggle status, delete, saves to localStorage
    AddTask.js             form: description + status toggle, appends to localStorage
    NotFound.js            fallback page
    AddTask.module.css     shared card layout
docs/                      screenshots used in this README
```

## What I learned

- Structuring a small React app into routed components.
- Managing state with `useState`/`useEffect` and persisting it to `localStorage`.
- Using a component library (React Bootstrap) for forms, toggle buttons and lists.
- Why `HashRouter` is needed for client-side routing on GitHub Pages, and deploying with `gh-pages`.

## Known limitations

- Data lives only in the current browser's `localStorage`; there is no backend, sync or login.
- Tasks are identified by their position in the list, not by a stable id, and cannot be edited after creation.
- No input validation: an empty description can be saved.
- `src/App.test.js` is still the Create React App placeholder test and fails; there are no real tests.
- The `homepage` field in `package.json` points to `/taskapp/`, but the repository is named `mohammad-zaeem-taskapp`; it needs updating before the next `npm run deploy`, or the deployed asset paths will be wrong.
- Create React App is no longer maintained; a new project today would use Vite.

## License

MIT, see [LICENSE](LICENSE).
