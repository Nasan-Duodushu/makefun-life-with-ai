// Per My Last Message — the assistant learned office tone from its owner.
// Daily life with AI, recognised by anyone who has trained a chatbot badly.
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const parts = {
  opening: "My AI assistant now says 'per my last message' to me,",
  turn: "which is fair —",
  landing: "I taught it passive aggression and called it prompt engineering.",
};

const line = `${parts.opening} ${parts.turn} ${parts.landing}`;
const target = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");

if (line.length > 140) throw new Error(`line runs ${line.length} chars, cap is 140`);
await mkdir(resolve(target, ".."), { recursive: true });
await writeFile(target, line + "\n", "utf8");
console.log(`${line.length}/140 chars`);
