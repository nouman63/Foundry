import test from "node:test";
import assert from "node:assert/strict";
import { validateListing } from "../validation.js";
const valid = {
  title: "Notebook",
  location: "Library",
  description: "Blue cover",
  type: "Lost",
};
test("accepts valid listing", () =>
  assert.equal(validateListing(valid), valid));
test("rejects blank required fields", () =>
  assert.throws(() => validateListing({ ...valid, title: "   " })));
test("rejects excessive description", () =>
  assert.throws(() =>
    validateListing({ ...valid, description: "x".repeat(601) }),
  ));
test("rejects unsupported type", () =>
  assert.throws(() => validateListing({ ...valid, type: "Other" })));
