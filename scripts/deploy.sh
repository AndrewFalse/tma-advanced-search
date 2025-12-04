#!/bin/bash

set -e

echo "🚀 Starting deployment..."

# Configuration
FRONTEND_DIR="services/frontend"
BUILD_DIR="$FRONTEND_DIR/dist"

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

# Check if we're in the project root
if [ ! -d "$FRONTEND_DIR" ]; then
    echo -e "${RED}Error: Must run from project root${NC}"
    exit 1
fi

# Navigate to frontend directory
cd "$FRONTEND_DIR"

echo -e "${YELLOW}📦 Installing dependencies...${NC}"
npm install

echo -e "${YELLOW}🔨 Building application...${NC}"
npm run build

echo -e "${GREEN}✅ Build complete!${NC}"
echo -e "${GREEN}📁 Build output: $BUILD_DIR${NC}"

# Return to project root
cd ../..

echo -e "${GREEN}✨ Deployment preparation complete!${NC}"
echo ""
echo "Next steps:"
echo "1. Configure Cloudflare Tunnel: cloudflared tunnel create tma-search"
echo "2. Route traffic: cloudflared tunnel route dns tma-search yourdomain.com"
echo "3. Start tunnel: ./scripts/start-tunnel.sh"
