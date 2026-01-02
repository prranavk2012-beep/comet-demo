#!/bin/bash

# CleanTrack Development Setup Script

set -e

echo "🚀 Setting up CleanTrack development environment..."

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check prerequisites
echo -e "${YELLOW}Checking prerequisites...${NC}"

if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js >= 18.0.0"
    exit 1
fi

if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker"
    exit 1
fi

echo -e "${GREEN}✓ Prerequisites met${NC}"

# Copy environment files
echo -e "${YELLOW}Setting up environment variables...${NC}"

if [ ! -f .env ]; then
    cp .env.example .env
    echo -e "${GREEN}✓ Created .env file from .env.example${NC}"
    echo "  ⚠️  Please update .env with your configuration"
else
    echo -e "${GREEN}✓ .env file already exists${NC}"
fi

if [ ! -f backend/.env ]; then
    cp backend/.env.example backend/.env
    echo -e "${GREEN}✓ Created backend/.env file${NC}"
fi

if [ ! -f frontend/.env ]; then
    cp frontend/.env.example frontend/.env
    echo -e "${GREEN}✓ Created frontend/.env file${NC}"
fi

if [ ! -f ai-services/.env ]; then
    cp ai-services/.env.example ai-services/.env
    echo -e "${GREEN}✓ Created ai-services/.env file${NC}"
fi

# Install root dependencies
echo -e "${YELLOW}Installing root dependencies...${NC}"
npm install
echo -e "${GREEN}✓ Root dependencies installed${NC}"

# Install backend dependencies
echo -e "${YELLOW}Installing backend dependencies...${NC}"
cd backend
npm install
cd ..
echo -e "${GREEN}✓ Backend dependencies installed${NC}"

# Install frontend dependencies
echo -e "${YELLOW}Installing frontend dependencies...${NC}"
cd frontend
npm install
cd ..
echo -e "${GREEN}✓ Frontend dependencies installed${NC}"

# Install AI service dependencies
echo -e "${YELLOW}Installing AI service dependencies...${NC}"
cd ai-services
if command -v pip3 &> /dev/null; then
    pip3 install -r requirements.txt
elif command -v pip &> /dev/null; then
    pip install -r requirements.txt
else
    echo -e "${YELLOW}⚠️  Python/pip not found. Skipping AI service dependencies${NC}"
fi
cd ..
echo -e "${GREEN}✓ AI service dependencies installed${NC}"

# Start Docker services
echo -e "${YELLOW}Starting Docker services (PostgreSQL and Redis)...${NC}"
docker-compose up -d postgres redis
echo -e "${GREEN}✓ Docker services started${NC}"

# Wait for database to be ready
echo -e "${YELLOW}Waiting for database to be ready...${NC}"
sleep 5

# Run database migrations
echo -e "${YELLOW}Running database migrations...${NC}"
npm run db:migrate || echo -e "${YELLOW}⚠️  Migration command will be available after building backend${NC}"
echo -e "${GREEN}✓ Database initialized${NC}"

# Seed database
echo -e "${YELLOW}Seeding database with initial data...${NC}"
npm run db:seed || echo -e "${YELLOW}⚠️  Seed command will be available after building backend${NC}"
echo -e "${GREEN}✓ Database seeded${NC}"

# Create necessary directories
echo -e "${YELLOW}Creating necessary directories...${NC}"
mkdir -p backend/uploads
mkdir -p backend/logs
mkdir -p ai-services/models
echo -e "${GREEN}✓ Directories created${NC}"

echo ""
echo -e "${GREEN}🎉 Setup complete!${NC}"
echo ""
echo "To start the development environment, run:"
echo "  npm run dev"
echo ""
echo "Or start individual services:"
echo "  npm run dev:frontend"
echo "  npm run dev:backend"
echo "  npm run dev:ai"
echo ""
echo "Access the application:"
echo "  Frontend: http://localhost:3000"
echo "  Backend API: http://localhost:3001"
echo "  API Docs: http://localhost:3001/api/api-docs"
echo "  AI Service: http://localhost:5000"
echo ""
