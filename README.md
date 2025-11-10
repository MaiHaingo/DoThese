# Do these

Do these is a lightweight personal task manager built with React. Add upcoming work, mark progress, and keep a sense of momentum with clear statistics and quick filters.

## Features

- Capture new tasks with titles and optional descriptions
- Toggle tasks between completed and active states
- Remove tasks you no longer need
- Filter the list by `All`, `Active`, or `Completed`
- View live statistics for totals, active tasks, and completion rate
- Persist data locally so your list survives page reloads
- Responsive layout with accessible, semantic markup

## Tech Stack

- React 18 with Vite
- Functional components with `useState` and `useEffect`
- CSS Modules for scoped styling
- Local storage for persistence
- `react-icons` for lightweight iconography

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Run the Development Server

```bash
npm run dev
```

The app runs at [http://localhost:5173](http://localhost:5173). Vite provides hot module replacement for rapid iteration.

### Build for Production

```bash
npm run build
```

### Preview the Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── App.jsx              # Application shell and state management
├── App.module.css       # Layout and typography styles
├── components/
│   ├── FilterControls.jsx
│   ├── FilterControls.module.css
│   ├── StatsBar.jsx
│   ├── StatsBar.module.css
│   ├── TaskForm.jsx
│   ├── TaskForm.module.css
│   ├── TaskItem.jsx
│   ├── TaskItem.module.css
│   ├── TaskList.jsx
│   └── TaskList.module.css
├── index.css            # Global resets
└── main.jsx             # React entry point
```

## Implementation Notes

- Tasks are stored in `localStorage` under the key `do-these.tasks`. Invalid or corrupt data is safely ignored on load.
- State lives in `App.jsx` and is passed to child components via props to keep the data flow predictable.
- Styling uses modern CSS techniques (flexbox, grid, and clamp) to stay responsive across viewport sizes.
- Interactive elements include keyboard focus rings, ARIA attributes, and clear accessible labels.

## Testing Ideas

- Add several tasks, refresh the page, and confirm they persist.
- Switch between filters with a mix of completed and active tasks.
- Test on narrow screens to verify the layout adapts gracefully.
- Navigate solely with a keyboard to ensure buttons reveal focus outlines.
