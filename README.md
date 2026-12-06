# ⚡ Portfolio.io — Interactive 3D Developer Portfolio

![React](https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript_5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_7-646CFF?style=for-the-badge&logo=vite&logoColor=white)

Interactive developer portfolio built with **React 19**, **TypeScript**, **Three.js**, **Framer Motion**, and **Tailwind CSS v4**, driven by a centralized typed data model (`src/data/resumeData.ts`).

---

## 🧩 Component Architecture

```mermaid
flowchart TD
    APP["App.tsx (Theme State + Key Listener Easter Eggs)"] --> BG["Background3D (Three.js)"]
    APP --> COMP["Global Companions: CursorCat & AnimeDoll"]
    APP --> NAV["Navbar (Theme Toggle & Easter Egg Counter)"]
    APP --> MAIN["Main Sections"]
    DATA["src/data/resumeData.ts"] --> MAIN
    MAIN --> HERO["Hero + Hero3DCanvas"]
    MAIN --> EXP["Experience & Education"]
    MAIN --> PROJ["Projects (Filterable by AI-ML / Cybersecurity)"]
    MAIN --> SK["Skills & Certifications"]
    MAIN --> SQ["SideQuests (XP & Fun Facts)"]
```

---

## ✨ Implemented Features

- **3D Visual Layers:** `Hero3DCanvas` & `Background3D` rendered with `three` (`^0.184.0`).
- **Keyboard Easter Eggs (`useEasterEgg`):**
  - Konami sequence (`↑ ↑ ↓ ↓ ← → ← →`) unlocks `+30 lives` toast & increments navbar egg counter.
  - Typing `sudo` triggers the custom OS easter-egg modal.
- **Interactive Companions & Theme:** `CursorCat`, `AnimeDoll`, `lucide-react` icons, `framer-motion` transitions, and dark/light class toggling on `<html>`.

## 🚀 Run Locally

```bash
npm install
npm run dev      # Vite dev server
npm run build    # Type-check (tsc -b) + production bundle
```