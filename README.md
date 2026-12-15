# Luigi Quita — Portfolio

Personal portfolio for [iamluigiquita.cv](https://iamluigiquita.cv/), built with React, Vite, Tailwind CSS, Three.js, cannon-es, and GSAP in an MVVM folder structure.

## Structure (MVVM)

```text
src/
├── models/         # Portfolio data (profile, projects, skills, about)
├── services/       # Three.js / cannon-es engines, theme, and clipboard helpers
├── viewmodels/     # React hooks for project stage, 3D playground, theme, palette, toast
├── views/          # Page sections (Header, Hero, Projects, 3D Playground, Skills, About & Contact)
├── components/     # Reusable UI (SpotlightCard, CaseStudyModal, CommandPalette, TechIcon, SocialIcon)
└── styles/         # Dark/light theme tokens and Tailwind CSS setup
```

## Featured Projects

- **Game Vault** — React game browser powered by the RAWG API.
- **Eggscavator** — Roblox Studio 3D story game with cutscenes, chapters, and multiple endings.
- **PawCare** — Offline-first Flutter & SQLite pet-care app.
- **WorkProof** — React, Express, and Firebase platform connecting recent graduates with paid remote projects.

## Local Development

```bash
npm install
npm run dev
npm run build
```

## Deployment

Pushes to `main` trigger `.github/workflows/deploy.yml`, which builds `dist/` and deploys to GitHub Pages (`iamluigiquita.cv`).
