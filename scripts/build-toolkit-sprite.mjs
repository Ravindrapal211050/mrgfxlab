// Builds public/toolkit.svg: one cacheable SVG sprite of every toolkit brand icon
// (Simple Icons, CC0), so the icons never bloat the page HTML.
// Run after editing TOOLKIT in app/lib/siteContent.ts:  node scripts/build-toolkit-sprite.mjs
import { readFileSync, writeFileSync } from "node:fs";
import * as icons from "simple-icons";

const src = readFileSync(new URL("../app/lib/siteContent.ts", import.meta.url), "utf8");
const block = src.slice(src.indexOf("export const TOOLKIT"), src.indexOf("/* ── FAQ"));
const ids = [...new Set([...block.matchAll(/icon: "([a-z0-9]+)"/g)].map((m) => m[1]))];
const symbols = ids.map((id) => {
  const key = "si" + id[0].toUpperCase() + id.slice(1);
  const icon = icons[key];
  if (!icon) throw new Error(`No simple-icons entry for "${id}"`);
  return `<symbol id="${id}" viewBox="0 0 24 24"><path fill="currentColor" d="${icon.path}"/></symbol>`;
});
writeFileSync(
  new URL("../public/toolkit.svg", import.meta.url),
  `<svg xmlns="http://www.w3.org/2000/svg">${symbols.join("")}</svg>\n`,
);
console.log(`toolkit.svg: ${symbols.length} icons`);
