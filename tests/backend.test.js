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

import { ownsListing } from "../validation.js";
test("recognizes federated username ownership", () =>
  assert.equal(
    ownsListing("Google_123", { username: "Google_123", userId: "abc" }),
    true,
  ));
test("does not grant unrelated users ownership", () =>
  assert.equal(
    ownsListing("Google_other", { username: "Google_123", userId: "abc" }),
    false,
  ));
test("recognizes legacy composite owner and admin", () => {
  assert.equal(
    ownsListing("abc::Google_123", { username: "Google_123", userId: "abc" }),
    true,
  );
  assert.equal(
    ownsListing("other", { username: "Google_123", userId: "abc" }, ["Admins"]),
    true,
  );
});
