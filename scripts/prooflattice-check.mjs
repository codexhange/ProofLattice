import { prooflatticeGuard } from "../src/prooflattice.mjs";
import assert from "node:assert/strict";

assert.equal(prooflatticeGuard({ id: "a", value: 5, limit: 10 }).ok, true);
assert.equal(prooflatticeGuard({ id: "a", value: 11, limit: 10 }).ok, false);
console.log("ProofLattice guard OK");
