import assert from "node:assert/strict";
import { test } from "node:test";
import { dealLabel, happyHourPrice } from "../src/happyhour.js";

test("happy hour halves the price from 17:00 to 19:00", () => {
  assert.equal(happyHourPrice(10, 17), 5);
  assert.equal(happyHourPrice(10, 18), 5);
});

test("the late-night deal is 80% of the price from 23:00", () => {
  assert.equal(happyHourPrice(10, 23), 8);
});

test("outside the deals the price stays the same", () => {
  assert.equal(happyHourPrice(10, 12), 10);
  assert.equal(happyHourPrice(10, 19), 10);
  assert.equal(happyHourPrice(10, 22), 10);
});

test("the menu board labels the happy hour window", () => {
  assert.equal(dealLabel(17), "Happy hour");
  assert.equal(dealLabel(18), "Happy hour");
});

test("the menu board labels the late-night deal", () => {
  assert.equal(dealLabel(23), "Late deal");
});

test("the menu board shows no label outside the deals", () => {
  assert.equal(dealLabel(12), "");
  assert.equal(dealLabel(19), "");
  assert.equal(dealLabel(22), "");
});
