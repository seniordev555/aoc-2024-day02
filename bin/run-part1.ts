import { readFileSync } from "fs";
import { solve } from "../src/day02-part1";

const input = readFileSync(process.argv[2] ?? "input.txt", "utf8");
console.log("Part 1:", solve(input));
