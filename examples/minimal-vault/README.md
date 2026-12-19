# Minimal VaultSync Demo

Push this folder's memory to a VaultSync server so every agent/session shares it:

```bash
export VAULTSYNC_TOKEN=vs_xxx   # from POST /api/tenants on your server
node ../../src/cli.js push      # upload AGENTS.md
node ../../src/cli.js pull      # download in another workspace
```
