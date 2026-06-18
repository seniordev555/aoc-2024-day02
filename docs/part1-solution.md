# Part 1 — Safety Check

## Problem Summary

Given a list of reports (one per line), count how many are **safe**.

A report is safe if and only if:

1. All levels are **strictly increasing** or **strictly decreasing** (no flat steps).
2. Any two adjacent levels differ by **at least 1** and **at most 3**.

---

## Algorithm

The solution is a single left-to-right pass over each report's levels.

### Key insight

Rather than checking all possible monotonicity conditions up front, we **infer the expected direction from the first pair** and then verify every subsequent pair against it. This avoids any backtracking.

### Step-by-step

```
levels = [7, 6, 4, 2, 1]
```

**Step 1 — Inspect the first diff:**

```
firstDiff = levels[1] - levels[0] = 6 - 7 = -1
```

- Is it `0`? → Flat, **unsafe**. Return false.
- Is `|firstDiff| > 3`? → Too large, **unsafe**. Return false.
- Otherwise, infer direction: `ascending = (firstDiff > 0)` → `false` (descending).

**Step 2 — Iterate from index 2 onwards:**

```
i=2: diff = 4 - 6 = -2  |diff|=2 ✓  direction=descending ✓
i=3: diff = 2 - 4 = -2  |diff|=2 ✓  direction=descending ✓
i=4: diff = 1 - 2 = -1  |diff|=1 ✓  direction=descending ✓
```

No violation found → **Safe**.

### Failure examples

```
[1, 2, 7, 8, 9]  →  firstDiff=1 (ascending)
                     i=2: diff=5  |diff|>3 → UNSAFE

[1, 3, 2, 4, 5]  →  firstDiff=2 (ascending)
                     i=2: diff=-1  direction flips → UNSAFE

[8, 6, 4, 4, 1]  →  firstDiff=-2 (descending)
                     i=3: diff=0  flat → UNSAFE
```

---

## Exported API

```typescript
// src/day02-part1.ts

export function isSafe(levels: number[]): boolean;
// Returns true if the report satisfies both safety rules.
// Pure function — no side effects, no allocations beyond the input array.

export function solve(input: string): number;
// Parses the full puzzle input string and returns the count of safe reports.
```

---

## Complexity Analysis

Let **n** = number of reports, **L** = levels per report.

### Time — O(n · L)

| Step                | Cost         | Reason                                     |
| ------------------- | ------------ | ------------------------------------------ |
| Parse each line     | O(L)         | Split + map per report                     |
| `isSafe` per report | O(L)         | Single pass, early exit on first violation |
| **Total**           | **O(n · L)** |                                            |

This is **optimal** — every level must be read at least once to verify safety.

### Space — O(L)

| Allocation       | Size     | Reason                                |
| ---------------- | -------- | ------------------------------------- |
| `levels` array   | O(L)     | One report parsed at a time           |
| Scalar variables | O(1)     | `firstDiff`, `ascending`, `diff`, `i` |
| **Total**        | **O(L)** | No auxiliary data structures          |

The entire input string is **not** held in a single parsed structure — reports are processed line-by-line and the array is discarded after each check.

---

## Example Trace

Input:

```
7 6 4 2 1   → isSafe → true   ✅
1 2 7 8 9   → isSafe → false  ❌  (diff 5 at index 2)
9 7 6 2 1   → isSafe → false  ❌  (diff 4 at index 3)
1 3 2 4 5   → isSafe → false  ❌  (direction flip at index 2)
8 6 4 4 1   → isSafe → false  ❌  (zero diff at index 3)
1 3 6 7 9   → isSafe → true   ✅
```

`solve(input)` → **2**
