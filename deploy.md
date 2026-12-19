# VaultSync Deployment Options

## Option 1: Render (Free Tier)

1. Go to https://render.com
2. New → Web Service → Connect GitHub repo `kbhsv040/vaultsync`
3. Settings:
   - Name: vaultsync
   - Region: Frankfurt (closest to DE)
   - Branch: master
   - Runtime: Node
   - Build Command: `npm install` (or leave blank if no deps)
   - Start Command: `node src/server.js`
4. Environment Variables:
   - `VAULTSYNC_PORT`: 3100 (Render auto-assigns PORT, server reads it)
   - `VAULTSYNC_ROOT`: /tmp/vaultsync (or persistent disk if available)
5. Deploy!

**Pros**: Free tier with SSL, easy setup, German region available.
**Cons**: Cold starts on free tier (~30s delay), ephemeral filesystem (vaults lost on redeploy).

## Option 2: Railway (Free $5/month credit)

1. Go to https://railway.app
2. New Project → Deploy from GitHub repo
3. Select `kbhsv040/vaultsync`
4. Railway auto-detects Node.js and runs `npm start`.
5. Add env vars in Variables tab:
   - `VAULTSYNC_ROOT`: `/data/vaultsync` (Railway volumes are persistent on paid plans)
6. Generate domain in Settings → Networking.

**Pros**: Better free tier than Render, persistent volumes possible, CLI support.
**Cons**: $5 credit runs out fast for always-on servers.

## Option 3: VPS (Hetzner/Contabo — Cheapest Long-Term)

1. Rent a small VPS (~€4/month Hetzner CX11).
2. Install Node.js 26+ and Git.
3. Clone repo, set up systemd service (see README.md).
4. Point domain or use IP:port.
5. Optional: Cloudflare Tunnel for free HTTPS without opening ports.

**Pros**: Full control, cheap, no cold starts, persistent storage.
**Cons**: You manage the server yourself.

## Option 4: Cloudflare Workers (Node 26 compat)

Requires adapting server to Workers runtime (no `node:http`, use `Request/Response`). Not recommended for MVP due to extra work.

---

**Recommendation for first customer**: Start with **Render free tier** for fastest deployment, then move to VPS once revenue comes in.
