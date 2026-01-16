# Book Collection & Reading Dashboard

A single-page React + TypeScript dashboard to manage a personal library: log books, mark reading status, rate them, add notes, and view lightweight charts that surface genre mix and monthly reading momentum.

## Features
- **Add a Book**: Title, genres (comma separated), status (Read / Want to Read), rating, and notes. Records timestamp automatically.
- **Edit Book Details**: Inline edit form reuses the add form; updates any field. Batch updates supported via selection bar.
- **Delete a Book**: Row-level delete with confirmation dialog.
- **View Book List**: Responsive table with search, sorting (title, status, rating, added date), and multi-select checkboxes.
- **Reading Summary Dashboard**: At-a-glance metrics (total, read vs. want, average rating) plus visual bars for genre distribution and monthly reading completions.

## Project Structure
- `src/App.tsx` — state management, feature wiring, layout.
- `src/components` — `BookForm`, `BookList`, `BatchEditBar`, `Dashboard`.
- `src/styles/theme.css` — soft blue theme, spacing scale, card + grid layout tokens.

## Run the UI (Windows, one-click)
1. Ensure Node.js 18+ is installed.
2. Double-click `start.bat` (or run it in a terminal). It will:
   - Install dependencies on first run (`npm install`).
   - Start Vite dev server and auto-open the default browser.

If you prefer manual commands:
```bash
npm install
npm run dev -- --open
```

## Notes on UI Design
- **Palette**: Soft blues on light neutral background (`--primary: #4d7cfe`, `--accent: #7cc2f6`).
- **Typography**: Space Grotesk (Google Fonts) with tight letter spacing for a modern feel.
- **Layout**: Card-first grid, generous 12–14px spacing tokens, rounded corners, subtle shadows for depth.
- **Responsiveness**: Table hides low-priority columns on small screens; grids auto-fit to available width.

## Dependencies
- React 18, ReactDOM 18
- Vite 5, TypeScript 5, @vitejs/plugin-react

No external charting libraries are used; charts are simple CSS-driven bars for portability.
