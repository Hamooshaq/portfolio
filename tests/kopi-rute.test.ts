import assert from "node:assert/strict";
import { test } from "node:test";
import {
  checkout,
  initialStore,
  parseStore,
  salesCsv,
} from "../lib/demos/kopi-rute";
test("sale updates stock and receipt atomically, without mutating input", () => {
  const before = structuredClone(initialStore);
  const next = checkout(
    before,
    { aren: 2 },
    "cash",
    "receipt-1",
    "2026-12-01T00:00:00Z",
  );
  assert.equal(next.products[0].stock, 22);
  assert.equal(next.sales[0].total, 44000);
  assert.equal(before.products[0].stock, 24);
  assert.equal(before.sales.length, 0);
  assert.deepEqual(parseStore(JSON.stringify(next)), next);
});
test("invalid stock and quantities cannot create receipts", () => {
  for (const q of [-1, 0, 1.5, 25, NaN])
    assert.throws(() =>
      checkout(initialStore, { aren: q }, "cash", "r", "2026-12-01"),
    );
  assert.throws(() => checkout(initialStore, {}, "cash", "r", "2026-12-01"));
  assert.throws(() =>
    checkout(initialStore, { missing: 1 }, "cash", "r", "2026-12-01"),
  );
});
test("saved malformed data and duplicate receipt rejected", () => {
  assert.throws(() => parseStore('{"version":1}'));
  const s = checkout(initialStore, { aren: 1 }, "cash", "r", "2026-12-01");
  assert.throws(() => checkout(s, { aren: 1 }, "cash", "r", "2026-12-01"));
  s.sales[0].total = 1;
  assert.throws(() => parseStore(JSON.stringify(s)));
});
test("export contains only demo receipt values and escapes spreadsheet formulas", () => {
  const s = checkout(initialStore, { aren: 1 }, "cash", "=1+1", "2026-12-01");
  assert.match(salesCsv(s.sales), /"'=1\+1"/);
  assert.match(salesCsv(s.sales), /22000/);
});
