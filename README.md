# VaultSync

**Agent memory sync for coding agents** — git-native, self-hosted, no vendor lock-in.

Your coding agents (opencode, Claude Code, custom scripts) share one memory vault. Push and pull via CLI or REST API. Full Git history, diffs, branches — all standard Git.

## Why?

Coding agents forget everything between sessions. You rebuild context manually. Memory formats are fragmented (OKF, MCP Memory, LoreKit — none interop). Teams need shared memory without sending data to third parties.

VaultSync solves this with:
- **Git-native sync**: Your vault lives in a Git repo. Agents push/pull via CLI or REST API.
- **Self-hosted**: Run on your own server. No data leaves your infrastructure.
- **Multi-agent ready**: Multiple agents sync to the same vault. Conflict resolution via Git merges.

## Quick Start

### 1. Start the Server

```bash
# Clone and run
git clone https://github.com/kbhsv040/vaultsync.git
cd vaultsync
node src/server.js

# Or with custom port/root
VAULTSYNC_PORT=3100 VAULTSYNC_ROOT=~/.vaultsync node src/server.js
```

Server listens on `http://localhost:3100` by default.

### 2. Register Your Team

```bash
curl -X POST http://localhost:3100/api/tenants \
  -H 'Content-Type: application/json' \
  -d '{"name": "my-team"}'
```

Response includes your API token:
```json
{"ok": true, "token": "vs_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"}
```

### 3. Push Your Vault Manifests

From any agent workspace (where `AGENTS.md` or `Memory Index.md` lives):

```bash
VAULTSYNC_TOKEN=vs_xxx node src/cli.js push
```

### 4. Pull Latest Memory

In another workspace:

```bash
VAULTSYNC_TOKEN=vs_xxx node src/cli.js pull
```

## API Reference

### POST /api/tenants
Create a new tenant and get an API token.

**Request:**
```json
{"name": "team-name"}
```

**Response:**
```json
{"ok": true, "token": "vs_xxx"}
```

### POST /api/push
Push manifest files to the tenant's vault.

**Headers:** `Content-Type: application/json`

**Request:**
```json
{
  "token": "vs_xxx",
  "files": {
    "AGENTS.md": "# Agents\n- fact: ..."
  }
}
```

**Response:**
```json
{"ok": true, "pushed": 1}
```

### GET /api/pull?token=vs_xxx
Pull all manifest files from the tenant's vault.

**Response:**
```json
{
  "ok": true,
  "manifests": {
    "AGENTS.md": "# Agents\n..."
  },
  "history": ["abc123 sync push", ...]
}
```

## Deployment

### Docker

```bash
docker build -t vaultsync .
docker run -p 3100:3100 -e VAULTSYNC_ROOT=/data vaultsync
```

### Systemd (Linux)

```ini
[Unit]
Description=VaultSync Server
After=network.target

[Service]
Type=simple
User=vaultsync
WorkingDirectory=/opt/vaultsync
Environment=VAULTSYNC_PORT=3100 VAULTSYNC_ROOT=/var/lib/vaultsync
ExecStart=/usr/bin/node src/server.js
Restart=always

[Install]
WantedBy=multi-user.target
```

## Pricing (Future)

- **Free**: Self-hosted, unlimited local vaults, max 2 users team sync.
- **Team**: $29/seat/month — unlimited team sync, priority support, webhook integrations.

All plans include full source code. No lock-in, no telemetry.

## License

MIT

## Contributing

PRs welcome! This is a learning project for building production-grade agent infrastructure.

---

**Built for agents that remember.**