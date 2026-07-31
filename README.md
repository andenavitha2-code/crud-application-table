# Personnel Roster — React CRUD Table

A responsive employee management app built with **React 18 + Vite + TypeScript + Tailwind CSS**. Create, read, update, and delete employee records in a table, with search, validation, and persistence via `localStorage`.

## Features

- **Create** — Add a new employee through a validated form (modal).
- **Read** — All employees listed in a responsive table (stacked cards on mobile).
- **Update** — Edit any record in place, pre-filled in the same form.
- **Delete** — Remove a record after an explicit confirmation dialog.
- **Search** — Filter live across name, email, department, and role.
- **Validation** — Required fields, email format, and duplicate-email checks, with inline error messages.
- **Toasts** — Success/error feedback after every action.
- **Persistence** — Data is saved to `localStorage`, so it survives a page reload.

## Tech stack

- React 18 (functional components + hooks)
- Vite
- TypeScript
- Tailwind CSS

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

### Other scripts

```bash
npm run build     # type-check and build for production
npm run preview   # preview the production build locally
npm run lint      # run eslint
```

## Project structure

```
src/
  components/
    ConfirmDialog.tsx   # delete confirmation modal
    EmployeeForm.tsx     # add/edit form with validation
    EmployeeTable.tsx    # table (desktop) / card list (mobile)
    Modal.tsx             # generic modal shell
    SearchBar.tsx         # live search input
    Toast.tsx              # toast notification stack
  hooks/
    useEmployees.ts       # CRUD state + localStorage persistence
    useToasts.ts            # toast queue
  lib/
    departmentStyles.ts   # deterministic badge colors + initials
  types.ts                    # shared TypeScript types
  App.tsx                      # page composition and state wiring
  index.css                     # Tailwind directives + fonts
```

## Notes

- No backend is required — all state lives in React and is mirrored to `localStorage` under the key `roster:employees`.
- The app ships with three seed employees on first run; clearing your browser storage resets it.
