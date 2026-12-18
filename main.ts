import { mkdirSync, writeFileSync } from "node:fs";

// Final excuse: say-it-at-the-door plain, original reason, punchline last.
const excuse =
  "Sorry I'm late! A stranger and I both said 'no, after you' at a door and neither of us blinked for twenty minutes. He's still there, winning.";

if (excuse.length > 200) throw new Error("excuse too long");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
