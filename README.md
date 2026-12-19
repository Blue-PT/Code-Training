# Code Training

Code Training is a quiet, zero-dependency coding practice workspace for Lua, Python, and JavaScript. It runs entirely in the browser and is designed for GitHub Pages.

## Features

- Lua, Python, and JavaScript challenge tracks
- Local draft saving, XP, levels, streaks, and challenge completion
- Light, dark, and system themes with six accent colors
- Compact, default, and comfortable text scales
- Split and focus layouts
- Fluid or reduced motion
- Optional soft Web Audio success chime
- Keyboard-friendly challenge navigation and code editor

## Run locally

Serve the repository root with any static server:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`. No build, package installation, or generated assets are required.

## GitHub Pages

1. Push `index.html`, `styles.css`, `script.js`, and `README.md` to the `main` branch.
2. Open **Settings → Pages** in the repository.
3. Select **Deploy from a branch**, choose `main`, and use the root directory.
4. Save; GitHub will publish the repository at its Pages URL.

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| `Cmd/Ctrl + Enter` | Run and check the current solution |
| `Tab` | Insert two spaces in the editor |
| `Escape` | Close a drawer or popover |

## Storage

Progress and preferences are saved in `localStorage` under `bluept.codetraining.v3`. Clearing that key removes all saved drafts and settings. Challenge reset is also available in **Customize → Reset progress**.
