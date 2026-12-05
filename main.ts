// A Poem for the Last Message You Never Sent
// Entry: "The Cursor Blinks"
// One concrete scene, present tense: a finished message read back and
// deleted word by word until only the cursor blinks. The poem is the
// whole entry; it must stay inside the 1000-character gate (target 450-650).
// Writes one poem to /output/entry.txt — no network, no extra files.

import { mkdirSync, writeFileSync } from "node:fs";

const poem = `I typed it in the kitchen, standing up,
the kettle clicking off behind me.
Your name, then sorry, then the rest —
three lines that finally said it straight.

I read it back. It sounded true.
Too true. My thumb went to delete
and took the last line first, then sorry,
then your name, one word at a time.

The cursor blinked where you had been.
I watched it blink. I put the phone
face down, and made the tea instead.
The tea went cold. The room stayed quiet.

Somewhere the words are still in the phone,
unsent, unspoken, underneath
the glass — a message with no address,
waiting for a thumb that never comes.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", poem + "\n", "utf8");
