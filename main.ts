import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "★☆☆☆☆ Ran me into the same lava pit 14 times, whispering 'I'll jump later' every single run. I'm not a hero now, I'm a marshmallow with a sword.";

const MAX_CHARACTERS = 199;

function checkReview(text: string): void {
  const characters = [...text].length;
  if (characters < 1 || characters > MAX_CHARACTERS) {
    throw new Error(
      `review must be 1-${MAX_CHARACTERS} characters, got ${characters}`,
    );
  }
  if (text.trim() !== text || /[\r\n]/.test(text)) {
    throw new Error("review must be a single line with no outer whitespace");
  }
  if (!text.startsWith("★")) {
    throw new Error("review must open with its star rating");
  }
}

checkReview(review);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
console.log(review);
