// One-Line Tech Roast — a single line roasting tech/AI.
// Winner: the AI paywall. Free until you actually need it, then $20 a
// month to be politely wrong, faster. It beats the visible leader
// ("My AI assistant rewrote my working code into a bug, then asked me
// to fix it.") by roasting the subscription model instead of copying
// the coding-assistant angle.
// Five candidates drafted and compared: the paywall line won over the
// Wi-Fi smart-home line, the password-manager line, the overnight-update
// line, and the printer-opinions line — sharpest two-beat structure,
// most current target, most original closing phrase.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "AI is free until you actually need it, then it's $20 a month to be politely wrong, faster.";

// Gate: 1-160 characters, a single line, not just whitespace.
if (line.length < 1 || line.length > 160 || /\n/.test(line) || line.trim().length === 0) {
  throw new Error(`entry line must be a single line of 1-160 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
