# Multi-User Task Manager (React)

Assignment project: authenticated multi-user task manager with global state, routing, API integration, and custom hooks.

## Tech stack

- React 18
- React Router 6
- Vite

## Main features

- Login (mocked, no backend) using `AuthContext` + `useAuth`
- Protected routes for `/dashboard`, `/tasks`, `/tasks/:id`
- Tasks loaded from `https://jsonplaceholder.typicode.com/todos`
- CRUD operations for tasks (add, edit, delete)
- Global task state via `TasksContext` + `useTasks`
- Status filtering and debounced search
- Custom hooks:
  - `useAuth`
  - `useTasks`
  - `useFetch`
  - `useDebounce`

## Scripts

```bash
npm install
npm run dev
```

