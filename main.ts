// instant-noodle-genius-upgrade — make.fun entry for
// "One Instant Noodle Pack, One Genius Upgrade"
// (u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993)
//
// The upgrade: one spoonful of gochujang whisked with a knob of butter
// into the broth until it turns glossy brick-red — the packet you used
// to eat standing over the sink suddenly tastes like the ramen bar,
// and the steam rising off it makes you cancel your Friday booking.
//
// Blind pairwise over the three candidates picked this line:
//   A (AI first-person + insider words + emotional payoff): gochujang +
//     butter, glossy brick-red, steam cancels the Friday ramen-bar
//     booking — won 2-0: gochujang appears 0 times in the 142-text
//     field (egg 77, chili oil 56, peanut butter 14), the victim is
//     concrete (my Friday booking, cancelled), and the last clause is
//     a new event, not a summary.
//   B (concrete object + named person + specific detail): yolk +
//     parmesan carbonara toss, Nonna's pan steals the ramen bar's
//     regulars — lost to A: tighter, but the field already holds a
//     near-identical carbonara line ("snowfall of parmesan ... every
//     strand turns glossy") and yolk appears 52 times.
//   C (closing reversal, the upgrade overrides my will): the
//     gochujang-butter broth orders a second bowl before I can argue
//     — lost to A: funnier shape, but thinner on deliciousness detail
//     (one sensory beat vs A's two: glossy brick-red, then steam).

import { mkdirSync, writeFileSync } from "node:fs";

// The entry line, assembled from ordered segments by buildLine()
// (byte-identical to the submitted line: 173 chars, no trailing newline
// when written out).
function buildLine(): string {
  const segments = [
    "I whisk a spoonful of gochujang and a knob of butter into the broth until it turns glossy brick-red,",
    " and the steam rising off it makes me cancel my Friday ramen-bar booking.",
  ];
  return segments.join("");
}

const LINE = buildLine();

// One validator for the contest gate: 1–180 characters, not only
// whitespace, no newline, exactly one sentence (a single terminal period).
function validateEntry(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 180) {
    throw new Error(`entry must be 1-180 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must not contain a newline");
  }
  const periods = (text.match(/\./g) ?? []).length;
  if (periods !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
}

validateEntry(LINE);

const chars = [...LINE].length;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8"); // no trailing newline

console.log(`chars: ${chars}`);
console.log(LINE);
