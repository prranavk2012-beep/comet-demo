# Quick Start Guide

## Prerequisites Check

Before starting, ensure you have:
- Node.js >= 18.0.0 (`node --version`)
- npm >= 9.0.0 (`npm --version`)
- Docker (`docker --version`)
- Docker Compose (`docker-compose --version`)

## One-Time Setup

Run the setup script:

```bash
./scripts/setup-dev.sh
```

This will:
- Copy environment configuration files
- Install all dependencies (root, frontend, backend, AI service)
- Start PostgreSQL and Redis in Docker
- Initialize the database schema
- Seed initial data (categories, authorities, admin user)

## Start Development

```bash
# Start all services
npm run dev

# Or start individual services
npm run dev:frontend  # http://localhost:3000
npm run dev:backend   # http://localhost:3001
npm run dev:ai        # http://localhost:5000
```

## Access Points

| Service | URL | Notes |
|---------|-----|-------|
| Frontend | http://localhost:3000 | Main application |
| Backend API | http://localhost:3001/api | REST API |
| API Docs | http://localhost:3001/api/api-docs | Swagger documentation |
| AI Service | http://localhost:5000 | ML endpoints |
| PostgreSQL | localhost:5432 | Database |
| Redis | localhost:6379 | Cache (optional) |

## Default Credentials

After running the setup script, you'll have an admin user:

- Email: Check `database/seeds/03-admin-user.sql` (default: `admin@cleantrack.local`)
- Password: Change the hash in the seed file before first run (default in comments)

## Testing the Setup

### 1. Test Backend Health

```bash
curl http://localhost:3001/health
```

Expected response: `{"status":"ok","timestamp":"..."}`

### 2. Test AI Service Health

```bash
curl http://localhost:5000/health
```

Expected response: `{"status":"ok"}`

### 3. Test Database Connection

```bash
docker-compose exec postgres psql -U cleantrack -d cleantrack -c "SELECT COUNT(*) FROM categories;"
```

Expected: Should return the number of seeded categories (10)

## Common Issues

### Port Already in Use

If a port is already in use:

```bash
# Find what's using the port
lsof -i :3000  # or :3001, :5000, etc.

# Kill the process or change the port in .env file
```

### Database Connection Failed

```bash
# Check if PostgreSQL is running
docker-compose ps

# Check database logs
docker-compose logs postgres

# Restart the database
docker-compose restart postgres
```

### Dependency Installation Failed

```bash
# Clear npm cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Next Steps

### Register Your First User

1. Visit http://localhost:3000 (when implemented)
2. Click "Sign Up"
3. Fill in your details
4. Start reporting issues!

### Explore the API

Visit the API documentation at http://localhost:3001/api/api-docs to explore available endpoints.

### Report an Issue (via API)

```bash
# First, register/login to get a token
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Password123!",
    "first_name": "Test",
    "last_name": "User"
  }'

# Save the access token from the response

# Create an issue
curl -X POST http://localhost:3001/api/issues \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d '{
    "title": "Large pothole on Main Street",
    "description": "Dangerous pothole near the intersection with Oak Ave",
    "category_id": "CATEGORY_UUID",
    "location_lat": 40.7128,
    "location_lng": -74.0060,
    "address": "123 Main St"
  }'
```

## Development Workflow

1. Make code changes
2. Restart the affected service (hot reload should work for most changes)
3. Test your changes
4. Commit changes
5. Push and let CI/CD run tests

## Useful Commands

```bash
# View logs
docker-compose logs -f postgres

# Stop all services
docker-compose down

# Rebuild and restart a service
docker-compose up -d --build backend

# Run database migrations
npm run db:migrate

# Seed database
npm run db:seed

# Run tests
npm test

# Lint code
npm run lint
```

## Getting Help

- Check the main README.md for detailed documentation
- Review ARCHITECTURE.md for system design details
- See DEPLOYMENT.md for production deployment guidance
- Check logs in `backend/logs/` for backend errors

## Feature Ideas to Implement

1. Complete the frontend UI (pages for issue list, details, map view)
2. Add map integration with Leaflet
3. Implement image upload previews
4. Add user profile management
5. Create admin dashboard
6. Add notification system
7. Implement search and filtering
8. Add analytics and reporting
9. Create mobile app (React Native)
10. Add email notifications

Happy coding! 🚀
