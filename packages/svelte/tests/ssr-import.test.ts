import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";

/**
 * `[NQ9]` SSR import for the Svelte adapter. The root repository test imports
 * every entry that is plain JavaScript; the Svelte package ships raw `.svelte`
 * files, so a plain `node` import needs the server-compiling loader. The import
 * runs in a child process because this suite installs happy-dom, and the point is
 * that a Node process with **no DOM** can import the built entry.
 */

const packageRoot = fileURLToPath(new URL("..", import.meta.url));
const loader = pathToFileURL(
  join(packageRoot, "tests", "hydration-loader.ts"),
).href;
const entry = pathToFileURL(join(packageRoot, "dist", "index.js")).href;

test("[NQ9] the built Svelte entry imports with no DOM and creates no page-global state", () => {
  const script = `
    const before = Object.getOwnPropertySymbols(globalThis).length;
    const mod = await import(${JSON.stringify(entry)});
    const after = Object.getOwnPropertySymbols(globalThis).length;
    process.stdout.write(JSON.stringify({
      exports: Object.keys(mod).length,
      symbolsBefore: before,
      symbolsAfter: after,
      window: "window" in globalThis,
      document: "document" in globalThis,
    }));
  `;
  const output = JSON.parse(
    execFileSync(
      process.execPath,
      [
        "--strip-types",
        "--import",
        loader,
        "--input-type=module",
        "--eval",
        script,
      ],
      { cwd: packageRoot, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] },
    ),
  ) as {
    exports: number;
    symbolsBefore: number;
    symbolsAfter: number;
    window: boolean;
    document: boolean;
  };

  assert.ok(output.exports > 0, "the entry exports its public API");
  assert.equal(output.window, false, "no window in the importing process");
  assert.equal(output.document, false, "no document in the importing process");
  assert.equal(
    output.symbolsAfter,
    output.symbolsBefore,
    "importing must not create page-global state",
  );
});
