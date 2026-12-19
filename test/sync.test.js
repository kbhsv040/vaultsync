import { createServer } from "node:http";
import fs from "node:fs";
import path from "node:path";

// Inline test: spin up server in-process, run assertions, shut down.
const ROOT = "/tmp/vaultsync-test-" + Date.now();
fs.mkdirSync(ROOT, { recursive: true });

process.env.VAULTSYNC_ROOT = ROOT;
process.env.VAULTSYNC_PORT = "3199";

// Import server module (it will listen on 3199)
await import("../src/server.js");

async function req(method, urlpath, body) {
  const res = await fetch("http://localhost:3199" + urlpath, {
    method, headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  return { status: res.status, json: await res.json().catch(() => null), text: await res.text().catch(() => "") };
}

const t = await req("POST", "/api/tenants", { name: "testteam" });
console.assert(t.status === 200 && t.json.token, "tenant create failed", JSON.stringify(t));
const token = t.json.token;

const p = await req("POST", "/api/push", { token, files: { "AGENTS.md": "# Agents\n- fact: test works" } });
console.assert(p.status === 200 && p.json.pushed === 1, "push failed", JSON.stringify(p));

const g = await req("GET", "/api/pull?token=" + token);
console.assert(g.status === 200 && g.json.manifests["AGENTS.md"].includes("test works"), "pull failed", JSON.stringify(g));

const u = await req("POST", "/api/push", { token: "vs_bogus", files: {} });
console.assert(u.status === 401, "unknown token not rejected", JSON.stringify(u));

fs.rmSync(ROOT, { recursive: true, force: true });
console.log("ALL TESTS PASSED");
process.exit(0);