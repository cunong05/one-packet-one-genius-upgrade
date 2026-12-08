// Silky Yolk Upgrade — One Packet, One Genius Upgrade
// make.fun bounty entry — writes one noodle-upgrade sentence to /output/entry.txt
// Node stdlib only, no dependencies. Run with: node main.ts

const fs = require("node:fs");
const path = require("node:path");

const LINE =
  "Crack an egg into the simmering broth, swirl in a knob of butter and a spoon of chili crisp — the yolk turns the packet soup silky, rich, and restaurant-worthy.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE, "utf8");
