import assert from "node:assert/strict";
import { test } from "node:test";
import { bandOf, getIndore, median, parseIndore } from "./air.ts";

test("bandOf follows the NAQI limits", () => {
  assert.deepEqual([0, 50, 51, 100, 101, 200, 201, 301, 401, 508].map(bandOf), [0, 0, 1, 1, 2, 2, 3, 4, 5, 5]);
});

test("median handles odd and even counts", () => {
  assert.equal(median([120, 42, 70]), 70);
  assert.equal(median([42, 66, 70, 111]), 68);
});

test("parseIndore drops other towns, other scales, missing values and old readings", () => {
  const row = (extra) => ({
    slug: "india/indore/a",
    city: "A",
    aqi_standard: "NAQI",
    aqi_display: 70,
    freshness: "2026-12-16T02:00:00Z",
    ...extra,
  });
  const kept = parseIndore([
    row({ city: "Kept" }),
    row({ slug: "india/pithampur/b" }),
    row({ aqi_standard: "EPA AQI" }),
    row({ aqi_display: null }),
    row({ freshness: "2026-12-15T02:00:00Z" }),
    row({ freshness: "not a date" }),
  ]);
  assert.deepEqual(kept.map((reading) => reading.place), ["Kept"]);
  assert.deepEqual(parseIndore({ detail: "error" }), []);
});

test("getIndore falls back to the last known readings when the platform is down", async (t) => {
  t.mock.method(console, "error", () => {});
  for (const reply of [() => Promise.reject(new Error("offline")), async () => new Response("", { status: 502 })]) {
    t.mock.method(globalThis, "fetch", reply);
    assert.equal((await getIndore()).length, 5);
  }
});
