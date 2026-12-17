# Suprime — Developer Portfolio

A personal portfolio showcasing selected projects, technical interests, and ways to get in touch. Built with React, Vite, and Tailwind CSS.

## What’s inside

- **Hero** — introduction and technology toolbox
- **Selected work** — project summaries and repository links
- **About** — background and interests
- **Contact** — email and GitHub links
- **Responsive layout** with smooth anchor scrolling and lightweight, reduced-motion-aware scroll reveals

## Tech stack

- React
- Vite
- Tailwind CSS 4

## Getting started

Install the dependencies and start the development server:

```sh
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

To preview the production build, run `npm run build` first, then `npm run preview`.

## Project structure

```text
src/
├── components/
│   ├── About.jsx
│   ├── App.jsx
│   ├── Contact.jsx
│   ├── Hero.jsx
│   ├── Nav.jsx
│   └── Work.jsx
├── styles/
│   └── index.css
└── main.jsx
```

Tailwind CSS is enabled by the Vite plugin in `vite.config.js` and imported from `src/styles/index.css`.

## Before publishing

Update the portfolio content, project links, and contact email to your own details. The contact email is set in `src/components/Contact.jsx`.
