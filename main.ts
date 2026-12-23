import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "3 PM, your empty mug: I've memorized your keyboard, judged all 47 tabs, and I'm still dry. Refill me or I narrate your meetings out loud.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
