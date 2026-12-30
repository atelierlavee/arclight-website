---
title: Configuration
description: Every setting in Arc Light's docker/.env file, including StashDB and ThePornDB API keys, folders, ports and local AI.
---

Most settings are in the app. A few belong to the server, and are set outside it.

- **Docker:** put them in `docker/.env`, then run `make up`. You can start from `.env.example`.
- **Mac app:** the setup screen asks for your library folder and API keys. To add a key later, quit the app and edit `settings.json` in `~/Library/Application Support/Arc Light/`, where they're called `stashdbApiKey` and `tpdbApiKey`.

Everything here is optional.

## API keys

| Variable | What it turns on | Where to get it |
|---|---|---|
| `STASHDB_API_KEY` | Sync, Wanted and releases | Your account settings on [stashdb.org](https://stashdb.org) |
| `TPDB_API_KEY` | Chapters | Your account settings on [theporndb.net](https://theporndb.net) |

:::caution
Treat keys like passwords. Never commit `docker/.env` or paste it into an issue. Backups don't include it.
:::

## Folders

| Variable | What it does | Default |
|---|---|---|
| `MEDIA_ROOT` | Your library, mounted read-only | `./media-placeholder` |
| `HOME_ROOT` | What the folder picker can browse | Your home folder |
| `BACKUP_DIR` | Where backups go | `../backups` |
| `LIBRARY_RW_SOURCE`, `LIBRARY_RW_TARGET` | Let the app rename files. See [File names](/docs/file-names/) | Off |

## Network

| Variable | What it does | Default |
|---|---|---|
| `APP_PORT` | The port Arc Light opens on | `3000` |
| `LAN_HOST` | This computer's wifi address, for the phone link | Found by `make up` |
| `WEBAUTHN_ORIGIN` | Addresses allowed to use Touch ID and passkeys, separated by commas | `http://localhost:5173,http://localhost:3000` |

## Local AI

See [Local AI](/docs/local-ai/) for how to set it up.

| Variable | What it does | Default |
|---|---|---|
| `OLLAMA_URL` | Turns on local AI | Off |
| `AI_CHAT_MODEL` | Ask's model. Any Ollama model with tool support | `qwen3:4b-instruct-2507` |
| `AI_CHAT_THINK` | Let Ask reason first: `off`, `on` or `auto` | `off` |
| `AI_KEEP_ALIVE` | How long Ask's model stays loaded | `2m` |
| `AI_IMAGE_MODEL` | The visual search model. Changing it indexes everything again | `Xenova/clip-vit-base-patch32` |
