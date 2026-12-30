---
title: Install with Docker
description: Run Arc Light with Docker on Linux, Windows or Mac, choose your video folders, change the port and update to a new version.
---

This works on any computer that runs Docker. On an Apple Silicon Mac, the [Mac app](/docs/install-mac/) is simpler to live with.

## You need

- [Docker](https://docs.docker.com/get-started/get-docker/) with Compose, which Docker Desktop includes
- Git
- `make`, which most Linux and Mac computers have. On Windows, run the commands inside [WSL](https://learn.microsoft.com/windows/wsl/install).

## Start it

```bash
git clone https://github.com/atelierlavee/arclight.git
cd arclight
make up
```

The first start builds the app, which takes a few minutes. Then open <http://localhost:3000> and create your account.

## Let it see your videos

By default, the folder picker in **Settings → Library** can browse your home folder, and on a Mac your external drives. If your videos are there, there's nothing to set up.

If they're somewhere else, create a file called `docker/.env` and say where:

```bash
# docker/.env
MEDIA_ROOT=/mnt/videos
```

Run `make up` again. The folder appears as `/media` in the picker. Your videos are always mounted read-only.

## Common commands

| Command | What it does |
|---|---|
| `make up` | Start, building first if needed |
| `make down` | Stop. Your library data is kept |
| `make restart` | Stop, then start again |
| `make logs` | Follow the log |
| `make` | List every command |

:::caution
`make reset` deletes the database and everything you've added in the app. It asks first, and never touches your video files.
:::

## If port 3000 is taken

```bash
APP_PORT=3001 make up
```

Then open <http://localhost:3001>. To use Touch ID or passkeys there, add that address to `WEBAUTHN_ORIGIN` in [Configuration](/docs/configuration/).

## Update

[Make a backup](/docs/backups/) first, then:

```bash
git pull
make up
```
