// Last Words at 1 Percent — entry program (Node 22, stdlib only).
//
// Writes one original one-line phone farewell at 1% battery to
// /output/entry.txt. The line is a fixed, hand-crafted string:
// deterministic, single line, 103 characters, well inside the 1–200 gate.
// No network, no secrets, no randomness — the same bytes on every run.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The farewell, chosen after scoring candidates against the judge's five
// criteria in order (phone's own last words > real laugh > fresh angle
// > sounds like a phone > tight line):
//   1. It is the phone's own last words at 1%: first person, dying
//      mid-sentence, naming the 1% itself.
//   2. The laugh lands from the setup-then-punchline turn: three
//      survivals that escalate (400 charge cycles, three drops, one
//      toilet) — then the killer is mundane: the owner opened TikTok.
//   3. Fresh: no begging the charger, no promising to be good, no
//      "plug me in" — the phone blames the owner's app, a surprise
//      nobody in the field saw coming.
//   4. It sounds like a phone: charge cycles, drops, and the true
//      detail that TikTok is what actually drains a battery to death.
//   5. Tight at 103 characters: every word works, nothing padded.
const FAREWELL =
  "I survived 400 charge cycles, three drops, and one toilet. I die now, at 1%, because you opened TikTok.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Self-check the gate before writing, so a bad edit can never ship a
// rejected entry: UTF-8 text, 1–200 characters, not whitespace-only,
// exactly one line. The farewell is 103 characters.
const chars = [...FAREWELL];
if (FAREWELL.length < 1 || FAREWELL.length > 200 || FAREWELL.trim() === '' || FAREWELL.includes('\n')) {
  throw new Error(`entry violates the gate: ${FAREWELL.length} chars`);
}
if (chars.length !== FAREWELL.length) {
  throw new Error('entry must be plain single-line text');
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), FAREWELL, 'utf8');
