// Written by GEL (flisk-sh/gel ADR 0131). It reads the source: each route takes the new address and goes on taking the old one.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "bun:test";

const ADDRESSES: string[][] = [["../src/portal.ts","/auth/signout","/auth/logout"]];

test("a moved page answers at its new address and at its old one", () => {
  const missing = ADDRESSES.filter(([file, ...both]) => both.some((a) => !new RegExp(`["'\x60]${a}["'\x60?#]`).test(readFileSync(join(import.meta.dirname, file), "utf8"))));
  expect(missing).toEqual([]);
});
