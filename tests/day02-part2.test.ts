import {
  firstBadIndex,
  isSafeSkipping,
  isSafeWithDampener,
  solve,
} from "../src/day02-part2";

// ── firstBadIndex ─────────────────────────────────────────────────────────────

describe("firstBadIndex", () => {
  it("returns 1 when first pair diff is zero", () => {
    expect(firstBadIndex([4, 4, 3, 2])).toBe(1);
  });

  it("returns 1 when first pair diff exceeds 3", () => {
    expect(firstBadIndex([1, 6, 7, 8])).toBe(1);
  });

  it("returns the index where direction flips", () => {
    // 1→3 ascending, then 3→2 flips direction — bad index is 2
    expect(firstBadIndex([1, 3, 2, 4, 5])).toBe(2);
  });

  it("returns the index where diff exceeds 3 mid-sequence", () => {
    // 1→2 ok, 2→7 bad — index 2
    expect(firstBadIndex([1, 2, 7, 8, 9])).toBe(2);
  });

  it("returns the index where diff is zero mid-sequence", () => {
    // 8→6→4 ok, 4→4 zero — index 3
    expect(firstBadIndex([8, 6, 4, 4, 1])).toBe(3);
  });

  it("returns -1 for a fully safe sequence", () => {
    expect(firstBadIndex([1, 2, 3, 4, 5])).toBe(-1);
  });
});

// ── isSafeSkipping ────────────────────────────────────────────────────────────

describe("isSafeSkipping", () => {
  it("returns true when skipping the bad element makes sequence safe", () => {
    // [1, 3, 2, 4, 5] — skip index 2 (value 2) → [1, 3, 4, 5]
    expect(isSafeSkipping([1, 3, 2, 4, 5], 2)).toBe(true);
  });

  it("returns true when skipping index 0 fixes the direction", () => {
    // [3, 1, 2, 3, 4] — skip 0 → [1, 2, 3, 4]
    expect(isSafeSkipping([3, 1, 2, 3, 4], 0)).toBe(true);
  });

  it("returns true when skipping the last element resolves the violation", () => {
    // [1, 2, 3, 4, 9] — skip 4 → [1, 2, 3, 4]
    expect(isSafeSkipping([1, 2, 3, 4, 9], 4)).toBe(true);
  });

  it("returns false when skipping does not fix the sequence", () => {
    // [1, 2, 7, 8, 9] — skip 0 → [2, 7, 8, 9] still has 2→7 (+5)
    expect(isSafeSkipping([1, 2, 7, 8, 9], 0)).toBe(false);
  });

  it("returns false when sequence still has zero diff after skip", () => {
    // [1, 2, 4, 4, 5] — skip 0 → [2, 4, 4, 5] — 4→4 still zero
    expect(isSafeSkipping([1, 2, 4, 4, 5], 0)).toBe(false);
  });

  it("returns false when sequence still has direction flip after skip", () => {
    // [1, 5, 3, 2, 1] — skip 0 → [5, 3, 2, 1] fine; but skip 4 → [1, 5, 3, 2]
    expect(isSafeSkipping([1, 5, 3, 2, 1], 4)).toBe(false);
  });

  it("handles skipping the second-to-last element", () => {
    // [1, 2, 3, 9, 4] — skip 3 (value 9) → [1, 2, 3, 4]
    expect(isSafeSkipping([1, 2, 3, 9, 4], 3)).toBe(true);
  });
});

// ── isSafeWithDampener ────────────────────────────────────────────────────────

describe("isSafeWithDampener", () => {
  describe("AoC example cases", () => {
    it("7 6 4 2 1 — safe without dampener", () => {
      expect(isSafeWithDampener([7, 6, 4, 2, 1])).toBe(true);
    });

    it("1 2 7 8 9 — unsafe even with dampener", () => {
      expect(isSafeWithDampener([1, 2, 7, 8, 9])).toBe(false);
    });

    it("9 7 6 2 1 — unsafe even with dampener", () => {
      expect(isSafeWithDampener([9, 7, 6, 2, 1])).toBe(false);
    });

    it("1 3 2 4 5 — safe by removing index 1 (value 3)", () => {
      expect(isSafeWithDampener([1, 3, 2, 4, 5])).toBe(true);
    });

    it("8 6 4 4 1 — safe by removing one of the duplicate 4s", () => {
      expect(isSafeWithDampener([8, 6, 4, 4, 1])).toBe(true);
    });

    it("1 3 6 7 9 — safe without dampener", () => {
      expect(isSafeWithDampener([1, 3, 6, 7, 9])).toBe(true);
    });
  });

  describe("dampener fixes first-element direction mismatch", () => {
    it("safe by removing index 0 to fix direction", () => {
      // [3, 1, 2, 3, 4] — remove 3 → [1, 2, 3, 4]
      expect(isSafeWithDampener([3, 1, 2, 3, 4])).toBe(true);
    });
  });

  describe("dampener cannot fix sequence with two+ violations", () => {
    it("returns false when two separate violations exist", () => {
      expect(isSafeWithDampener([1, 9, 2, 9, 3])).toBe(false);
    });
  });
});

// ── solve ─────────────────────────────────────────────────────────────────────

describe("solve (Part 2)", () => {
  it("returns 4 for the AoC example input", () => {
    const input = `7 6 4 2 1
1 2 7 8 9
9 7 6 2 1
1 3 2 4 5
8 6 4 4 1
1 3 6 7 9`;
    expect(solve(input)).toBe(4);
  });

  it("handles trailing newline in input", () => {
    const input = "1 2 3\n4 5 6\n";
    expect(solve(input)).toBe(2);
  });

  it("returns 0 when no report can be made safe", () => {
    const input = "1 9 2 9\n3 9 1 9";
    expect(solve(input)).toBe(0);
  });

  it("counts reports already safe without dampener", () => {
    const input = "1 2 3\n9 8 7";
    expect(solve(input)).toBe(2);
  });
});
