# Part 2 — Problem Dampener

## Problem Summary

Same rules as Part 1, but a report is also **safe** if removing **exactly one level** from it would satisfy both safety rules.

> A report that is already safe (Part 1) counts as safe here too — the Dampener does not need to be used.

---

## Naive Approach — O(n · L²)

The obvious solution tries removing each index one at a time and re-checks:

```typescript
function isSafeWithDampenerNaive(levels: number[]): boolean {
  if (isSafe(levels)) return true;
  for (let skip = 0; skip < levels.length; skip++) {
    const candidate = [...levels.slice(0, skip), ...levels.slice(skip + 1)];
    if (isSafe(candidate)) return true; // O(L) check + O(L) allocation
  }
  return false;
}
```

- **L** candidates × **O(L)** check + **O(L)** array copy = **O(L²)** per report.
- For **n** reports: **O(n · L²)**.

---

## Optimised Approach — O(n · L)

### Core insight — at most 3 candidates

When a violation is found at index `badIdx`, only **3 specific removals** can possibly fix it:

| Candidate    | Rationale                                                                            |
| ------------ | ------------------------------------------------------------------------------------ |
| `badIdx`     | The element at the violation site caused the bad diff                                |
| `badIdx - 1` | Its predecessor was the other half of the bad diff                                   |
| `0`          | Removing the first element can change the inferred direction for the entire sequence |

No other removal could repair the specific pair `(badIdx-1, badIdx)` — elements further away don't affect this pair. So instead of trying **L** candidates, we try **at most 3**.

### Functions

#### `firstBadIndex(levels)`

Finds the index of the first element that causes a violation — same logic as `isSafe` but returns the offending index instead of `false`.

```
[1, 3, 2, 4, 5]
 ↑  ↑  ↑
 0  1  2 ← firstBadIndex returns 2 (direction flips here)

[8, 6, 4, 4, 1]
 ↑  ↑  ↑  ↑
 0  1  2  3 ← firstBadIndex returns 3 (zero diff)
```

#### `isSafeSkipping(levels, skip)`

Runs the Part 1 safety check while **virtually skipping** one index — no array copy, just a loop guard:

```typescript
for (let i = 0; i < levels.length; i++) {
  if (i === skip) continue; // skip this index in O(1)
  // ... same diff checks as isSafe
}
```

Zero heap allocations. The `prev` variable acts as a sliding window anchor that skips over the omitted element seamlessly.

#### `isSafeWithDampener(levels)`

Orchestrates the three functions:

```typescript
function isSafeWithDampener(levels: number[]): boolean {
  if (isSafe(levels)) return true; // O(L)

  const badIdx = firstBadIndex(levels); // O(L)

  const candidates = new Set(
    [0, badIdx - 1, badIdx].filter((i) => i >= 0) // O(1) — max 3 items
  );

  for (const skip of candidates) {
    if (isSafeSkipping(levels, skip)) return true; // O(L) × ≤3
  }

  return false;
}
```

Total per report: `O(L) + O(L) + 3 × O(L)` = **O(L)**.

---

## Candidate Proof — Why Only 3?

Suppose levels `[... a, b, c ...]` trigger a violation at index `i` (the position of `c`):

- `diff = c - b` is bad (zero, > 3, or wrong direction).
- The only pair affected is `(b, c)`.
- Removing any element at index `j < i - 1` doesn't change the `(b, c)` pair at all.
- Removing any element at index `j > i` doesn't change the `(b, c)` pair either.
- Only removing `b` (index `i-1`) or `c` (index `i`) can fix this specific pair.
- Index `0` is a special case: the first element determines the inferred direction for the rest of the sequence, so removing it can flip what "valid direction" means for every subsequent pair.

Therefore, **3 candidates are both necessary and sufficient**.

---

## Exported API

```typescript
// src/day02-part2.ts
// (isSafe is imported from day02-part1.ts)

export function firstBadIndex(levels: number[]): number;
// Returns the index of the first element causing a violation.
// Returns -1 if the sequence is already safe (should not be called in that case).

export function isSafeSkipping(levels: number[], skip: number): boolean;
// O(L) safety check that skips one index. No array allocation.

export function isSafeWithDampener(levels: number[]): boolean;
// Returns true if the report is safe with at most one level removed.

export function solve(input: string): number;
// Parses the full puzzle input and returns the count of safe-with-dampener reports.
```

---

## Complexity Analysis

Let **n** = number of reports, **L** = levels per report.

### Time — O(n · L)

| Step                 | Calls per report | Cost each | Total per report |
| -------------------- | ---------------- | --------- | ---------------- |
| `isSafe` (fast path) | 1                | O(L)      | O(L)             |
| `firstBadIndex`      | ≤ 1              | O(L)      | O(L)             |
| `isSafeSkipping`     | ≤ 3              | O(L)      | O(L)             |
| **Per report**       |                  |           | **O(L)**         |
| **All reports**      |                  |           | **O(n · L)**     |

The constant `3` from `isSafeSkipping` calls does not grow with input size — it is a **true constant**, making the overall complexity **O(n · L)**, identical to Part 1.

Compare to the naive O(n · L²) — for a report with 1,000 levels, the optimised approach does ~5,000 operations vs ~1,000,000 for naive.

### Space — O(L)

| Allocation               | Size     | Reason                           |
| ------------------------ | -------- | -------------------------------- |
| `levels` array           | O(L)     | One report parsed at a time      |
| `candidates` Set         | O(1)     | Always ≤ 3 elements              |
| `isSafeSkipping` scalars | O(1)     | `prev`, `ascending`, `i`, `diff` |
| **Total**                | **O(L)** | No array copies at any point     |

The naive approach allocates a new `O(L)` array per candidate (up to L copies), giving O(L²) space in the worst case. The optimised approach uses O(1) extra space beyond the input.

---

## Example Trace

Input:

```
7 6 4 2 1   → isSafe=true                              → SAFE  ✅
1 2 7 8 9   → isSafe=false, badIdx=2
              candidates={0,1,2}
              skip=0: [2,7,8,9]    diff 5     → false
              skip=1: [1,7,8,9]    diff 6     → false
              skip=2: [1,2,8,9]    diff 6     → false  → UNSAFE ❌
9 7 6 2 1   → isSafe=false, badIdx=3
              candidates={0,2,3}
              skip=0: [7,6,2,1]    diff 4     → false
              skip=2: [9,7,2,1]    diff 5     → false
              skip=3: [9,7,6,1]    diff 5     → false  → UNSAFE ❌
1 3 2 4 5   → isSafe=false, badIdx=2
              candidates={0,1,2}
              skip=0: [3,2,4,5]    flip 3→2  → false
              skip=1: [1,2,4,5]    all inc ✓  → true   → SAFE  ✅
8 6 4 4 1   → isSafe=false, badIdx=3
              candidates={0,2,3}
              skip=0: [6,4,4,1]    zero diff → false
              skip=2: [8,6,4,1]    all dec ✓  → true   → SAFE  ✅
1 3 6 7 9   → isSafe=true                              → SAFE  ✅
```

`solve(input)` → **4**
