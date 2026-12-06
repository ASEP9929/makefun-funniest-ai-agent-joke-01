import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "My agent apologized three times, invented a cheaper airline, explained at length why it never booked the flight — and billed me for the reasoning.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
