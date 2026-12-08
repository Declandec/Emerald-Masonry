#!/usr/bin/env node
// Google Search Console → upgrade list for the SEO skill.
//
// Two data sources (first one found wins):
//   1. API  — set GSC_SERVICE_ACCOUNT_JSON to the path of a Google Cloud
//             service-account key that has been added as a user on the
//             Search Console property (sc-domain:emeraldmasonryil.com or the
//             https://emeraldmasonryil.com/ URL-prefix property).
//   2. CSV  — export Performance → Pages (and optionally Queries) from Search
//             Console and drop the unzipped "Pages.csv" / "Queries.csv" into
//             content/SEO-BLOG/gsc-data/.
//
// Output: content/SEO-BLOG/gsc-report.json with
//   upgrade   — pages with impressions but position 8–30 or CTR < 1%: strengthen these first
//   winners   — pages already getting clicks (link to them from new content)
//   zero      — live content pages with no impressions in the window (prune-plan candidates)
//
// Usage: node scripts/gsc-report.mjs [--days 90]

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const ROOT = process.cwd();
const SITE = "https://emeraldmasonryil.com";
const OUT = path.join(ROOT, "content/SEO-BLOG/gsc-report.json");
const CSV_DIR = path.join(ROOT, "content/SEO-BLOG/gsc-data");
const days = Number(process.argv[process.argv.indexOf("--days") + 1]) || 90;

function contentUrls() {
  const urls = [];
  for (const [dir, prefix] of [
    ["content/SEO-BLOG/blog", "/blog/"],
    ["content/SEO-BLOG/seo-pages", "/locations/"],
  ]) {
    const abs = path.join(ROOT, dir);
    if (!fs.existsSync(abs)) continue;
    for (const f of fs.readdirSync(abs)) if (f.endsWith(".md")) urls.push(prefix + f.replace(/\.md$/, ""));
  }
  return urls;
}

const toPath = (u) => {
  try {
    return new URL(u, SITE).pathname.replace(/\/$/, "") || "/";
  } catch {
    return u;
  }
};

// ---------- CSV source ----------
function parseCsv(text) {
  const rows = [];
  let row = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') q = false;
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some((x) => x.trim()));
}

function fromCsv() {
  const file = path.join(CSV_DIR, "Pages.csv");
  if (!fs.existsSync(file)) return null;
  const [head, ...rows] = parseCsv(fs.readFileSync(file, "utf8"));
  const idx = (re) => head.findIndex((h) => re.test(h));
  const iPage = idx(/page|url/i), iClk = idx(/click/i), iImp = idx(/impression/i), iCtr = idx(/ctr/i), iPos = idx(/position/i);
  return rows.map((r) => ({
    page: toPath(r[iPage]),
    clicks: Number(r[iClk]) || 0,
    impressions: Number(r[iImp]) || 0,
    ctr: parseFloat(String(r[iCtr]).replace("%", "")) / (String(r[iCtr]).includes("%") ? 100 : 1) || 0,
    position: Number(r[iPos]) || 0,
  }));
}

// ---------- API source (service account, no extra deps) ----------
async function token(keyFile) {
  const key = JSON.parse(fs.readFileSync(keyFile, "utf8"));
  const now = Math.floor(Date.now() / 1000);
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const unsigned = `${b64({ alg: "RS256", typ: "JWT" })}.${b64({
    iss: key.client_email,
    scope: "https://www.googleapis.com/auth/webmasters.readonly",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  })}`;
  const sig = crypto.sign("RSA-SHA256", Buffer.from(unsigned), key.private_key).toString("base64url");
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${unsigned}.${sig}` }),
  });
  if (!res.ok) throw new Error(`token ${res.status}: ${await res.text()}`);
  return (await res.json()).access_token;
}

async function fromApi() {
  const keyFile = process.env.GSC_SERVICE_ACCOUNT_JSON;
  if (!keyFile) return null;
  const at = await token(keyFile);
  const end = new Date(Date.now() - 2 * 864e5).toISOString().slice(0, 10);
  const start = new Date(Date.now() - (days + 2) * 864e5).toISOString().slice(0, 10);
  for (const prop of [process.env.GSC_PROPERTY, "sc-domain:emeraldmasonryil.com", `${SITE}/`].filter(Boolean)) {
    const res = await fetch(
      `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(prop)}/searchAnalytics/query`,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${at}`, "Content-Type": "application/json" },
        body: JSON.stringify({ startDate: start, endDate: end, dimensions: ["page"], rowLimit: 5000, type: "web" }),
      }
    );
    if (res.status === 403 || res.status === 404) continue;
    if (!res.ok) throw new Error(`gsc ${res.status}: ${await res.text()}`);
    const data = await res.json();
    console.log(`API: ${prop} ${start}..${end}`);
    return (data.rows || []).map((r) => ({
      page: toPath(r.keys[0]),
      clicks: r.clicks,
      impressions: r.impressions,
      ctr: r.ctr,
      position: r.position,
    }));
  }
  throw new Error("Service account has no access to the Search Console property — add its client_email as a user in Search Console.");
}

const rows = (await fromApi()) ?? fromCsv();
if (!rows) {
  console.log(
    "No Search Console data. Either set GSC_SERVICE_ACCOUNT_JSON (service-account key added to the property) " +
      "or export Performance → Pages to content/SEO-BLOG/gsc-data/Pages.csv"
  );
  process.exit(0);
}

const byPage = new Map(rows.map((r) => [r.page, r]));
const round = (r) => ({ ...r, ctr: Math.round(r.ctr * 1000) / 10, position: Math.round(r.position * 10) / 10 });
const upgrade = rows
  .filter((r) => r.impressions >= 10 && ((r.position >= 8 && r.position <= 30) || r.ctr < 0.01))
  .sort((a, b) => b.impressions - a.impressions)
  .map(round);
const winners = rows.filter((r) => r.clicks > 0).sort((a, b) => b.clicks - a.clicks).map(round);
const zero = contentUrls().filter((u) => !byPage.get(u)?.impressions);

const report = {
  generated: new Date().toISOString().slice(0, 10),
  windowDays: days,
  source: process.env.GSC_SERVICE_ACCOUNT_JSON ? "api" : "csv",
  totals: {
    pages: rows.length,
    clicks: rows.reduce((s, r) => s + r.clicks, 0),
    impressions: rows.reduce((s, r) => s + r.impressions, 0),
  },
  upgrade,
  winners,
  zero,
};
fs.writeFileSync(OUT, JSON.stringify(report, null, 2) + "\n");
console.log(
  `gsc-report.json: ${rows.length} pages, ${report.totals.clicks} clicks, ${report.totals.impressions} impressions | ` +
    `upgrade ${upgrade.length}, winners ${winners.length}, zero-impression ${zero.length}`
);
