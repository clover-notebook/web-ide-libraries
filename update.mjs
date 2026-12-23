// Writes the checksum of every library file into libraries.json. Run it with
// `node update.mjs` after changing a file. `node update.mjs --check` only
// tells whether the list is up to date.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const list = new URL("libraries.json", import.meta.url);
const before = readFileSync(list, "utf8");
const libraries = JSON.parse(before);
for (const { name } of readdirSync(new URL(".", import.meta.url), {
  withFileTypes: true,
}).filter(
  (entry) =>
    entry.isDirectory() &&
    !entry.name.startsWith(".") &&
    // Documentation, not a library
    entry.name !== "docs",
)) {
  const library = libraries[name];
  if (!library) throw Error(`Describe ${name} in libraries.json first.`);
  const folder = new URL(name + "/", import.meta.url);
  library.files = Object.fromEntries(
    readdirSync(folder)
      .sort()
      .map((file) => [
        file,
        createHash("sha256")
          .update(readFileSync(new URL(file, folder)))
          .digest("hex"),
      ]),
  );
}
const after = JSON.stringify(libraries, null, 2) + "\n";
if (process.argv.includes("--check")) {
  if (after !== before) throw Error("Run node update.mjs and commit the result.");
} else writeFileSync(list, after);
console.log(
  `libraries.json: ${createHash("sha256").update(after).digest("hex")}`,
);
