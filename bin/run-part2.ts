import { readFileSync } from "fs";
import { solve } from "../src/day02-part2";

const input = readFileSync(process.argv[2] ?? "input.txt", "utf8");
console.log("Part 2:", solve(input));
