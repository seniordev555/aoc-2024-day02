import { isSafe } from "./day02-part1";

/**
 * AoC 2024 Day 2 — Part 2
 *
 * Same rules as Part 1, but the Problem Dampener allows removing
 * exactly ONE level from an unsafe report to make it safe.
 */

/** Returns the index of the first element that causes a safety violation. */
export function firstBadIndex(levels: number[]): number {
  const firstDiff = levels[1] - levels[0];
  if (firstDiff === 0 || Math.abs(firstDiff) > 3) return 1;

  const ascending = firstDiff > 0;

  for (let i = 2; i < levels.length; i++) {
    const diff = levels[i] - levels[i - 1];
    if (diff === 0 || Math.abs(diff) > 3 || ascending !== diff > 0) return i;
  }

  return -1;
}

/** Checks safety while virtually skipping one index, without allocating a new array. */
export function isSafeSkipping(levels: number[], skip: number): boolean {
  let prev = -1;
  let ascending: boolean | null = null;

  for (let i = 0; i < levels.length; i++) {
    if (i === skip) continue;

    if (prev === -1) {
      prev = levels[i];
      continue;
    }

    const diff = levels[i] - prev;
    if (diff === 0 || Math.abs(diff) > 3) return false;

    if (ascending === null) {
      ascending = diff > 0;
    } else if (ascending !== diff > 0) {
      return false;
    }

    prev = levels[i];
  }

  return true;
}

/** Returns true if the report is safe with at most one level removed. */
export function isSafeWithDampener(levels: number[]): boolean {
  if (isSafe(levels)) return true;

  const badIdx = firstBadIndex(levels);
  const candidates = new Set([0, badIdx - 1, badIdx].filter((i) => i >= 0));

  for (const skip of candidates) {
    if (isSafeSkipping(levels, skip)) return true;
  }

  return false;
}

/** Counts how many reports are safe when the Problem Dampener is active. */
export function solve(input: string): number {
  let safeCount = 0;
  for (const line of input.trim().split("\n")) {
    const levels = line.trim().split(/\s+/).map(Number);
    if (isSafeWithDampener(levels)) safeCount++;
  }
  return safeCount;
}
