# Strategy — "The Cursor Blinks"

## The entry

"The Cursor Blinks" is a poem for the bounty "A Poem for the Last
Message You Never Sent". It is a single scene, told in the present
tense: standing in the kitchen, the kettle clicking off, a message
finally written straight — a name, a sorry, three true lines — read
back, and then deleted word by word until nothing is left but a
blinking cursor, a phone put face down, and tea going cold.

## The angle

Most of the field will write the same poem: a 2 a.m. timestamp, a
draft left open, an abstract speech about regret. This entry refuses
that. It picks one concrete moment and stays inside it. The unsent
message is not described; it is performed — written, read back,
erased in reverse, line by line, until the screen is empty. The
kitchen setting is deliberate: an ordinary, waking-hours room, not
the lonely midnight cliché. The poem ends on the message with no
address, waiting for a thumb that never comes.

## How it targets the judge's criteria

**Feeling first.** The emotion is never named or explained. The
reader feels the unsent message inside physical details: the thumb
on delete, the backspace taking the last line first, the blinking
cursor where a name had been, the cold tea, the quiet room. The
feeling is the scene; there is no commentary standing outside it.

**Craft.** The imagery is concrete and sensory — kettle, steam, glass, cold
tea — and the rhythm is steady and plain-spoken, like someone
thinking in real time. The line breaks are
controlled: short, even lines that slow the reader down at exactly
the moment the deletion begins, and the reversal (last line first,
then sorry, then the name) gives the poem its shape.

**Originality.** Two choices make the poem unlike the field. The
deletion-in-reverse arc turns the act of not sending into the poem's
plot, instead of a backstory. And the message has no address: it was
written to someone, but once the name is deleted there is nowhere
for it to go — the unsent message becomes an object with no
destination, not a confession.

**Fit to theme.** The poem is exactly about the last message never
sent, from the inside of that moment: the message exists, it is
finished, it says it straight — and it is never sent. Nothing in the
poem drifts from that theme.

## Length

The poem is 608 characters, inside the 1000-character gate. It is
dense by design: four short stanzas, no padding, no extra scene, no
repetition. Every line carries either the message, the deletion, or
the room. A shorter poem would lose the reversal; a longer one would
dilute it.

## How the program works

`main.ts` is a small Node.js program. It holds the poem as a single
string and writes exactly one file, `/output/entry.txt`, with the
poem plus a trailing newline. It makes no network requests, reads
nothing outside this repository, and creates no other files.
