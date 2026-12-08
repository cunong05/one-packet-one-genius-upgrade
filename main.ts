// Silky Yolk Upgrade — One Packet, One Genius Upgrade
// make.fun bounty entry — writes one noodle-upgrade sentence to /output/entry.txt
// Node stdlib only, no dependencies. Run with: node main.ts

const fs = require("node:fs");
const path = require("node:path");

const LINE =
  "Bloom the oil sachet with smashed garlic and a pinch of sugar until it crackles, then toss the noodles through it — the bowl turns glossy, garlicky, and hawker-stall rich.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE, "utf8");
