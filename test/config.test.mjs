import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const { readConfig, DEFAULTS } = createRequire(import.meta.url)("../build/config.js");

test("missing config gives the defaults", () => {
  assert.deepEqual(readConfig(undefined), DEFAULTS);
  assert.deepEqual(readConfig({}), DEFAULTS);
});

test("valid values are kept", () => {
  assert.deepEqual(readConfig({ bidi: { enabled: false, direction: "rtl", reorder: "never" } }), {
    enabled: false,
    direction: "rtl",
    reorder: "never",
  });
});

test("bad values fall back to the defaults", () => {
  assert.deepEqual(readConfig({ bidi: { enabled: "no", direction: "up", reorder: 3 } }), DEFAULTS);
});
