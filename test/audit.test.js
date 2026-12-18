import assert from "node:assert/strict";
import { test } from "node:test";
import { receiptFingerprint } from "../src/audit.js";

test("the same lines give the same fingerprint", () => {
  const order = { lines: [{ unitPrice: 5, quantity: 2 }] };
  assert.equal(receiptFingerprint(order), receiptFingerprint({ lines: [{ unitPrice: 5, quantity: 2 }] }));
  assert.equal(receiptFingerprint(order).length, 12);
});

test("a fingerprint is rethrown when the order cannot be serialised", () => {
  // A BigInt cannot be serialised by JSON.stringify, so the catch path runs.
  const order = { lines: [{ unitPrice: 5n, quantity: 2 }] };
  assert.throws(() => receiptFingerprint(order), TypeError);
});
