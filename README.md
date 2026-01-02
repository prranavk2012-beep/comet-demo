# CleanTrack

A civic reporting and community engagement platform that enables citizens to report local issues (potholes, trash, streetlights, etc.), track their resolution progress, and engage with local authorities.

## 🏗️ Architecture

CleanTrack is built as a microservices application with the following components:

- **Frontend**: Next.js 14 with TypeScript, React, Leaflet maps
- **Backend**: Node.js with Express, PostgreSQL, JWT authentication
- **AI Services**: Python service for urgency classification and route optimization

## 📋 Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- Python >= 3.9
- PostgreSQL 15 (or use Docker)
- Redis (optional, for caching)

## 🚀 Quick Start

### Using Docker (Recommended)

1. Clone the repository:
```bash
git clone <repository-url>
cd cleantrack
```

2. Copy environment variables:
```bash
cp .env.example .env
```

3. Start all services:
```bash
docker-compose up -d
```

4. Access the application:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001
- AI Service: http://localhost:5000

### Local Development

1. Install dependencies:
```bash
npm install
cd frontend && npm install
cd ../backend && npm install
cd ../ai-services && pip install -r requirements.txt
```

2. Start PostgreSQL (using Docker):
```bash
docker-compose up -d postgres redis
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Initialize the database:
```bash
npm run db:migrate
npm run db:seed
```

5. Start all services:
```bash
npm run dev
```

## 📁 Project Structure

```
cleantrack/
├── frontend/              # Next.js frontend application
│   ├── src/
│   │   ├── app/          # App router pages
│   │   ├── components/   # Reusable components
│   │   ├── lib/          # Utilities and helpers
│   │   └── services/     # API clients
│   └── public/           # Static assets
├── backend/              # Express API server
│   ├── src/
│   │   ├── controllers/  # Request handlers
│   │   ├── middleware/   # Express middleware
│   │   ├── models/       # Database models
│   │   ├── routes/       # API routes
│   │   ├── services/     # Business logic
│   │   └── utils/        # Helper functions
│   └── uploads/          # User uploaded files
├── ai-services/          # Python AI services
│   ├── classifiers/      # ML models
│   ├── planners/         # Route optimization
│   └── api/              # Flask/FastAPI endpoints
├── database/             # Database schemas and migrations
│   ├── migrations/       # SQL migration files
│   └── seeds/            # Seed data
└── docker-compose.yml    # Docker orchestration
```

## 🔧 Development Scripts

```bash
# Start all services in development mode
npm run dev

# Start individual services
npm run dev:frontend
npm run dev:backend
npm run dev:ai

# Build for production
npm run build

# Run linting
npm run lint

# Run tests
npm run test

# Database operations
npm run db:migrate    # Run migrations
npm run db:seed      # Seed initial data
```

## 🗄️ Database Schema

The application uses PostgreSQL with the following core tables:

- `users` - User accounts and profiles
- `issues` - Reported civic issues
- `authorities` - Government agencies responsible for issues
- `assignments` - Issue-to-authority assignments
- `updates` - Issue resolution updates
- `comments` - Community discussions
- `categories` - Issue type categories
- `urgency_levels` - AI-predicted urgency classifications

## 🔐 Authentication

The application uses JWT-based authentication with:
- Access tokens (7-day expiry)
- Refresh tokens (30-day expiry)
- Role-based access control (citizen, authority, admin)

## 🤖 AI Services

The Python AI service provides:

1. **Urgency Classification**: Automated urgency prediction based on issue type, description, and images
2. **Route Planning**: Optimized route generation for authorities to address multiple issues efficiently

## 📝 API Documentation

API endpoints are documented using OpenAPI/Swagger. Access at:
- Local: http://localhost:3001/api-docs

## 🧪 Testing

```bash
# Run all tests
npm run test

# Run tests with coverage
npm run test:coverage

# Run specific test suites
npm run test:frontend
npm run test:backend
```

## 🚢 Deployment

### Frontend (Vercel)
```bash
cd frontend
vercel deploy
```

### Backend (Heroku/Railway/Render)
```bash
cd backend
# Follow platform-specific deployment instructions
```

### Database (Supabase/Railway/Render)
- Set `DATABASE_URL` environment variable
- Run migrations: `npm run db:migrate`

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

## 📧 Contact

For questions or support, please open an issue on GitHub.
