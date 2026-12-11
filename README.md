# FUTURE MATCHA

A responsive futuristic matcha landing page built with React, TypeScript, Vite, Tailwind CSS, Framer Motion and Lucide icons.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Notes

- The login/signup modal is a front-end demo and validates required fields. It displays a clear message explaining that a real authentication provider is not connected.
- Product add buttons update the bag count.
- Newsletter signup displays a local confirmation; no email is sent.
- Photography and Google Fonts are loaded from external URLs, so an internet connection is needed for those assets.
- To connect real authentication, configure Supabase and replace the demo form handler in `src/App.tsx`.
