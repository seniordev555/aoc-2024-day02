import { isSafe, solve } from "../src/day02-part1";

// ── isSafe ───────────────────────────────────────────────────────────────────

describe("isSafe", () => {
  describe("edge cases", () => {
    it("returns true for empty array", () => {
      expect(isSafe([])).toBe(true);
    });

    it("returns true for single element", () => {
      expect(isSafe([5])).toBe(true);
    });
  });

  describe("strictly decreasing — safe", () => {
    it("decreases by 1 each step", () => {
      expect(isSafe([7, 6, 5, 4, 3])).toBe(true);
    });

    it("decreases by up to 3 each step", () => {
      expect(isSafe([7, 6, 4, 2, 1])).toBe(true); // AoC example
    });

    it("two elements decreasing", () => {
      expect(isSafe([5, 2])).toBe(true);
    });
  });

  describe("strictly increasing — safe", () => {
    it("increases by 1 each step", () => {
      expect(isSafe([1, 2, 3, 4, 5])).toBe(true);
    });

    it("increases by up to 3 each step", () => {
      expect(isSafe([1, 3, 6, 7, 9])).toBe(true); // AoC example
    });

    it("two elements increasing", () => {
      expect(isSafe([1, 4])).toBe(true);
    });
  });

  describe("unsafe — first diff violations", () => {
    it("returns false when first pair has zero diff", () => {
      expect(isSafe([4, 4, 3, 2])).toBe(false);
    });

    it("returns false when first pair diff exceeds 3 (increasing)", () => {
      expect(isSafe([1, 5, 6, 7])).toBe(false);
    });

    it("returns false when first pair diff exceeds 3 (decreasing)", () => {
      expect(isSafe([9, 4, 3, 2])).toBe(false);
    });
  });

  describe("unsafe — mid-sequence violations", () => {
    it("returns false for zero diff mid-sequence", () => {
      expect(isSafe([8, 6, 4, 4, 1])).toBe(false); // AoC example
    });

    it("returns false for diff > 3 mid-sequence (increasing)", () => {
      expect(isSafe([1, 2, 7, 8, 9])).toBe(false); // AoC example
    });

    it("returns false for diff > 3 mid-sequence (decreasing)", () => {
      expect(isSafe([9, 7, 6, 2, 1])).toBe(false); // AoC example
    });

    it("returns false when direction flips", () => {
      expect(isSafe([1, 3, 2, 4, 5])).toBe(false); // AoC example
    });

    it("returns false when decreasing then increases", () => {
      expect(isSafe([5, 4, 3, 4, 2])).toBe(false);
    });
  });
});

// ── solve ────────────────────────────────────────────────────────────────────

describe("solve (Part 1)", () => {
  it("returns 2 for the AoC example input", () => {
    const input = `7 6 4 2 1
1 2 7 8 9
9 7 6 2 1
1 3 2 4 5
8 6 4 4 1
1 3 6 7 9`;
    expect(solve(input)).toBe(2);
  });

  it("handles trailing newline in input", () => {
    const input = "1 2 3\n4 5 6\n";
    expect(solve(input)).toBe(2);
  });

  it("returns 0 when all reports are unsafe", () => {
    const input = "1 2 7\n9 5 1";
    expect(solve(input)).toBe(0);
  });

  it("returns correct count for all safe reports", () => {
    const input = "1 2 3\n9 7 5";
    expect(solve(input)).toBe(2);
  });
});
