# CleanTrack

A modern full-stack Issue Management System built with Next.js 14, PostgreSQL, Prisma, and TypeScript.

## Features

- 🚀 **Next.js 14** with App Router for optimal performance
- 🗄️ **PostgreSQL** database with **Prisma ORM** for type-safe data access
- 🔐 **TypeScript** throughout for enhanced developer experience
- 🎨 **Tailwind CSS** with design system tokens and custom components
- ✅ **Jest** testing setup with React Testing Library
- 🔄 **CI/CD** GitHub Actions workflows ready
- 🐳 **Docker** support for local development
- 📱 **RESTful API** with comprehensive endpoints

## Tech Stack

### Frontend
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Custom reusable components (Button, Input, Toast)

### Backend
- Next.js API Routes
- Prisma ORM
- PostgreSQL
- Zod for validation

### Dev Tools
- ESLint + Prettier for code quality
- Jest + React Testing Library for testing
- Docker Compose for local development
- GitHub Actions for CI/CD

## Project Structure

```
cleantrack/
├── prisma/
│   ├── schema.prisma       # Database schema
│   └── seed.ts             # Database seeding
├── src/
│   ├── app/                # Next.js App Router
│   │   ├── api/           # API routes
│   │   │   ├── health/    # Health check endpoint
│   │   │   ├── issues/    # Issues API
│   │   │   ├── notifications/ # Notifications API
│   │   │   └── route-nodes/   # Route nodes API
│   │   ├── globals.css    # Global styles
│   │   ├── layout.tsx     # Root layout
│   │   └── page.tsx       # Home page
│   ├── components/        # Reusable components
│   │   ├── Button.tsx     # Button component
│   │   ├── Input.tsx      # Input component
│   │   └── Toast.tsx      # Toast notification component
│   ├── lib/              # Utility functions
│   │   ├── prisma.ts      # Prisma client setup
│   │   └── utils.ts       # Helper functions
│   └── types/            # TypeScript types
├── scripts/              # Development scripts
├── docker-compose.yml   # Docker configuration
└── package.json         # Dependencies and scripts
```

## Database Schema

### Models

**User**
- `id`, `email`, `password`, `name`, `role`, `avatar`, `createdAt`, `updatedAt`

**Issue**
- `id`, `title`, `description`, `status`, `priority`, `reporterId`, `assigneeId`, `location`, `createdAt`, `updatedAt`

**StatusHistory**
- `id`, `issueId`, `userId`, `fromStatus`, `toStatus`, `notes`, `createdAt`

**RouteNode**
- `id`, `issueId`, `userId`, `location`, `description`, `createdAt`

**Notification**
- `id`, `userId`, `message`, `type`, `read`, `createdAt`, `readAt`

### Enums

**UserRole**: ADMIN, USER, VIEWER
**IssueStatus**: OPEN, IN_PROGRESS, RESOLVED, CLOSED, ESCALATED
**IssuePriority**: LOW, MEDIUM, HIGH, URGENT
**NotificationType**: GENERAL, STATUS_CHANGE, ASSIGNMENT, ESCALATION

## API Endpoints

### Health Check
- `GET /api/health` - Application health status

### Issues
- `GET /api/issues` - List all issues (with filters)
- `POST /api/issues` - Create new issue
- `GET /api/issues/:id` - Get issue details
- `PATCH /api/issues/:id` - Update issue

### Notifications
- `GET /api/notifications` - List notifications (with filters)
- `POST /api/notifications` - Create notification

### Route Nodes
- `GET /api/route-nodes` - List route nodes (with filters)
- `POST /api/route-nodes` - Create route node

## Getting Started

### Prerequisites

- Node.js 18+ 
- Docker and Docker Compose
- npm or yarn

### Quick Start

1. **Clone and setup:**
   ```bash
   git clone <repository-url>
   cd cleantrack
   ```

2. **Automated setup:**
   ```bash
   chmod +x scripts/dev-setup.sh
   ./scripts/dev-setup.sh
   ```

3. **Manual setup (if needed):**
   ```bash
   # Copy environment variables
   cp .env.example .env
   
   # Start database
   docker-compose up -d
   
   # Install dependencies
   npm install
   
   # Generate Prisma client
   npm run db:generate
   
   # Push schema to database
   npm run db:push
   
   # Seed database
   npm run seed
   ```

4. **Start development server:**
   ```bash
   npm run dev
   ```

5. **Open browser:**
   Navigate to `http://localhost:3000`

## Development Commands

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server

# Database
npm run db:generate  # Generate Prisma client
npm run db:push      # Push schema to database
npm run db:studio    # Open Prisma Studio
npm run db:migrate   # Create migration
npm run seed         # Seed database

# Code Quality
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint issues
npm run format       # Format code with Prettier
npm run format:check # Check code formatting
npm run type-check   # TypeScript type checking

# Testing
npm test            # Run tests
npm run test:watch  # Watch mode testing

# Docker
npm run docker:up   # Start Docker containers
npm run docker:down # Stop Docker containers
```

## Environment Variables

Create a `.env` file based on `.env.example`:

```bash
# Database Configuration
DATABASE_URL="postgresql://username:password@localhost:5432/cleantrack?schema=public"

# Application Configuration
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-super-secret-key-here"

# JWT Configuration
JWT_SECRET="your-jwt-secret-here"

# External Services (Optional)
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=
SMTP_FROM=

# External API Keys
SENTRY_DSN=
```

## Usage Examples

### Creating an Issue

```bash
curl -X POST http://localhost:3000/api/issues \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Street Light Maintenance Needed",
    "description": "Several street lights on Main St are not functioning",
    "location": "Main St & 1st Ave",
    "priority": "HIGH",
    "reporterId": "user-id-here"
  }'
```

### Querying Issues

```bash
# Get all issues
curl http://localhost:3000/api/issues

# Filter by status
curl http://localhost:3000/api/issues?status=OPEN

# Filter by priority
curl http://localhost:3000/api/issues?priority=HIGH
```

### Health Check

```bash
curl http://localhost:3000/api/health
```

## Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm test -- --coverage
```

## Docker Development

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Clean up volumes
docker-compose down -v
```

## Contributing

1. Create a feature branch: `git checkout -b feature-name`
2. Make your changes and add tests
3. Run linting and tests: `npm run lint && npm test`
4. Commit your changes: `git commit -m "Add feature"`
5. Push to the branch: `git push origin feature-name`
6. Submit a pull request

## License

MIT License - feel free to use this project for learning or commercial purposes.

## Support

If you encounter any issues:

1. Check the logs: `docker-compose logs`
2. Verify database connection: `npm run db:studio`
3. Check health endpoint: `http://localhost:3000/api/health`
4. Open an issue on the repository

## Future Enhancements

Potential features for future development:

- [ ] Authentication with NextAuth.js
- [ ] Real-time updates with WebSockets
- [ ] File upload for issue attachments
- [ ] Advanced search and filtering
- [ ] Reporting and analytics dashboard
- [ ] Mobile app companion
- [ ] Email notifications
- [ ] SMS notifications via Twilio
- [ ] Map integration for location-based features
- [ ] Workflow automation

---

Built with ❤️ using [Next.js](https://nextjs.org/), [Prisma](https://prisma.io/), and [PostgreSQL](https://postgresql.org/)