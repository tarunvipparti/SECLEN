# SecLens Standalone Desktop App

SecLens runs **100% offline** with **zero API keys** and **no terminal/server required** once packaged. All topics, 4 explanation modes, custom briefing builder, tools/commands, quizzes, bookmarks, and voiceover narration are bundled right inside the app.

## Build the macOS `.dmg` installer (no Apple Developer account required)

Inside the project folder (`Downloads/s`):

```bash
npm install
npm run desktop:mac
```

Your installer will be created at:

```text
dist-desktop/SecLens-0.1.0-arm64.dmg   (Apple Silicon M1/M2/M3/M4)
dist-desktop/SecLens-0.1.0.dmg         (Intel Mac)
```

Open the `.dmg`, drag **SecLens** into **Applications**, and double-click it to launch.

> **First launch on macOS (unsigned local build):** If macOS says *"SecLens cannot be opened because the developer cannot be verified"*, right-click **SecLens** in **Applications** → click **Open** → click **Open** again (or run `xattr -cr /Applications/SecLens.app` once).

## Quick desktop preview (without creating a `.dmg`)

```bash
npm run desktop:dev
```

## Build for Windows (`.exe`) or Linux (`.AppImage`)

- **Windows:** `npm run desktop:win` → outputs `dist-desktop/SecLens Setup 0.1.0.exe`
- **Linux:** `npm run desktop:linux` → outputs `dist-desktop/SecLens-0.1.0.AppImage`
