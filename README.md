# Moleo

A Duolingo-style **Class 12 NCERT Chemistry** trainer built as a fast, client-side web app. Short interactive lessons, instant feedback, procedural numericals, high-yield exam flags, and structured guidebook notes — all running directly in the browser with no backend required.

## Features

- **10 NCERT Units, 39 Skills**: Covers the full Class 12 Chemistry syllabus from *Solutions* to *Biomolecules*.
- **7 Interactive Question Types**: Multiple choice, tap-to-select, true/false, pair matching, fill-in-the-blank, ordering, and numeric problems with unit hints and rounding tolerances.
- **Procedural Question Generators**: 20 skills include seeded, formula-driven question generators for fresh numericals and practice drills.
- **Guidebook Notes (`/notes/$skillId`)**: Structured summaries, comparison cards, Q&A blocks, worked examples, formulas, and tables for every skill.
- **Exam Radar (`/exam`)**: 3 highest-yield exam points highlighted for each of the 10 units.
- **Practice Mode (`/practice`)**: *Repair misses* for reviewing wrong answers and a 12-question *Surprise mix* across the syllabus.
- **Gamified Progress**: Daily XP goal, streaks, hearts (with Cram Mode for unlimited hearts), gems, a Gem Shop (`/shop`), Amethyst League (`/league`), and synthesized Web Audio sound effects.
- **Local Persistence**: Progress is saved automatically in browser `localStorage` (`moleo-progress-v1`).

## Syllabus Covered

1. **Solutions** (7 skills)
2. **Electrochemistry** (5 skills)
3. **Chemical Kinetics** (4 skills)
4. **The d- and f-Block** (4 skills)
5. **Coordination Compounds** (4 skills)
6. **Haloalkanes & Haloarenes** (3 skills)
7. **Alcohols, Phenols & Ethers** (3 skills)
8. **Aldehydes, Ketones & Acids** (3 skills)
9. **Amines** (3 skills)
10. **Biomolecules** (3 skills)

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Routing**: TanStack Router (hash-based routing for static hosting)
- **Styling**: Tailwind CSS v4
- **State**: Zustand (`persist` middleware)
- **Icons**: Lucide React

## Local Development

```bash
npm install
npm run dev
```

Build and preview the production bundle locally:

```bash
npm run build
npm run preview
```

## Deployment

This project builds to a static `dist/` folder and deploys automatically to **GitHub Pages** via `.github/workflows/deploy.yml` on every push to `main`.

## Project Structure

```text
src/
├── components/        # AppShell, Onboarding, SkillPath, LessonPlayer, NotesView, Mascot
├── lib/
│   ├── content/       # Unit data (unit1–unit10), extras, procedural generators, picker
│   ├── sound.ts       # Web Audio API sound effects
│   ├── store.ts       # Zustand progress store (localStorage)
│   └── utils.ts       # Answer normalization, unit themes, league rivals
└── routes/            # File-based TanStack Router pages
```
