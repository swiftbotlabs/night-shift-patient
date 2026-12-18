import assert from "node:assert/strict";
import { test } from "node:test";
import { amountDue, discountFor, isSettled, lineTotal, orderTotal } from "../src/ledger.js";
import { formatMoney } from "../src/format.js";

const order = { lines: [{ unitPrice: 12.5, quantity: 4 }, { unitPrice: 25, quantity: 2 }], paid: 0, status: "open" };

test("line totals round to cents", () => {
  assert.equal(lineTotal({ unitPrice: 0.1, quantity: 3 }), 0.3);
});

test("order total adds every line", () => {
  assert.equal(orderTotal(order), 100);
});

test("orders of exactly 100 get the 10% discount", () => {
  assert.equal(discountFor(100), 0.1);
  assert.equal(amountDue(order), 90);
});

test("small orders pay full price", () => {
  assert.equal(discountFor(99.99), 0);
});

test("money is formatted for the receipt", () => {
  assert.equal(formatMoney(9.5), "$9.50");
});

test("a closed tab paid in full is settled", () => {
  assert.equal(isSettled({ lines: order.lines, paid: 90, status: "closed" }), true);
});

test("a closed tab paid above the amount due is settled", () => {
  assert.equal(isSettled({ lines: order.lines, paid: 120, status: "closed" }), true);
});

test("a closed tab that is not fully paid is not settled", () => {
  assert.equal(isSettled({ lines: order.lines, paid: 89.99, status: "closed" }), false);
});

test("an open tab is never settled, even when paid in full", () => {
  assert.equal(isSettled({ lines: order.lines, paid: 90, status: "open" }), false);
});
