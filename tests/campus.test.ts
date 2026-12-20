import test from "node:test";
import assert from "node:assert/strict";
import { coordinates, distanceKm, greeting } from "../lib/domain/campus";

test("Today greets the saved name in the local part of day", () => {
  assert.equal(greeting("Jo Lee", 8), "Good morning, Jo Lee");
  assert.equal(greeting("Jo Lee", 12), "Good afternoon, Jo Lee");
  assert.equal(greeting("Jo Lee", 17), "Good evening, Jo Lee");
});

test("pins require valid decimal coordinates", () => {
  assert.deepEqual(coordinates(" -10.25, 0 "), { latitude: -10.25, longitude: 0 });
  for (const value of ["", "Campus", "91,0", "0,-181", "1,2,3"]) {
    assert.equal(coordinates(value), null);
  }
});

test("distance handles identical pins and crossing the date line", () => {
  const a = { latitude: 0, longitude: 179.5 };
  const b = { latitude: 0, longitude: -179.5 };
  assert.equal(distanceKm(a, a), 0);
  assert.ok(Math.abs(distanceKm(a, b) - 111.195) < 0.001);
});
