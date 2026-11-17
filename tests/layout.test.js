import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { URL } from "node:url";

const layout = JSON.parse(
  readFileSync(
    new URL("../layouts/starter-layout.json", import.meta.url),
    "utf8",
  ),
);
const walk = (node) => [node, ...(node.children ?? []).flatMap(walk)];

test("the complete layout has unique IDs and the built-in panel integration points", () => {
  const nodes = walk(layout);
  const ids = nodes.map(({ id }) => id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of [
    "sidebar",
    "main",
    "panel",
    "panel-body",
    "files",
    "changes",
  ])
    assert.ok(ids.includes(id));
  assert.equal(nodes.find(({ id }) => id === "main").content.tab, "active");
  assert.equal(nodes.find(({ id }) => id === "panel-body").active, "files");
  assert.equal(nodes.find(({ id }) => id === "panel").hidden, true);
});
