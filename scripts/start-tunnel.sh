#!/bin/bash

set -e

# Configuration
FRONTEND_DIR="services/frontend"
PORT=3000

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

# Check if cloudflared is installed
if ! command -v cloudflared &> /dev/null; then
    echo -e "${RED}Error: cloudflared is not installed${NC}"
    echo "Install it from: https://developers.cloudflare.com/cloudflare-one/connections/connect-apps/install-and-setup/installation/"
    exit 1
fi

# Check if build exists
if [ ! -d "$FRONTEND_DIR/dist" ]; then
    echo -e "${YELLOW}Build not found. Running deployment script...${NC}"
    ./scripts/deploy.sh
fi

# Navigate to frontend directory
cd "$FRONTEND_DIR"

echo -e "${GREEN}🚀 Starting application server on port $PORT...${NC}"

# Start the application in background
npm run serve &
APP_PID=$!

# Wait for server to be ready
echo -e "${YELLOW}⏳ Waiting for server to start...${NC}"
sleep 3

# Check if server is running
if ! kill -0 $APP_PID 2>/dev/null; then
    echo -e "${RED}Error: Server failed to start${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Server started successfully (PID: $APP_PID)${NC}"
echo -e "${GREEN}🌐 Starting Cloudflare Tunnel...${NC}"

# Start Cloudflare Tunnel
cloudflared tunnel --url http://localhost:$PORT

# Cleanup on exit
trap "kill $APP_PID 2>/dev/null" EXIT
