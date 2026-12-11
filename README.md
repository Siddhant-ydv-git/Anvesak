# ANVESAK website

React + Vite + Tailwind. All text and numbers are in `src/data.js`; pages are in `src/App.jsx`; images are in `public/img`.

    npm install
    npm run dev      # local preview
    npm run build    # production build

Deploy: push to GitHub, then in Vercel choose "Add New Project", import the repo (Framework: Vite). `vercel.json` already handles page refreshes on sub-pages.
