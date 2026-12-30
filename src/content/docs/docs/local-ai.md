---
title: Local AI
description: Turn on Ask, search by meaning and visual search in Arc Light with Ollama. The models run on your own computer.
---

Local AI adds **Ask**, search by meaning, and visual search of photos and moments. It runs on your own computer through [Ollama](https://ollama.com), a free program for running AI models. Everything else in Arc Light works without it.

## Turn it on

1. Install Ollama and open it.
2. Download the two models:

   ```bash
   ollama pull nomic-embed-text
   ollama pull qwen3:4b-instruct-2507
   ```

3. Switch it on:
   - **Mac app:** right-click the menu bar icon and turn on **Local AI (Ollama)**.
   - **Docker:** add this to `docker/.env`, then run `make up`.

     ```bash
     OLLAMA_URL=http://host.docker.internal:11434
     ```

:::note[Docker on Linux]
`host.docker.internal` comes with Docker Desktop. With Docker Engine on Linux, use your computer's own network address, and set Ollama to accept connections from it.
:::

Visual search needs no Ollama model of its own. Arc Light downloads a small one, about 90 MB, the first time.

## Let it index

It then works through your library in the background, which can take hours the first time. The top bar shows how far it's got. It pauses while you watch, and results appear as it goes.

## Use it

- **Ask:** press <kbd>Ctrl/Cmd</kbd> + <kbd>K</kbd>, then <kbd>Tab</kbd>. Ask a question, or tell it to queue videos, build a collection or set a mood. It asks you to confirm before changing anything.
- **Visual search:** in the same box, describe what the picture shows.
- **More like this moment:** press <kbd>V</kbd> in the player.
- **Find in video:** the clapperboard on a photo opens the closest moment in its video.
- **Memory:** say "remember that…" and Ask knows it in later chats. Edit what it knows in **Settings → Personal**.

It matches position, setting and outfit, not faces.
