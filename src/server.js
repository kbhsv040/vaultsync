import { createServer } from "node:http";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import os from "node:os";
import { execFileSync } from "node:child_process";

const ROOT = process.env.VAULTSYNC_ROOT || path.join(os.homedir(), ".vaultsync");
const PORT = Number(process.env.VAULTSYNC_PORT || 3100);

fs.mkdirSync(ROOT, { recursive: true });

const DB_FILE = path.join(ROOT, "tenants.json");
const db = fs.existsSync(DB_FILE) ? JSON.parse(fs.readFileSync(DB_FILE)) : {};
const saveDb = () => fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));

function issueToken(name) {
  const token = `vs_${crypto.randomBytes(16).toString("hex")}`;
  const repoDir = path.join(ROOT, name + ".git");
  if (!fs.existsSync(repoDir)) execFileSync("git", ["init", "--bare", repoDir]);
  db[token] = { name, repoDir, createdAt: new Date().toISOString() };
  saveDb();
  return token;
}

function tenantFor(token) {
  return db[token] || null;
}

const MANIFESTS = ["AGENTS.md", "Memory Index.md"];

function repoPaths(name) {
  const bare = path.join(ROOT, name + ".git");
  const wt = path.join(ROOT, name);
  return { bare, wt };
}

function gitIn(bare, wt, args) {
  return execFileSync("git", ["--git-dir=" + bare, "--work-tree=" + wt, ...args], { stdio: "ignore" });
}

function readManifests(name) {
  const bare = repoPaths(name).bare;
  const out = {};
  // Read from git objects (works for bare repos), fall back to worktree files.
  for (const m of MANIFESTS) {
    try {
      out[m] = execFileSync("git", ["--git-dir=" + bare, "show", "HEAD:" + m], { encoding: "utf8" });
    } catch {
      const full = path.join(repoPaths(name).wt, m);
      if (fs.existsSync(full)) out[m] = fs.readFileSync(full, "utf8");
    }
  }
  return out;
}

function ensureGitConfig(bare) {
  const cfg = path.join(bare, "config");
  if (!fs.existsSync(cfg)) {
    fs.writeFileSync(cfg, "[user]\n\tname = VaultSync\n\temail = sync@vaultsync.local\n");
  }
}

function writeManifests(name, manifests) {
  const wt = repoPaths(name).wt;
  fs.mkdirSync(wt, { recursive: true });
  for (const [fname, content] of Object.entries(manifests)) {
    const full = path.join(wt, fname);
    fs.writeFileSync(full, content);
  }
}

function historyLog(name) {
  const bare = repoPaths(name).bare;
  try { return execFileSync("git", ["--git-dir=" + bare, "log", "--oneline", "-20"], { encoding: "utf8" }).split("\n").filter(Boolean); } catch { return []; }
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", c => { body += c; });
    req.on("end", () => resolve(body));
    req.on("error", reject);
  });
}

function send(res, code, obj) {
  res.writeHead(code, { "Content-Type": "application/json" });
  res.end(JSON.stringify(obj));
}

const server = createServer((req, res) => {
  const p = req.url.split("?")[0];
  if (p === "/api/push" && req.method === "POST") {
    return readBody(req).then(body => {
      let payload;
      try { payload = JSON.parse(body); } catch { return send(res, 400, { error: "invalid json" }); }
      const t = tenantFor(payload.token);
      if (!t) return send(res, 401, { error: "unknown token" });
      const name = t.name;
      writeManifests(name, payload.files || {});
      const { bare, wt } = repoPaths(name);
      ensureGitConfig(bare);
      gitIn(bare, wt, ["add", "-A"]);
      gitIn(bare, wt, ["commit", "-m", "sync push"]);
      return send(res, 200, { ok: true, pushed: Object.keys(payload.files || {}).length });
    }).catch(e => send(res, 500, { error: String(e) }));
  }
  if (p === "/api/pull" && req.method === "GET") {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const t = tenantFor(url.searchParams.get("token") || "");
    if (!t) return send(res, 401, { error: "unknown token" });
    const name = t.name;
    const manifests = readManifests(name);
    const history = historyLog(name);
    return send(res, 200, { ok: true, manifests, history });
  }
  if (p === "/api/tenants" && req.method === "POST") {
    return readBody(req).then(body => {
      const name = JSON.parse(body).name;
      return send(res, 200, { ok: true, token: issueToken(name) });
    }).catch(e => send(res, 500, { error: String(e) }));
  }
  res.writeHead(404, { "Content-Type": "text/plain" });
  res.end("vaultsync");
});

server.listen(PORT, () => console.log(`vaultsync listening on :${PORT}, root=${ROOT}`));