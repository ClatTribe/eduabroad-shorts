#!/usr/bin/env node
/**
 * Watches the National Medical Commission's "What's New" list for notices that could change what our
 * MBBS posts say (foreign medical graduates, FMGL, NExT, screening test, internship, NEET, licensing).
 *
 *   node tools/nmc-watch.mjs              check now; exit 1 if there is a new notice nobody has reviewed
 *   node tools/nmc-watch.mjs --list       also print the latest notices
 *
 * mbbs/nmc-watch.json holds what a human has already reviewed: `seenThrough` (newest notice number reviewed)
 * and `reviewed` (notice numbers checked one by one). Any relevant notice newer than that is "pending":
 * MBBS posts that state a rule are held until someone reads it, updates mbbs/nmc-facts.json if needed,
 * and adds it to mbbs/nmc-watch.json. The scheduled runs never push, so this file only changes in a
 * session with the owner.
 *
 * Exit codes: 0 nothing new, 1 pending notices (or NMC could not be read), 2 bad usage.
 */
import { readFileSync } from "node:fs";

const STATE = "mbbs/nmc-watch.json";
const URL = "https://www.nmc.org.in/whats-new";
const RELEVANT =
  /foreign medical|\bFMGs?\b|FMGL|licentiate|abroad|screening test|\bNExT\b|national exit test|internship|CRMI|\bNEET\b|eligibility certificate|study outside india|overseas/i;

const state = JSON.parse(readFileSync(STATE, "utf8"));
const decode = (s) =>
  s
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#0?39;|&rsquo;|&lsquo;/g, "'")
    .replace(/&quot;|&ldquo;|&rdquo;/g, '"')
    .replace(/&nbsp;/g, " ")
    .replace(/&#\d+;/g, "")
    .replace(/\s+/g, " ")
    .trim();

let html;
try {
  const res = await fetch(URL, { headers: { "User-Agent": "Mozilla/5.0 (EduAbroad content check)" } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  html = await res.text();
} catch (e) {
  console.log(`NMC WATCH: could not read ${URL} (${e.message}). Treat MBBS rule posts as on hold until it can be checked.`);
  process.exit(1);
}

const notices = [];
for (const row of html.match(/<tr[\s\S]*?<\/tr>/g) ?? []) {
  const id = Number((row.match(/whats-new\/download\/(\d+)/) ?? [])[1]);
  if (!id) continue;
  const text = decode(row).replace(/^\d+\s+/, "").replace(/\s*New\s*📄?\s*PDF.*$/, "").replace(/\s*📄?\s*PDF\s.*$/, "");
  notices.push({ id, title: text, url: `https://nmc.org.in/whats-new/download/${id}` });
}
if (!notices.length) {
  console.log("NMC WATCH: the What's New page loaded but no notices were found (page layout may have changed). Check it by hand.");
  process.exit(1);
}

const reviewed = new Set((state.reviewed ?? []).map((r) => r.id));
const pending = notices.filter((n) => n.id > state.seenThrough && !reviewed.has(n.id) && RELEVANT.test(n.title));
const newest = Math.max(...notices.map((n) => n.id));

if (process.argv.includes("--list")) notices.slice(0, 15).forEach((n) => console.log(`  ${n.id}  ${n.title.slice(0, 150)}`));

if (pending.length) {
  console.log(`NMC WATCH: ${pending.length} new NMC notice(s) about MBBS / foreign medical graduates need a human review before MBBS rule posts go out:`);
  pending.forEach((n) => console.log(`  - [${n.id}] ${n.title.slice(0, 220)}\n    ${n.url}`));
  process.exit(1);
}
console.log(`NMC WATCH OK: no new MBBS-related NMC notices since #${state.seenThrough} (newest on the page: #${newest}).`);
