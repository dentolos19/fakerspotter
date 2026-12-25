// Moves a player's progress to its new names. Delete this file and its import after January 25, 2027.
const names: [before: string, after: string][] = [["score", "fakerspotter.score"]];
for (const number of [1, 2, 3]) {
  names.push([`room${number}finished`, `fakerspotter.room${number}.finished`]);
  names.push([`room${number}attempt`, `fakerspotter.room${number}.attempt`]);
}

if (typeof localStorage !== "undefined") {
  try {
    for (const [before, after] of names) {
      const value = localStorage.getItem(before);
      if (value !== null && localStorage.getItem(after) === null) localStorage.setItem(after, value);
      localStorage.removeItem(before);
    }
  } catch {
    // A browser that blocks storage has nothing to move.
  }
}
