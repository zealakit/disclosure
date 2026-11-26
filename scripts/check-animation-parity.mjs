#!/usr/bin/env node
// Checks that the animation contract lives in the private core only: no adapter
// keeps its own packages/*/src/animation.ts copy. The timing types come from
// @zealakit/ui-engine/presence (E37).
import { existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const adapters = ["react", "vue", "svelte", "vanilla"];

let failed = false;
const fail = (message) => {
  failed = true;
  console.error(`✗ ${message}`);
};

// The animation contract lives in the private core only. An adapter keeping
// its own copy is the regression this guards against.
const corePath = join(root, "packages", "core", "src", "animation.ts");
if (!existsSync(corePath)) {
  fail(
    "packages/core/src/animation.ts is missing: the shared animation contract lives there",
  );
}
for (const name of adapters) {
  const copy = join(root, "packages", name, "src", "animation.ts");
  if (existsSync(copy)) {
    fail(
      `packages/${name}/src/animation.ts exists again; import it from @zealakit/disclosure-core`,
    );
  }
}
if (!failed) {
  console.log("✓ the animation contract lives in packages/core only");
}

process.exit(failed ? 1 : 0);
