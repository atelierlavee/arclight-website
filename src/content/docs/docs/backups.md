---
title: Backups
description: Back up and restore your Arc Light library as a single file, and see what a backup leaves out.
---

## Make a backup

Go to **Settings → Server → Backup**. It saves the database and your uploaded images as one `.tar.gz` file.

With Docker, backups go in the `backups` folder of the project. On a Mac, they're in Arc Light's Application Support folder, and you can choose another from the menu bar icon.

## Restore one

Use **Restore**, beside Backup. Arc Light saves a snapshot of the current library first, and changes nothing if the restore fails.

## What's not in it

- **Your videos and photos.** Back those up yourself.
- **Your API keys.** Keep a copy somewhere safe.
- **Ask chats.**
- **The visual search index and the map.** They rebuild themselves.

:::caution
Backups aren't encrypted. Keep them somewhere as private as the videos.
:::
