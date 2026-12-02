#!/usr/bin/env node
/**
 * Weekly check-up: looks ahead (default 14 days) for anything that will not post, and tests the logins.
 *
 *   node tools/content-check.mjs [--days 14] [--from 2026-11-30]
 *
 * Checks, for every day in the window:
 *   - the daily post (posts/<date>.json) exists and passes check-post
 *   - the Story: Tue/Fri need stories/<date>.json, Mon/Thu need the day's post, Sat needs a SAT Short
 *   - Mon/Wed/Fri Short (episodes/<date>.json) exists, passes check-episode, and is not on hold (VERIFY)
 *   - Saturday SAT Short is planned in calendar/sat.json and its narration exists
 * Then checks the Instagram and YouTube logins (and that YouTube is the right channel).
 * Prints a short report; exits 1 if anything needs attention.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

const arg = (n, d) => {
  const i = process.argv.indexOf(n);
  return i > 0 ? process.argv[i + 1] : d;
};
const DAYS = Number(arg("--days", 14));
const FROM = arg("--from", new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10));
const J = (f) => JSON.parse(readFileSync(f, "utf8"));
const passes = (tool, file) => {
  try {
    execFileSync("node", [tool, file], { stdio: "pipe" });
    return "";
  } catch (e) {
    return String(e.stdout || e.message)
      .split("\n")
      .filter((l) => /^\s+-/.test(l))
      .map((l) => l.trim().replace(/^- /, ""))
      .join("; ");
  }
};
const sat = Object.fromEntries(J("calendar/sat.json").items.map((i) => [i.date, i]));
const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const problems = [];
const notes = [];

for (let k = 0; k < DAYS; k++) {
  const d = new Date(new Date(`${FROM}T12:00:00Z`).getTime() + k * 864e5).toISOString().slice(0, 10);
  const dow = new Date(`${d}T12:00:00Z`).getUTCDay();
  const day = `${DOW[dow]} ${d}`;

  // daily post
  const post = `posts/${d}.json`;
  if (!existsSync(post)) problems.push(`${day}: no Instagram post written (${post})`);
  else {
    const why = passes("tools/check-post.mjs", post);
    if (why) problems.push(`${day}: post fails its checks: ${why}`);
  }

  // story
  if (dow === 2 || dow === 5) {
    const s = `stories/${d}.json`;
    if (!existsSync(s)) problems.push(`${day}: no ${dow === 2 ? "tip" : "word"} Story written (${s})`);
    else {
      const why = passes("tools/check-story.mjs", s);
      if (why) problems.push(`${day}: Story fails its checks: ${why}`);
    }
  }

  // Mon/Wed/Fri Short
  if (dow === 1 || dow === 3 || dow === 5) {
    const ep = `episodes/${d}.json`;
    if (!existsSync(ep)) problems.push(`${day}: no Short written (${ep}); a backup would post`);
    else if (/VERIFY/.test(readFileSync(ep, "utf8"))) problems.push(`${day}: Short is on hold for a fact-check (VERIFY); a backup would post`);
    else {
      // footage is filmed on the day, so a missing clip is expected here
      const why = passes("tools/check-episode.mjs", ep)
        .split("; ")
        .filter((w) => w && !/not found: public\/footage/.test(w))
        .join("; ");
      if (why) problems.push(`${day}: Short fails its checks: ${why}`);
    }
  }

  // Saturday SAT Short (and its teaser Story)
  if (dow === 6) {
    const item = sat[d];
    if (!item) problems.push(`${day}: no SAT Short planned in calendar/sat.json (the SAT Short and its teaser Story would be skipped)`);
    else if (!existsSync(item.sketch)) problems.push(`${day}: SAT Short file missing (${item.sketch})`);
    else {
      const id = J(item.sketch).id;
      if (!existsSync(`public/voice/${id}.wav`)) problems.push(`${day}: SAT Short narration missing (public/voice/${id}.wav)`);
    }
  }
}

// MBBS rules: any new NMC notice about foreign medical graduates since our last review?
try {
  const out = execFileSync("node", ["tools/nmc-watch.mjs"], { stdio: "pipe" }).toString().trim();
  notes.push(out);
} catch (e) {
  problems.push(`${String(e.stdout || e.message).trim()}\n  MBBS posts that state NMC rules are on hold until this is reviewed (reply to Claude with "review the NMC notice").`);
}

// logins
const ig = await fetch(
  `https://graph.facebook.com/v21.0/${process.env.INSTAGRAM_BUSINESS_ACCOUNT_ID}?fields=username&access_token=${process.env.INSTAGRAM_ACCESS_TOKEN}`,
)
  .then((r) => r.json())
  .catch((e) => ({ error: { message: e.message } }));
if (ig.error) problems.push(`Instagram login failed: ${ig.error.message}`);
else notes.push(`Instagram login OK (@${ig.username})`);

const tok = await fetch("https://oauth2.googleapis.com/token", {
  method: "POST",
  headers: { "Content-Type": "application/x-www-form-urlencoded" },
  body: new URLSearchParams({
    client_id: process.env.YOUTUBE_CLIENT_ID ?? "",
    client_secret: process.env.YOUTUBE_CLIENT_SECRET ?? "",
    refresh_token: process.env.YOUTUBE_REFRESH_TOKEN ?? "",
    grant_type: "refresh_token",
  }),
})
  .then((r) => r.json())
  .catch((e) => ({ error: e.message }));
if (!tok.access_token) problems.push(`YouTube login failed: ${tok.error_description ?? tok.error}`);
else {
  const ch = await fetch("https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true", {
    headers: { Authorization: `Bearer ${tok.access_token}` },
  }).then((r) => r.json());
  const handle = (ch.items?.[0]?.snippet?.customUrl ?? "").toLowerCase();
  if (handle && handle !== "@goeduabroadofficial") problems.push(`YouTube token is on the wrong channel (${handle})`);
  else notes.push(`YouTube login OK (${handle || "channel not readable"})`);
}

const last = new Date(new Date(`${FROM}T12:00:00Z`).getTime() + (DAYS - 1) * 864e5).toISOString().slice(0, 10);
console.log(`Content check, ${FROM} to ${last}`);
if (problems.length) {
  console.log(`NEEDS ATTENTION (${problems.length}):`);
  problems.forEach((p) => console.log(`- ${p}`));
} else console.log("All clear: everything in this window is written, checked and ready.");
notes.forEach((n) => console.log(n));
process.exit(problems.length ? 1 : 0);
