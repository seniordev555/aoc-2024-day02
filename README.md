# Advent of Code 2024 — Day 2: Red-Nosed Reports

> **Source:** [adventofcode.com/2024/day/2](https://adventofcode.com/2024/day/2)

A TypeScript solution for both parts of Day 2, with optimised algorithms, full unit test coverage, and structured documentation.

---

## Table of Contents

- [The Problem](#the-problem)
  - [Part 1](#part-1--safety-check)
  - [Part 2](#part-2--problem-dampener)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Running the Solutions](#running-the-solutions)
- [Running Tests](#running-tests)
- [Linting & Formatting](#linting--formatting)
- [Documentation](#documentation)

---

## The Problem

### Part 1 — Safety Check

The unusual data consists of many **reports**, one per line. Each report is a list of numbers called **levels** separated by spaces.

```
7 6 4 2 1
1 2 7 8 9
9 7 6 2 1
1 3 2 4 5
8 6 4 4 1
1 3 6 7 9
```

A report is **safe** if **both** of the following are true:

- The levels are either **all increasing** or **all decreasing**.
- Any two adjacent levels differ by **at least 1** and **at most 3**.

**Example analysis:**

| Report      | Result    | Reason                                          |
| ----------- | --------- | ----------------------------------------------- |
| `7 6 4 2 1` | ✅ Safe   | All decreasing by 1 or 2                        |
| `1 2 7 8 9` | ❌ Unsafe | `2 → 7` is an increase of 5                     |
| `9 7 6 2 1` | ❌ Unsafe | `6 → 2` is a decrease of 4                      |
| `1 3 2 4 5` | ❌ Unsafe | `1 → 3` is increasing but `3 → 2` is decreasing |
| `8 6 4 4 1` | ❌ Unsafe | `4 → 4` is neither an increase nor a decrease   |
| `1 3 6 7 9` | ✅ Safe   | All increasing by 1, 2, or 3                    |

**Answer for this example: `2` safe reports.**

> **Puzzle question:** How many reports are safe?

---

### Part 2 — Problem Dampener

The engineers introduce the **Problem Dampener** — a reactor-mounted module that can tolerate a single bad level in an otherwise safe report.

The same safety rules apply, but now a report also counts as **safe** if removing **exactly one level** from it would make it satisfy both rules.

**Updated example analysis:**

| Report      | Result    | Reason                                             |
| ----------- | --------- | -------------------------------------------------- |
| `7 6 4 2 1` | ✅ Safe   | Safe without removing any level                    |
| `1 2 7 8 9` | ❌ Unsafe | Unsafe regardless of which level is removed        |
| `9 7 6 2 1` | ❌ Unsafe | Unsafe regardless of which level is removed        |
| `1 3 2 4 5` | ✅ Safe   | Safe by removing the second level (`3`): `1 2 4 5` |
| `8 6 4 4 1` | ✅ Safe   | Safe by removing one of the `4`s: `8 6 4 1`        |
| `1 3 6 7 9` | ✅ Safe   | Safe without removing any level                    |

**Answer for this example: `4` safe reports.**

> **Puzzle question:** How many reports are safe with the Problem Dampener active?

---

## Project Structure

```
aoc-day02/
├── README.md                    ← You are here
├── input.txt                    ← Puzzle input (replace with your real input)
├── package.json
├── tsconfig.json
│
├── src/                         ← Core logic (100% test coverage enforced)
│   ├── day02-part1.ts           ← isSafe, solve
│   └── day02-part2.ts           ← firstBadIndex, isSafeSkipping,
│                                   isSafeWithDampener, solve
│
├── bin/                         ← Thin CLI entry points (excluded from coverage)
│   ├── run-part1.ts
│   └── run-part2.ts
│
├── tests/                       ← Unit tests — 45 tests, 100% coverage
│   ├── day02-part1.test.ts
│   └── day02-part2.test.ts
│
└── docs/                        ← Solution deep-dives
    ├── part1-solution.md
    └── part2-solution.md
```

---

## Getting Started

**Prerequisites:** Node.js ≥ 18

```bash
npm install
```

Replace `input.txt` with your actual AoC Day 2 puzzle input before running.

---

## Running the Solutions

```bash
npm run part1   # → Part 1: <answer>
npm run part2   # → Part 2: <answer>
```

You can also pass a custom input file:

```bash
npx ts-node bin/run-part1.ts path/to/my-input.txt
npx ts-node bin/run-part2.ts path/to/my-input.txt
```

---

## Running Tests

```bash
npm test                # run all 45 tests
npm run test:coverage   # run with full coverage report
```

Coverage is enforced at **100%** across statements, branches, functions, and lines for all files in `src/`.

### Test Results

```
 PASS  tests/day02-part1.test.ts
 PASS  tests/day02-part2.test.ts
----------------|---------|----------|---------|---------|-------------------
File            | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
----------------|---------|----------|---------|---------|-------------------
All files       |     100 |      100 |     100 |     100 |
 day02-part1.ts |     100 |      100 |     100 |     100 |
 day02-part2.ts |     100 |      100 |     100 |     100 |
----------------|---------|----------|---------|---------|-------------------

Test Suites: 2 passed, 2 total
Tests:       45 passed, 45 total
Snapshots:   0 total
Time:        3.413 s
Ran all test suites.
```

---

## Linting & Formatting

```bash
npm run lint          # check for lint errors
npm run lint:fix      # auto-fix lint errors
npm run format        # format all files with Prettier
npm run format:check  # check formatting without writing
```

---

## Documentation

| File                                               | Contents                                                                                     |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| [`docs/part1-solution.md`](docs/part1-solution.md) | Algorithm walkthrough, complexity analysis, and annotated examples for Part 1                |
| [`docs/part2-solution.md`](docs/part2-solution.md) | Naive vs optimised approach, candidate-index proof, and full complexity breakdown for Part 2 |
