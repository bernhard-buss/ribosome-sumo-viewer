// Real-browser verification (Playwright + installed Chrome) under the
// production Cloudflare hash-CSP headers in both offline-Mol* mode and 390px phone mode.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { createServer } from "node:http";
import { existsSync, readFileSync } from "node:fs";
import { extname, join, normalize, resolve } from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const require = createRequire(import.meta.url);
let playwright;
try {
  playwright = require("playwright-core");
} catch {
  playwright = require(resolve(root, "../../centaeva/node_modules/playwright-core"));
}
const { chromium } = playwright;

const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".md": "text/markdown; charset=utf-8" };

function buildCsp(html) {
  const hashes = [];
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const attrs = m[1];
    if (/\bsrc\s*=/.test(attrs)) continue;
    const tm = attrs.match(/\btype\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
    const t = ((tm && (tm[1] ?? tm[2] ?? tm[3])) || "").toLowerCase();
    if (t && t !== "text/javascript" && t !== "application/javascript" && t !== "module") continue;
    hashes.push("'sha256-" + createHash("sha256").update(m[2], "utf8").digest("base64") + "'");
  }
  return [
    "default-src 'none'",
    `script-src 'self' ${hashes.join(" ")} https://centaeva.com https://cdn.jsdelivr.net 'unsafe-eval'`,
    "style-src 'self' 'unsafe-inline' https://centaeva.com https://cdn.jsdelivr.net",
    "img-src 'self' data: blob:",
    "font-src 'self' data: https://cdn.jsdelivr.net",
    "worker-src blob:",
    "connect-src 'self' data: https://centaeva.com https://alphafold.ebi.ac.uk https://rest.uniprot.org https://data.rcsb.org https://models.rcsb.org https://www.ebi.ac.uk",
    "base-uri 'none'",
    "object-src 'none'",
    "form-action 'none'",
    "frame-ancestors 'none'",
  ].join("; ");
}

const html = readFileSync(join(root, "index.html"), "utf8");
const csp = buildCsp(html);
const server = createServer((req, res) => {
  const path = new URL(req.url, "http://x").pathname;
  const rel = normalize(decodeURIComponent(path)).replace(/^\/+/, "") || "index.html";
  const file = resolve(root, rel);
  if (!file.startsWith(root) || !existsSync(file)) { res.writeHead(404).end(); return; }
  const hdrs = { "Content-Type": TYPES[extname(file)] || "application/octet-stream", "X-Robots-Tag": "noindex, nofollow" };
  if (rel === "index.html") hdrs["Content-Security-Policy"] = csp;
  res.writeHead(200, hdrs);
  res.end(readFileSync(file));
});

await new Promise(r => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}/`;
const browser = await chromium.launch({ channel: "chrome", headless: true });

try {
  // 1. Offline / blocked Mol* mode (1280x900)
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, colorScheme: "light" });
  const page = await ctx.newPage();
  const errs = [];
  page.on("pageerror", e => errs.push(e.message));
  page.on("console", m => { if (m.type() === "error" && !/Failed to load resource/.test(m.text())) errs.push(m.text()); });
  await page.route("https://cdn.jsdelivr.net/**", route => route.abort());
  await page.route("https://centaeva.com/**", route => route.fulfill({ status: 200, contentType: route.request().url().endsWith(".css") ? "text/css" : "application/javascript", body: "" }));
  await page.goto(base, { waitUntil: "load" });
  await page.locator(".viewer-offline").waitFor();
  await page.waitForFunction(() => document.querySelectorAll("#rows tr").length > 200);
  assert.equal(await page.locator("#pngbtn").isDisabled(), true);

  // Keyboard selection in table + sorting + legend swatch toggle
  const row0 = page.locator("#rows tr").first();
  await row0.focus();
  await page.keyboard.press("Enter");
  assert.equal(await row0.getAttribute("aria-selected"), "true");
  await page.keyboard.press("ArrowDown");
  assert.equal(await page.evaluate(() => document.activeElement?.tagName), "TR");

  const sw = page.locator("#legend [data-key]").first();
  const wasPressed = await sw.getAttribute("aria-pressed");
  await sw.focus();
  await page.keyboard.press("Space");
  const swAfter = page.locator("#legend [data-key]").first();
  assert.notEqual(await swAfter.getAttribute("aria-pressed"), wasPressed);

  const th = page.locator("thead th[data-k='label']");
  await th.focus();
  await page.keyboard.press("Enter");
  assert.equal(await th.getAttribute("aria-sort"), "ascending");

  // Theme button keeps aria-label="Dark mode" and flips aria-pressed
  const tbtn = page.locator("#themebtn");
  assert.equal(await tbtn.getAttribute("aria-label"), "Dark mode");
  assert.equal(await tbtn.getAttribute("aria-pressed"), "false");
  await tbtn.click();
  assert.equal(await tbtn.getAttribute("aria-label"), "Dark mode");
  assert.equal(await tbtn.getAttribute("aria-pressed"), "true");

  const hendriksAtlas = page.locator('footer a[href*="atlas.centaeva.com/?c=hendriks2018endogenous"]');
  const sumoFieldAtlas = page.locator('footer a[href*="atlas.centaeva.com/?f=sumo"]');
  assert.equal(await hendriksAtlas.count(), 1);
  assert.equal(await sumoFieldAtlas.count(), 1);
  assert.equal(await hendriksAtlas.getAttribute("target"), "_blank");
  assert.equal(await hendriksAtlas.getAttribute("rel"), "noopener");
  assert.equal(await sumoFieldAtlas.getAttribute("target"), "_blank");
  assert.equal(await sumoFieldAtlas.getAttribute("rel"), "noopener");

  // Help, Stats, Views dialogs open cleanly and restore focus
  await page.locator("#helpbtn").click();
  await page.locator("#help[open]").waitFor();
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => !document.getElementById("help").open && document.activeElement?.id === "helpbtn");

  await page.locator("#statsbtn").click();
  await page.locator("#stats[open]").waitFor();
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => !document.getElementById("stats").open && document.activeElement?.id === "statsbtn");

  await page.locator("#viewsbtn").click();
  await page.locator("#viewsdlg[open]").waitFor();
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => !document.getElementById("viewsdlg").open && document.activeElement?.id === "viewsbtn");

  assert.deepEqual(errs, [], "SUMO offline errors: " + errs.join("; "));
  await ctx.close();

  // 2. Phone (390x844): zero horizontal overflow
  const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, colorScheme: "dark" });
  const mpage = await mctx.newPage();
  const merrs = [];
  mpage.on("pageerror", e => merrs.push(e.message));
  mpage.on("console", m => { if (m.type() === "error" && !/Failed to load resource/.test(m.text())) merrs.push(m.text()); });
  await mpage.route("https://cdn.jsdelivr.net/**", route => route.abort());
  await mpage.route("https://centaeva.com/**", route => route.fulfill({ status: 200, contentType: route.request().url().endsWith(".css") ? "text/css" : "application/javascript", body: "" }));
  await mpage.goto(base, { waitUntil: "load" });
  await mpage.waitForFunction(() => document.querySelectorAll("#rows tr").length > 200);
  assert.deepEqual(await mpage.evaluate(() => [document.documentElement.scrollWidth, innerWidth]), [390, 390]);
  assert.deepEqual(merrs, [], "SUMO phone errors: " + merrs.join("; "));
  await mctx.close();

  console.log("browser OK: offline Mol* fallback, keyboard nav, dialogs, and 390px layout verified");
} finally {
  await browser.close();
  server.closeAllConnections?.();
  server.close();
}
