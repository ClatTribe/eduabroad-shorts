#!/usr/bin/env node
/**
 * Renders the cover image for a Short / Reel: out/<name>-cover.jpg (1080 x 1920).
 * The uploaders attach it automatically when it exists (Instagram cover_url, YouTube thumbnail).
 *
 *   node tools/render-cover.mjs 2026-11-30                          (Mon/Wed/Fri Short from episodes/<date>.json)
 *   node tools/render-cover.mjs sketches/sat-gym-fee-voice.json      (SAT Short)
 */
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { mkdirSync, readFileSync } from "node:fs";
import path from "node:path";

const arg = process.argv[2];
if (!arg) {
  console.error("usage: node tools/render-cover.mjs YYYY-MM-DD | sketches/<file>.json");
  process.exit(2);
}
const J = (f) => JSON.parse(readFileSync(f, "utf8"));
let props;
let name;

if (arg.endsWith(".json")) {
  // SAT Short: "Can you solve this?" with the question (and options) from the Instagram caption
  const s = J(arg);
  name = s.id;
  const paras = s.instagram.caption.split("\n\n");
  const question = (paras[1] ?? "").split("\n");
  props = {
    series: `${s.chips.tag} · ${s.chips.sub}`,
    line1: "Can you solve",
    line2: "this in 30 sec?",
    card: question.filter(Boolean),
  };
} else {
  const e = J(`episodes/${arg}.json`);
  name = arg;
  const SERIES = { "seedhi-baat": "Straight Talk", "myth-fact": "Myth vs Fact", portal: e.reveal?.featurePill ?? "EduAbroad Portal" };
  props = {
    series: e.tips?.seriesLabel ?? e.myths?.seriesLabel ?? SERIES[e.series] ?? "EduAbroad",
    line1: e.hook.line1.join(" "),
    line2: e.hook.line2.join(" "),
    sub: e.hook.subline,
  };
}

const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const browserExecutable = process.env.REMOTION_BROWSER_EXECUTABLE || null;
const composition = await selectComposition({ serveUrl, id: "Cover", inputProps: props, browserExecutable });
mkdirSync("out", { recursive: true });
const output = `out/${name}-cover.jpg`;
await renderStill({ serveUrl, composition, inputProps: props, output, imageFormat: "jpeg", jpegQuality: 90, browserExecutable });
console.log(`COVER ${output}`);
