import test from "node:test";
import assert from "node:assert";
import { add, subtract } from "./calc.js";
test("add", () => assert.equal(add(2, 2), 4));
test("subtract", () => assert.equal(subtract(5, 3), 2));
