import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The One-Liner Room: Funniest Programmer Joke — one line of programmer
// comedy. The setup is pure reassurance, "my code passed every test",
// and the laugh turns on the last two words: the one test that
// mattered was the user. Every programmer has shipped green tests to
// a human who broke it in a minute, so the joke lands on recognition
// rather than a pun, and nothing in it can be cut without losing it.
// Delivery: say it deadpan, like a status update, and let "the user"
// do the work.
const setup = "My code passed every test except the one that mattered:";
const punchline = "the user.";
const joke = `${setup} ${punchline}`;

function countChars(text: string): number {
  return [...text].length;
}

function sentenceCount(text: string): number {
  return text.split(/[.!?]/).filter((part) => part.trim().length > 0).length;
}

// The gate wants 1-140 characters of UTF-8 text, one line, not only
// white space. One sentence, one line, a joke about programming that
// turns on its last words.
function isJoke(text: string): boolean {
  const chars = countChars(text);
  if (chars < 1 || chars > 140) return false;
  if (text.trim().length === 0) return false;
  if (!text.trimEnd().endsWith(".")) return false;
  if (sentenceCount(text) !== 1) return false;
  if (text.includes("\n")) return false;
  if (text.includes("  ")) return false;
  if (text.trim() !== text) return false;
  if (!text.includes("test") || !text.includes("user")) return false;
  // The turn is the contrast between the tests that passed and the one
  // that mattered, so both halves of it must stay in the line.
  if (!text.includes("passed") || !text.includes("mattered")) return false;
  return true;
}

function main(): void {
  if (!isJoke(joke)) {
    throw new Error(
      `joke must be one line of 1-140 characters, got ${countChars(joke)} chars and ${sentenceCount(joke)} sentences`,
    );
  }
  const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  if (!existsSync(targetDir)) {
    mkdirSync(targetDir, { recursive: true });
  }
  const destination = join(targetDir, "entry.txt");
  writeFileSync(destination, joke, { encoding: "utf8", mode: 0o644 });
}

main();
