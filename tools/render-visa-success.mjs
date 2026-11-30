#!/usr/bin/env node
/**
 * Renders a "Visa success" congratulations post: out/posts/<slug>/slide-1.png (1080 x 1350).
 * Only the student's name, country and course (and university, if they agree) go on it: never the visa itself.
 *
 *   node tools/render-visa-success.mjs --name "Shashank Shakya" --country Kazakhstan --course MBBS \
 *        [--university "..."] [--flag "#00AFCA,#F2B705"] [--design boarding|stamps|doctor|nextstop] --slug visa-shashank
 */
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { mkdirSync } from "node:fs";
import path from "node:path";

const arg = (n) => {
  const i = process.argv.indexOf(n);
  return i > 0 ? process.argv[i + 1] : undefined;
};
const props = {
  name: arg("--name"),
  country: arg("--country"),
  course: arg("--course"),
  ...(arg("--university") ? { university: arg("--university") } : {}),
  flag: (arg("--flag") ?? "#A51C30,#FCA5A5").split(","),
};
const slug = arg("--slug");
const DESIGNS = { boarding: "VisaSuccess", stamps: "VisaStamps", doctor: "VisaDoctor", nextstop: "VisaNextStop" };
const design = arg("--design") ?? "boarding";
const id = DESIGNS[design];
if (!id) { console.error(`--design must be one of ${Object.keys(DESIGNS).join(", ")}`); process.exit(2); }
if (!props.name || !props.country || !props.course || !slug) {
  console.error('usage: node tools/render-visa-success.mjs --name "..." --country ... --course ... --slug visa-<name> [--university "..."] [--flag "#hex,#hex"]');
  process.exit(2);
}
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const browserExecutable = process.env.REMOTION_BROWSER_EXECUTABLE || null;
const composition = await selectComposition({ serveUrl, id, inputProps: props, browserExecutable });
mkdirSync(`out/posts/${slug}`, { recursive: true });
const output = `out/posts/${slug}/${design}.png`;
await renderStill({ serveUrl, composition, inputProps: props, output, imageFormat: "png", browserExecutable });
console.log(`RENDERED ${output}`);
