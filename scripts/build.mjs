// Run with node scripts/build.mjs to assemble the site into index.html.
import { readFileSync, writeFileSync } from "node:fs";

const sourceDirectory = new URL("../src/", import.meta.url);
const includeMarker = /^([ \t]*)<!-- include: ([\w/-]+\.html) -->$/gm;

function readSource(filename) {
  // Normalize line endings so include markers match on macOS, Windows, and Linux.
  return readFileSync(new URL(filename, sourceDirectory), "utf8").replace(/\r\n?/g, "\n");
}

// Replace each include marker with its HTML partial and preserve the layout's indentation.
const page = readSource("layout.html").replace(includeMarker, (_, indentation, filename) => {
  const partial = readSource(filename).replace(/\n+$/, "");

  return partial
    .split("\n")
    .map((line) => (line.trim() ? indentation + line : line))
    .join("\n");
});

writeFileSync(new URL("../index.html", import.meta.url), page, "utf8");
