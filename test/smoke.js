import { strict } from "assert";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

import { validate, schema } from "../index.js";

strict.equal(typeof validate, "function");
strict.equal(typeof schema.json, "object");
strict.equal(typeof schema.idl, "string");

strict.equal(
  import.meta.resolve("@octokit/graphql-schema"),
  new URL("../index.js", import.meta.url).href,
);

const require = createRequire(import.meta.url);
for (const [subpath, file] of [
  ["graphql", "schema.graphql"],
  ["json", "schema.json"],
]) {
  const expected = new URL(`../${file}`, import.meta.url);
  const specifier = `@octokit/graphql-schema/${subpath}`;
  strict.equal(import.meta.resolve(specifier), expected.href);
  strict.equal(require.resolve(specifier), fileURLToPath(expected));
  strict.ok(existsSync(expected));
}
