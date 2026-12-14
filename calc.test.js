import test from "node:test";
import assert from "node:assert";
import { add, multiply } from "./calc.js";
test("add", () => assert.equal(add(2, 2), 4));
test("multiply", () => assert.equal(multiply(3, 4), 12));
