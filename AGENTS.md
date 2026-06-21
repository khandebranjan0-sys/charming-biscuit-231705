# AGENTS.md

This document describes the project architecture for AI agents working on this codebase.

## Project Overview

A Bengali-language wedding invitation website for Debranjan Khan & Subhra Dutta's wedding on December 20, 2027. Built with TanStack Start (React SSR) and deployed on Netlify.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS in `src/styles.css` |
| Language | TypeScript 5 |
| Deployment | Netlify |

## Directory Structure

```
├── public/
│   ├── couple.png      # Photo of the couple (uploaded asset)
│   ├── music.mp3       # Background wedding music (uploaded asset)
│   └── favicon.ico
├── src/
│   ├── routes/
│   │   ├── __root.tsx  # Root layout: sets lang="bn", page title
│   │   └── index.tsx   # Wedding invitation page (single-page app)
│   ├── router.tsx      # TanStack Router setup
│   └── styles.css      # All styling — Tailwind + wedding-specific CSS classes
├── netlify.toml        # Netlify build config
├── vite.config.ts      # Vite + TanStack Start + Netlify plugin config
└── package.json
```

## Key Concepts

### Single-page Invitation

The entire invitation is rendered in `src/routes/index.tsx`. It uses a `useCountdown` hook that counts down to `December 20, 2027 19:00:00` and updates every second via `setInterval`.

### Styling

All styles are in `src/styles.css`. Custom CSS classes (`.wedding-page`, `.card`, `.title`, etc.) are used rather than Tailwind utilities in the JSX, to keep the component readable. The Google Font "Noto Serif Bengali" is loaded for proper Bengali script rendering.

### Assets

Static assets (`couple.png`, `music.mp3`) live in `public/` and are served at the root path (`/couple.png`, `/music.mp3`).

## Conventions

- Components: PascalCase
- No unused routes or data files from the marketing template remain
- Bengali text is used throughout the UI; keep that language for any new UI strings visible to guests
