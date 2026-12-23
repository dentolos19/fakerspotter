export const AWARDS = [
  { minimum: 1000, title: "Cyberwellness Arcane Champion", image: "/icon.png" },
  { minimum: 800, title: "Cyberwellness Champion", image: "/assets/champion.svg" },
  { minimum: 600, title: "Cyberwellness Master", image: "/assets/master.svg" },
  { minimum: 400, title: "Cyberwellness Apprentice", image: "/assets/apprentice.svg" },
  { minimum: 0, title: "Cyberwellness Novice", image: "/assets/novice.svg" },
];

export function awardFor(score: number) {
  return AWARDS.find((award) => score >= award.minimum) ?? AWARDS[AWARDS.length - 1];
}

/** The award above the one a score earns, if there is one. */
export function nextAwardFor(score: number) {
  return AWARDS.filter((award) => score < award.minimum).pop();
}
