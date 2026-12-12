import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "★★★★☆: From floor level, landlord sheds socks, drops rice, vacuums my tail weekly, and locks the trash — but sleeps with one hand off the bed so I can check he's alive. Renewing.";

if (line.length < 1 || line.length > 199 || line.includes("\n") || line.includes("\r")) {
  console.error(`Self-check failed: ${line.length} characters, must be one line of 1-199 characters.`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
