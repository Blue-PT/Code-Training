# Code Training

Code Training is a friendly, zero-dependency learning website for people discovering code. It runs entirely in the browser and is designed for GitHub Pages.

## Features

- Home, Learn, Practice, Languages, and My Progress areas with in-page navigation
- A 12-lesson beginner course organized into four animated, progress-aware levels
- Starter challenge tracks for Lua, Python, JavaScript, TypeScript, Ruby, Go, Rust, Java, C, C++, C#, PHP, Swift, Kotlin, SQL, Bash, Dart, and R
- A five-game Arcade with output prediction, bug spotting, code jumbling, memory matches, and hands-on typing rounds
- A contextual offline Code Coach with lesson explanations, progressive challenge hints, and feedback from the local checker
- Installable as a lightweight Progressive Web App, with an offline app shell, native-size icons, and home-screen shortcuts
- A personal daily side quest that celebrates one lesson, one coding challenge, and one Arcade win
- An interactive home-studio code card with rotating language ideas and gentle pointer-responsive depth
- Local draft saving, XP, course and game progress, levels, daily streaks, per-game records, and challenge completion
- Light, dark, and system themes, six curated accents plus a custom color picker, and adjustable glass surfaces
- Compact, default, and comfortable text scales
- Split and focus layouts
- Slow, eased page and component transitions, a live appearance preview, gentle learning and practice feedback, and configurable reduced motion
- Optional synthesized navigation, run, game, and progress sounds with a small audio visualizer
- Optional soft Web Audio run and success chimes
- Keyboard-friendly challenge navigation and code editor

The challenge checker looks for the expected language syntax and patterns, then displays the challenge's sample output. It does not execute arbitrary user code or require language runtimes. The Code Coach is a private, rules-based helper—not a connected generative AI model—and its responses use the current lesson, challenge hint, and local checker. No code or questions are sent to a service.

Arcade games are self-contained rounds. Wins and a personal streak are saved locally; the +5 XP reward remains limited to the first win in each game each day. Memory Match and Type Trail add matching and code-writing play to the original output, debugging, and ordering games.

## Run locally

Serve the repository root with any static server:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`. No build, package installation, or generated assets are required.

## GitHub Pages

1. Push the app files, including `index.html`, `styles.css`, `script.js`, `manifest.webmanifest`, `sw.js`, and the root-level app icons, to the `main` branch.
2. Open **Settings → Pages** in the repository.
3. Select **Deploy from a branch**, choose `main`, and use the root directory.
4. Save; GitHub will publish the repository at its Pages URL.

## Install as an app

On supported desktop and Android browsers, use the **Install** button when it appears or choose **Install app** from the browser menu. On iPhone or iPad, open the site in Safari, tap **Share**, then **Add to Home Screen**. Visit once while online; after the service worker caches the app shell, the lessons and saved progress remain available offline on that device.

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| `Cmd/Ctrl + Enter` | Run and check the current solution |
| `Cmd/Ctrl + K` | Open Languages and focus search |
| `Tab` | Insert two spaces in the editor |
| `Escape` | Close the coach, drawer, or popover |
| `Enter` | Send a message in the Code Coach (`Shift+Enter` adds a line) |

## Storage

Progress and preferences are saved in `localStorage` under `bluept.codetraining.v3`. Clearing that key removes all saved drafts and settings. Challenge reset is also available in **Customize → Reset progress**.
