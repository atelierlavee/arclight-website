---
title: File names
description: How Arc Light handles file names, how to let it rename finished videos, and what happens when you move or rename files yourself.
---

Name your files however you like. Arc Light never reads details from them.

You can also move or rename files whenever you want. Arc Light recognises a video by its contents, so it keeps its ratings, tags, notes and history.

## Let it rename for you

When you mark a video done in the Inbox, Arc Light can rename the file to match its details:

```text
[Studio] Performer 1, Performer 2 - MM.DD.YYYY - Title
```

You can edit the name first. The file stays in its folder, and subtitles beside it are renamed too.

With Docker, this is off until you make the folder writable. Add both lines to `docker/.env`:

```bash
# The folder on this computer
LIBRARY_RW_SOURCE=/home/you/Videos
# The same folder, as Settings → Library shows it
LIBRARY_RW_TARGET=/host/home/Videos
```

Then run `make up`.

## Catch up later

If a drive was unplugged when you changed a video's details, press **Sync library** (<kbd>Shift</kbd> + <kbd>S</kbd>) once it's back. It lists each file whose name is out of date, old name and new, before it renames anything.
