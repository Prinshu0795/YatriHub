import assert from "node:assert/strict";
import test from "node:test";
import { options, expenses, distance, sum } from "../src/journey.ts";
const delhi = { name: "Delhi", state: "Delhi", lat: 28.65, lon: 77.23 };
const jaipur = { name: "Jaipur", state: "Rajasthan", lat: 26.92, lon: 75.79 };
test("distance, return fares and vehicle sharing", () => {
  assert.ok(Math.abs(distance(delhi, jaipur) - 239) < 3);
  const fare = (n, r, mode) =>
    options(delhi, jaipur, n, r).find((o) => o.mode === mode).price[0];
  assert.ok(Math.abs(fare(3, true, "bus") - 6 * fare(1, false, "bus")) <= 3);
  assert.equal(fare(1, true, "taxi"), fare(4, true, "taxi"));
  assert.ok(fare(5, true, "taxi") > fare(4, true, "taxi"));
});
test("one day, shared rooms, styles and cost totals", () => {
  const rates = (n, d, style = "budget") => expenses(jaipur, style, n, d);
  assert.deepEqual(rates(2, 1).Stay, [0, 0]);
  assert.deepEqual(rates(1, 2).Stay, rates(2, 2).Stay);
  assert.equal(rates(3, 2).Stay[0], rates(2, 2).Stay[0] * 2);
  assert.ok(rates(2, 2, "premium").Meals[0] > rates(2, 2).Meals[0]);
  assert.deepEqual(
    sum([
      [200, 450],
      [250, 300],
    ]),
    [450, 750],
  );
});
test("no cross-sea road or rail suggestions", () => {
  const p = {
    name: "Port Blair",
    state: "Andaman and Nicobar",
    lat: 11.66,
    lon: 92.75,
  };
  assert.deepEqual(
    options(delhi, p, 1, false).map((o) => o.mode),
    ["flight"],
  );
  assert.deepEqual(
    options(p, { ...p, lat: 12 }, 1, false).map((o) => o.mode),
    ["ferry"],
  );
});
