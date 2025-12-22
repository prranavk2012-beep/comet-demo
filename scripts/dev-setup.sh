#!/bin/bash

# CleanTrack Development Setup Script

set -e

echo "🚀 Setting up CleanTrack development environment..."

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Start Docker containers
echo "📦 Starting PostgreSQL container..."
docker-compose up -d

# Wait for PostgreSQL to be ready
echo "⏳ Waiting for PostgreSQL to be ready..."
for i in {1..30}; do
    if docker-compose exec -T postgres pg_isready -U username -d cleantrack; then
        echo "✅ PostgreSQL is ready!"
        break
    fi
    echo "Waiting... (${i}/30)"
    sleep 2
done

# Copy .env.example to .env if it doesn't exist
if [ ! -f .env ]; then
    echo "📋 Creating .env file from .env.example..."
    cp .env.example .env
    echo "✅ .env file created. Please update it with your configuration."
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Generate Prisma client
echo "🔧 Generating Prisma client..."
npx prisma generate

# Push database schema
echo "🗄️ Pushing database schema..."
npx prisma db push

# Run seed data
echo "🌱 Seeding database..."
npm run seed

echo ""
echo "🎉 CleanTrack setup complete!"
echo ""
echo "Next steps:"
echo "1. Update .env with your configuration if needed"
echo "2. Run 'npm run dev' to start the development server"
echo "3. Visit http://localhost:3000 to see the application"
echo ""
echo "Useful commands:"
echo "- npm run dev: Start development server"
echo "- npm run db:studio: Open Prisma Studio"
echo "- docker-compose down: Stop database container"