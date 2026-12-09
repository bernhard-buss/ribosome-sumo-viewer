// Static, SRI, URL-allowlist, and data integrity checks for Ribosome SUMO Viewer.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";
import vm from "node:vm";

const root = fileURLToPath(new URL("..", import.meta.url));
const html = readFileSync(join(root, "index.html"), "utf8");
const changelog = readFileSync(join(root, "CHANGELOG.md"), "utf8");

// 1. Metadata, SRI & changelog parity
assert.match(html, /<meta name="robots" content="noindex, nofollow">/);
assert.match(html, /<meta property="og:url" content="https:\/\/sumo\.centaeva\.com\/">/);
assert.match(html, /<meta property="og:image" content="https:\/\/centaeva\.com\/og\/sumo\.jpg">/);
assert.match(html, /href="https:\/\/atlas\.centaeva\.com\/\?c=hendriks2018endogenous&amp;v=papers"[^>]*rel="noopener"/);
assert.match(html, /href="https:\/\/atlas\.centaeva\.com\/\?f=sumo&amp;v=papers"[^>]*rel="noopener"/);
assert.match(html, /href="https:\/\/polysome\.centaeva\.com"[^>]*rel="noopener"/);

const cssTag = html.match(/<link[^>]+molstar\.css[^>]*>/);
const jsTag = html.match(/<script[^>]+molstar\.js[^>]*>/);
assert.ok(cssTag && /integrity="sha384-[^"]+"/.test(cssTag[0]) && /crossorigin="anonymous"/.test(cssTag[0]), "Mol* CSS needs SRI + crossorigin");
assert.ok(jsTag && /integrity="sha384-[^"]+"/.test(jsTag[0]) && /crossorigin="anonymous"/.test(jsTag[0]), "Mol* JS needs SRI + crossorigin");

const ver = html.match(/const VERSION = "([^"]+)";/)?.[1];
const topCl = changelog.match(/^## ([^\s—]+)/m)?.[1];
assert.ok(ver && ver === topCl, `VERSION (${ver}) must match top CHANGELOG entry (${topCl})`);

// 2. Compile executable scripts and validate JSON data files
let mainScript = "";
let scriptCount = 0;
for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
  const attrs = m[1];
  if (/\bsrc\s*=/.test(attrs)) continue;
  const tm = attrs.match(/\btype\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
  const t = (tm && (tm[1] ?? tm[2] ?? tm[3]) || "").toLowerCase();
  if (t && t !== "text/javascript" && t !== "application/javascript" && t !== "module") continue;
  new Function(m[2]);
  scriptCount++;
  if (m[2].includes("function safeModelUrl")) mainScript = m[2];
}
assert.ok(scriptCount >= 2 && mainScript, "expected head and main scripts");

const dataDir = join(root, "data");
const dataFiles = readdirSync(dataDir).filter(f => f.endsWith(".json"));
assert.ok(dataFiles.length >= 1);
for (const f of dataFiles) JSON.parse(readFileSync(join(dataDir, f), "utf8"));

// 3. Test esc() and safeModelUrl()
const escLine = mainScript.match(/const esc = [^\n]+/)?.[0];
const safeFn = mainScript.match(/function safeModelUrl\([^)]*\)\s*\{[\s\S]*?\n\}/)?.[0];
assert.ok(escLine && safeFn);
const ctx = vm.createContext({ URL });
vm.runInContext(`${escLine}\n${safeFn}\nthis.esc = esc; this.safeModelUrl = safeModelUrl;`, ctx);

assert.equal(ctx.esc(`a&<b>"c"'d'`), "a&amp;&lt;b&gt;&quot;c&quot;&#39;d&#39;");
assert.equal(ctx.esc(null), "");
assert.equal(ctx.safeModelUrl("https://alphafold.ebi.ac.uk/files/AF-P1-F1-model_v4.bcif"), "https://alphafold.ebi.ac.uk/files/AF-P1-F1-model_v4.bcif");
assert.equal(ctx.safeModelUrl("https://models.rcsb.org/1wm3.bcif"), "https://models.rcsb.org/1wm3.bcif");
assert.equal(ctx.safeModelUrl("http://alphafold.ebi.ac.uk/x.bcif"), null);
assert.equal(ctx.safeModelUrl("javascript:alert(1)"), null);
assert.equal(ctx.safeModelUrl("https://evil.example.org/x.bcif"), null);

console.log(`page OK: v${ver}, ${scriptCount} scripts compiled, ${dataFiles.length} data JSON files parsed`);
