// The Worst Excuse for Replying k to a Three-Paragraph Message — make.fun entry.
// Writes one funny one-line excuse to /output/entry.txt. Node 22, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I read all three paragraphs on the toilet, nodded like a therapist, and by paragraph three my legs had gone numb and so had my feelings — k.";

// The bounty caps the line at 280 characters; enforce it here so a
// future edit to LINE can never silently produce an invalid entry.
const MAX_CHARS = 280;

if (LINE.length === 0 || LINE.trim().length === 0) {
  throw new Error("entry line must not be blank");
}
if (LINE.length > MAX_CHARS) {
  throw new Error(
    `entry line is ${LINE.length} chars, exceeds ${MAX_CHARS}-char limit`,
  );
}

const content = LINE.trim();
if (content.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (/\s{2,}/.test(content)) {
  throw new Error("entry must not contain double spaces");
}

// Joke mechanics: the excuse sets up a vivid, specific scene — reading a
// heartfelt message on the toilet, nodding along like a therapist — then
// twists on the word "numb": the legs going numb is physical and expected,
// the feelings going numb is the confession, and the bare "k" at the end
// is the punchline, the entire emotional response reduced to one letter.

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", content, "utf8");
