# Preston Kade

[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-18.x-20232A?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.x-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

A cinematic, motion-led portfolio experience for **Preston Kade**, built as a high-performance React single-page application.

## Overview

This project delivers a premium visual presentation with layered glass effects, fluid interactions, and responsive sections tuned for both desktop and mobile. It combines animation-rich UI patterns with a maintainable component architecture and modern frontend tooling.

## Features

- Responsive, single-page portfolio with cinematic section flow
- Glassmorphism-inspired UI system and animated gradient surfaces
- Performance-oriented Vite build pipeline
- Reusable utility classes for motion, reveal, and depth effects
- Accessibility-focused interaction baselines (focus-visible, reduced-motion support)
- Local custom type integration for brand-consistent display typography

## Tech Stack

- Vite
- React 18
- TypeScript
- Tailwind CSS
- shadcn/ui primitives
- Vitest + Testing Library

## Typography

The UI uses a mixed typography system:

- **Body**: `Inter`
- **Accent**: `Space Grotesk`
- **Display**: local **Termina Test** (`font/termina-test/*.otf`) loaded via `@font-face`

`Termina Test` is wired in [`src/index.css`](src/index.css) and applied through CSS variables for intentional heading/display use.

## Preview

Main visual assets currently available in this repository:

![Footer Artwork](assets/footer.png)

## Local Development

```bash
npm install
npm run dev
```

## Build & Preview

```bash
npm run build
npm run preview
```

## Test

```bash
npm run test
```

## Project Structure

```text
src/            # React application source
assets/         # Visual assets used by the site
font/           # Local custom font files
public/         # Static public files (service worker, etc.)
scripts/        # Build/perf utility scripts
```

## Deployment

Production deployment target is **Vercel**.

The repository is configured to deploy as a standard Vite static app.
