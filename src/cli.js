#!/usr/bin/env node
// VaultSync CLI: push/pull agent-memory manifests to a vaultsync server.
import fs from "node:fs";
import path from "node:path";

const DEFAULT_MANIFESTS = ["AGENTS.md", "Memory Index.md"];
const [,, cmd, ...args] = process.argv;
const token = process.env.VAULTSYNC_TOKEN || (args.includes("--token") ? args[args.indexOf("--token")+1] : null);
if (!token) { console.error("usage: vaultsync push --token <TOKEN>  |  vaultsync pull --token <TOKEN>"); process.exit(1); }
const base = process.env.VAULTSYNC_URL || "http://localhost:3100";

async function http(method, urlpath, body) {
  const res = await fetch(base + urlpath, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
  return res.json();
}

async function push(dir = process.cwd()) {
  const files = {};
  for (const m of DEFAULT_MANIFESTS) {
    const full = path.join(dir, m);
    if (fs.existsSync(full)) files[m] = fs.readFileSync(full, "utf8");
  }
  const out = await http("POST", "/api/push", { token, files });
  console.log(`pushed ${out.pushed} manifest(s) to vaultsync`);
}

async function pull(dir = process.cwd()) {
  const out = await http("GET", `/api/pull?token=${encodeURIComponent(token)}`);
  for (const [name, content] of Object.entries(out.manifests || {})) {
    fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
    fs.writeFileSync(path.join(dir, name), content);
    console.log(`pulled ${name} (${content.length} bytes)`);
  }
  if (!Object.keys(out.manifests || {}).length) console.log("no manifests to pull");
}

(async () => {
  try {
    if (cmd === "push") await push();
    else if (cmd === "pull") await pull();
    else { console.error("unknown command: " + cmd); process.exit(1); }
  } catch (e) { console.error("vaultsync error:", e.message); process.exit(1); }
})();
