<<<<<<< HEAD
# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
=======
# R34_Showcase
# 🏎️ Nissan Skyline GT-R R34 — Cinematic Showcase

An immersive, scroll-driven cinematic web experience celebrating the legendary **Nissan Skyline GT-R R34**.

Designed as an interactive automotive documentary rather than a traditional website, this project combines frame-by-frame animation, cinematic storytelling, premium editorial UI, synchronized audio, and luxury motion design to create an unforgettable digital experience.

---

## ✨ Features

* 🎬 Frame-by-frame cinematic animation (286 image sequence)
* 🖱️ Scroll-driven storytelling powered by GSAP
* 🏷️ Engineering blueprint-inspired chapter system
* ✨ Premium editorial typography and layouts
* 🌫️ Cinematic atmosphere with subtle film grain, dust, and lighting
* 🎵 Ambient soundtrack with synchronized engine reveal
* 🚗 Interactive technical specifications and engineering breakdown
* 📖 Legacy, timeline, and archive sections
* 🌙 Luxury-inspired dark interface
* 📱 Fully responsive design
* ⚡ Smooth, optimized animations

---

## 🛠️ Tech Stack

* React
* TypeScript
* Vite
* GSAP
* HTML5 Canvas
* CSS3
* Frame-by-frame animation pipeline
* Custom Audio Manager

---

## 🎯 Design Philosophy

The experience follows a single principle:

> **Luxury is communicated through restraint.**

Every animation, transition, sound, and typography decision has been carefully refined to create a premium experience inspired by modern automotive launches and award-winning interactive websites.

---

## 🎞️ Experience Flow

```text
001 — BEGIN

002 — INTRODUCTION

003 — ENGINEERING

004 — POWERTRAIN

005 — REASSEMBLY

006 — TECHNICAL DATA

007 — LEGACY

008 — TIMELINE

009 — ARCHIVE

010 — THE LEGEND
```

---

## 🎵 Audio Experience

The website uses a minimal two-layer cinematic audio system.

* Ambient automotive soundtrack throughout the experience
* A single synchronized engine rev during the Powertrain reveal
* Silent cinematic ending for maximum emotional impact

---

## 📂 Project Structure

```text
public/
│
├── frames/
│   ├── frame-001.webp
│   ├── frame-002.webp
│   └── ...
│
└── audio/
    ├── bgm.mp3
    └── engine-rev.wav
```

---

## 🚀 Getting Started

Clone the repository:

```bash
git clone https://github.com/your-username/your-repository.git
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```


## 🎨 Inspiration

This project draws inspiration from:

* Luxury automotive product launches
* Editorial design systems
* Interactive digital storytelling
* Modern premium web experiences
* Cinematic motion design

---

## 📜 License

This project is created for educational and portfolio purposes.

The Nissan Skyline GT-R R34 name, imagery, and trademarks belong to their respective owners.

---

## 👨‍💻 Author

**Sanjay R (SNJY)**

Building immersive digital experiences through design, motion, and code.

If you enjoyed this project, consider giving the repository a ⭐.

>>>>>>> e4e1eddc41d8ab7b3825e8611990523cd834b9a7
