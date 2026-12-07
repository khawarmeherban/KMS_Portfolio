# Khawar Meherban Shah — 3D Personal Developer Portfolio

A production-ready personal technology portfolio engineered with **React 19**, **Vite**, **TypeScript**, **Tailwind CSS v4**, **Three.js / React Three Fiber**, **Framer Motion**, and **GSAP**.

## Features

- **Immersive 3D WebGL Scenes**: Interactive neural core (Hero), category-reactive skill polyhedron (Skills), and floating digital globe (Contact) — lazy-loaded with WebGL capability detection, React Error Boundaries, low-power mobile tuning, and `prefers-reduced-motion` support.
- **Centralized Content & Links**: All bio content, projects, screenshots, live URLs, GitHub repositories, resume URL, and social links live in `src/data/portfolio.ts`.
- **Interactive Project Gallery**: 3D tilt cards, configurable screenshots and demo links (no fabricated live URLs), and detailed Case Study modals.
- **Real Contact Form Integration**: Supports Formspree, Web3Forms, or any JSON POST endpoint via `.env` (`VITE_CONTACT_ENDPOINT`), with a transparent `mailto:` fallback when no endpoint is configured.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Configuration

1. Copy `.env.example` to `.env`:
   - `VITE_CONTACT_EMAIL`: Your professional email address.
   - `VITE_RESUME_URL`: Path to your PDF in `public/` (e.g., `/Khawar-Meherban-Shah-Resume.pdf`).
   - `VITE_CONTACT_ENDPOINT`: Optional Formspree (`https://formspree.io/f/...`) or Web3Forms (`https://api.web3forms.com/submit`) endpoint.
   - `VITE_WEB3FORMS_ACCESS_KEY`: Optional Web3Forms access key if using Web3Forms.
2. Update project `previewImage`, `liveUrl`, and `githubUrl` fields in `src/data/portfolio.ts`.
