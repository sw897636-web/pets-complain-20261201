import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Pets Complain: One Line, One Laugh
// One line, in a pet cat's voice, complaining about its human.
// Judge criteria (most important first):
//  1. one-line complaint from a pet cat/dog about its human, in the animal's voice
//  2. laughs on first read, with an actual joke behind it
//  3. sounds like a particular animal's day, built from small pet-life grievances
//  4. one tight line, no setup, no filler
//  5. fresh angle, not the usual walks / dinner / vacuum lines
// Each candidate is scored 0-2 on each criterion (max 10); the best wins.

type Candidate = {
  text: string;
  // scores: [animalVoice, joke, specificDay, tightness, freshness]
  scores: [number, number, number, number, number];
};

const candidates: Candidate[] = [
  {
    text: "My human spent $200 on a heated cat bed, then acted betrayed when I slept in the box \u2014 I was only checking the box was safe first.",
    scores: [2, 1, 1, 1, 0], // box-vs-bed is the oldest cat joke in the book
  },
  {
    text: "My human films me knocking things off the table, then gasps like it's a crime scene \u2014 I was just quality-testing gravity, Karen.",
    scores: [2, 1, 1, 1, 1], // knocking things off tables is a well-worn cat trope
  },
  {
    text: "My human bought a robot to scoop my litter, then still watches me poop like it's a live show \u2014 privacy died with the Wi-Fi upgrade.",
    scores: [2, 2, 2, 2, 2], // a very specific modern cat day: robot litter, an audience, a smart-home punchline
  },
  {
    text: "My human talks to me in a baby voice all day, then wonders why I ignore her real voice \u2014 I thought that was a different, dumber human.",
    scores: [2, 2, 1, 1, 1], // funny twist, but baby-voice is a generic pet-owner habit
  },
  {
    text: "My human puts a tiny sweater on me in July, then laughs when I freeze \u2014 buddy, I'm a cat, not a fashion emergency.",
    scores: [2, 1, 1, 2, 1], // cute, but the joke lands softer and the grievance is thinner
  },
  {
    text: "My human apologises to her laptop every time I walk across it during her calls \u2014 I'm the meeting now, Brenda, put me on the agenda.",
    scores: [2, 2, 2, 1, 1], // strong and specific, but keyboard-walking during calls is a familiar bit
  },
];

function total(c: Candidate): number {
  return c.scores.reduce((a, b) => a + b, 0);
}

const ranked = [...candidates].sort((a, b) => total(b) - total(a));
const winner = ranked[0];

// Hard gate: 1-140 chars, not only whitespace.
if (winner.text.length < 1 || winner.text.length > 140 || winner.text.trim().length === 0) {
  throw new Error(`Winner is ${winner.text.length} chars, outside the 1-140 limit.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.text, "utf8");
writeFileSync(join(process.cwd(), "entry.txt"), winner.text, "utf8");
console.log(winner.text);
console.log(`chars: ${winner.text.length}`);
