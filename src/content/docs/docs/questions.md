---
title: Questions and troubleshooting
description: Answers about Arc Light's cost, videos, API keys, formats and phones, and fixes for common problems such as missing videos and lost passwords.
---

## About Arc Light

### Does it come with videos?

No. It organises videos you already have, and it doesn't download any.

### Is it free?

Yes. It's open source under the Apache 2.0 licence, with nothing to buy.

### Do I need API keys or AI?

No. A StashDB key fills in details for you, and local AI adds smarter search. Without either, you can still organise, browse and watch everything.

### Can more than one person use it?

Yes. There's one account, with separate profiles for the people at home, each with its own PIN and history.

### Which video formats work?

Formats your browser can play start straight away. Others are converted as you watch, which works the computer harder.

### Is there an app for Windows, Linux or phones?

Not as a separate app. On Windows and Linux, run it [with Docker](/docs/install-docker/). On a phone, [open it in the browser](/docs/phone-and-tv/).

## Fixing problems

### My videos don't show in the library

New videos wait in the **Inbox** until you mark them done. If they aren't there either, check the folder is in **Settings → Library** and scan again.

### The folder picker can't find my folder

With Docker, Arc Light only sees the folders you give it. Set `MEDIA_ROOT` as in [Install with Docker](/docs/install-docker/#let-it-see-your-videos).

### My phone can't open it

Check that **Local network access** is on, that the phone is on the same wifi, and that a firewall isn't blocking the port.

### I forgot my password

Choose **Forgot password?** on the sign-in page. It accepts a code from your authenticator app, if you set one up, or a one-time code. That code is written to `backups/password-reset.txt` on the computer running Arc Light, and to its log.

### The first scan is slow

It makes covers and previews for every video, once. Later scans only look at what's changed.

### Something else

Search the [issues on GitHub](https://github.com/atelierlavee/arclight/issues) or open a new one. Leave out real file names, and any screenshots of your library.
