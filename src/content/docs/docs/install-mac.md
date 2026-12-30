---
title: Install on a Mac
description: Build and install the Arc Light desktop app on an Apple Silicon Mac. It includes its own database and video tools, so you don't need Docker.
---

The Mac app has everything inside it, including the database and video tools. It adds a menu bar panel, a panic shortcut and Touch ID.

:::note
There's no ready-made download yet. You build the app once on your own Mac, then install it like any other.
:::

## You need

- A Mac with Apple Silicon (M1 or later)
- Git and Node 22
- Apple's command-line tools: `xcode-select --install`

## Build it

```bash
git clone https://github.com/atelierlavee/arclight.git
cd arclight
npm install
cd desktop
npm install
npm run dist
```

The first build downloads the database and video tools, so it takes the longest.

## Install it

1. Open the `.dmg` file in `desktop/out`.
2. Drag Arc Light to Applications.
3. The first time, right-click the app and choose **Open**. It isn't signed by an Apple developer account, so macOS asks.

## The menu bar

Click the menu bar icon, or press <kbd>⌃⌥⌘K</kbd> from any app, for a small panel: what's playing, search, videos to resume and new arrivals. Right-click it for settings, such as opening at login.

<kbd>⌃⌥⌘H</kbd> is the **panic** shortcut. From any app, it pauses playback, locks Arc Light and hides its windows.

## Where it keeps things

Everything is in `~/Library/Application Support/Arc Light/`: the database, posters and previews, backups, logs and settings.

## Update

[Make a backup](/docs/backups/), then run `git pull` and build again. Replace the app in Applications with the new one. Your library stays where it is.

## Moving from Docker

1. In the Docker version, make a backup in Settings.
2. Open the Mac app. On its setup screen, choose the folder Docker used as `MEDIA_ROOT`, and the backup.
3. It restores your library and corrects the file paths. Posters and previews rebuild in the background.
