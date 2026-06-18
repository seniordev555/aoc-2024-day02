/**
 * AoC 2024 Day 2 — Part 1
 *
 * A report is SAFE if:
 *  - All levels are strictly increasing OR strictly decreasing
 *  - Adjacent difference is between 1 and 3 (inclusive)
 */

/** Returns true if levels are strictly monotonic with adjacent differences of 1–3. */
export function isSafe(levels: number[]): boolean {
  if (levels.length < 2) return true;

  const firstDiff = levels[1] - levels[0];
  if (firstDiff === 0 || Math.abs(firstDiff) > 3) return false;

  const ascending = firstDiff > 0;

  for (let i = 2; i < levels.length; i++) {
    const diff = levels[i] - levels[i - 1];
    if (diff === 0 || Math.abs(diff) > 3) return false;
    if (ascending !== diff > 0) return false;
  }

  return true;
}

/** Counts how many reports in the puzzle input are safe. */
export function solve(input: string): number {
  let safeCount = 0;
  for (const line of input.trim().split("\n")) {
    const levels = line.trim().split(/\s+/).map(Number);
    if (isSafe(levels)) safeCount++;
  }
  return safeCount;
}
