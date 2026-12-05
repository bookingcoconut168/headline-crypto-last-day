import { mkdirSync, writeFileSync } from "node:fs";

// The headline from crypto's last day: BTC crashed to ~$43,500,
// down 16% in a day and 28% in a week, leverage flushed, longs wiped out.
const headline = "Bitcoin Flatlines at $43,500; the Dip Has No Buyers Left";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", headline, { encoding: "utf8", mode: 0o644 });
