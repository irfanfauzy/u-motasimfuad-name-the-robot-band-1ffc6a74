// Name the Robot Band — make.fun entry.
// Writes one funny robot band name plus its hit song to /output/entry.txt
// (or $ENTRY_OUTPUT for local testing).
// The entry itself is a single fixed string: the band name, an em dash,
// then a one-line note on its hit song. No input is read and no network
// is used, so the output is identical on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "The Blue Screens of Death — their hit 'Ctrl+Alt+Defeat' crashes every venue they play.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY);
