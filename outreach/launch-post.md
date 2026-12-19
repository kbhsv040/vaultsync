# HN Show-HN Draft: VaultSync (ready to post)

**Titel:** Show HN: VaultSync – Git-native agent memory that syncs across machines

**URL:** https://kbhsv040.github.io/vaultsync/

**Text:**
Hi HN,

I kept losing context every time I switched between Claude Code, Codex and opencode on different machines. Each agent starts fresh; memory lives in one place only.

So I built VaultSync: a self-hosted, git-native memory layer for coding agents. Your vault (AGENTS.md + Memory Index) is just a git repo — agents push/pull via CLI or REST API. Full history, diffs, branches. No vendor lock-in, no telemetry.

Quick start:
1. `node src/server.js` (or the Docker image) → server on :3100
2. `curl -X POST .../api/tenants -d '{"name":"me"}'` → token
3. In your agent workspace: `VAULTSYNC_TOKEN=... node cli.js push`

Why now: "agent memory" is having a moment (HN front-page posts last month about the bitter lesson for agent memory, and Anthropic/Claude Code users are literally filing feature requests to store memory in-project so it syncs via git — see anthropics/claude-code#90394). But every solution is a different format. I wanted one protocol: plain files + git + HTTP.

Pricing: free self-hosted (max 2 users), $29/seat/mo team plan with hosted sync once it proves out. I'm opening free pilot seats for the first 5 users who give honest feedback — reply here or open an issue on the repo.

Tech: single-file Node server, no dependencies beyond git + node, ~120 lines. Tests included.

Repo: https://github.com/kbhsv040/vaultsync
Landing: https://kbhsv040.github.io/vaultsync/

I'd love brutal feedback on whether this solves a real problem for you or is just my use case.

---

**Posting-Checkliste:**
- [ ] Account mit Karma > 50 (HN-Regel für Show HN)
- [ ] Posten zwischen 14:00–18:00 UTC Werktage optimal
- [ ] Erste Stunde aktiv antworten