#!/bin/bash
# Deploy VaultSync to Render or Railway via CLI (if available)

set -e

echo "=== VaultSync Deployment Helper ==="
echo ""

# Check for render CLI
if command -v render &> /dev/null; then
  echo "Render CLI found. Creating web service..."
  render create --name vaultsync --type web --repo https://github.com/kbhsv040/vaultsync.git
  echo "Set environment variables in Render dashboard:"
  echo "  VAULTSYNC_PORT=3100"
  echo "  VAULTSYNC_ROOT=/tmp/vaultsync"
  exit 0
fi

# Check for railway CLI
if command -v railway &> /dev/null; then
  echo "Railway CLI found. Linking project..."
  railway init
  railway up
  echo "Set environment variables in Railway dashboard:"
  echo "  VAULTSYNC_ROOT=/data/vaultsync"
  exit 0
fi

echo "No deployment CLI found (render/railway)."
echo ""
echo "Manual deployment options:"
echo "1. Render: https://render.com → New Web Service → Connect GitHub repo"
echo "2. Railway: https://railway.app → New Project → Deploy from GitHub"
echo "3. VPS: See deploy.md for systemd setup"
echo ""
echo "After deployment, test with:"
echo "  curl https://your-domain.com/api/tenants -X POST -d '{\"name\":\"test\"}'"