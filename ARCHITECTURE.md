# CleanTrack Architecture

## System Overview

CleanTrack is a microservices-based civic reporting platform designed to help citizens report local issues and track their resolution.

## Architecture Diagram

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│             │     │             │     │             │
│  Frontend   │────▶│  Backend    │────▶│  Database   │
│  (Next.js)  │     │  (Express)  │     │(PostgreSQL) │
│             │     │             │     │             │
└─────────────┘     └─────────────┘     └─────────────┘
                           │
                           ▼
                    ┌─────────────┐
                    │             │
                    │ AI Service  │
                    │  (Python)   │
                    │             │
                    └─────────────┘
```

## Components

### Frontend (Next.js 14)

- **Framework**: Next.js with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **HTTP Client**: Axios with SWR for data fetching
- **Maps**: React Leaflet with OpenStreetMap

**Key Directories:**
- `src/app/` - Next.js App Router pages
- `src/components/` - Reusable React components
- `src/lib/` - Utilities, API clients, and stores
- `src/services/` - API service functions

### Backend (Express.js)

- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL with `pg` driver
- **Authentication**: JWT with bcrypt for password hashing
- **File Upload**: Multer
- **Rate Limiting**: Express rate limit
- **Logging**: Winston
- **API Documentation**: Swagger/OpenAPI

**Key Directories:**
- `src/controllers/` - Request handlers
- `src/models/` - Database models (using raw SQL)
- `src/routes/` - API route definitions
- `src/middleware/` - Express middleware
- `src/services/` - Business logic
- `src/config/` - Configuration files

### AI Service (FastAPI/Python)

- **Framework**: FastAPI
- **Language**: Python 3.11+
- **ML Library**: scikit-learn (future ML models)
- **Data Processing**: pandas, numpy

**Services:**
1. **Urgency Classification**: Rule-based classification of issue urgency
2. **Route Optimization**: Nearest-neighbor TSP for efficient route planning

**Key Directories:**
- `api/routes/` - FastAPI route handlers
- `services/` - ML and optimization services
- `models/` - Trained ML models (future)

### Database (PostgreSQL 15)

**Core Tables:**
- `users` - User accounts and authentication
- `authorities` - Government agencies
- `categories` - Issue type categories
- `issues` - Reported civic issues
- `assignments` - Issue-to-authority assignments
- `issue_updates` - Resolution progress updates
- `comments` - Community discussions
- `refresh_tokens` - JWT refresh tokens
- `activity_logs` - Audit trail

## Authentication Flow

1. **Registration**: User submits email/password → Server hashes password → Creates user account
2. **Login**: User submits credentials → Server verifies → Returns JWT access & refresh tokens
3. **Token Usage**: Client includes JWT in Authorization header → Server validates → Grants access
4. **Token Refresh**: Access token expires → Client uses refresh token → Server issues new access token

## Data Flow

### Issue Reporting Flow

1. User submits issue via frontend (location, photos, description)
2. Frontend sends POST request to backend API
3. Backend validates request, saves images, stores issue in database
4. Backend optionally calls AI service for urgency classification
5. Frontend displays confirmation and tracking page

### Issue Resolution Flow

1. Authority views assigned issues
2. Authority updates issue status and adds progress updates
3. Backend notifies users of updates
4. Users can view progress and comment
5. Issue marked as resolved when fixed

## API Design

**RESTful Endpoints:**
- `/api/auth/*` - Authentication
- `/api/users/*` - User management
- `/api/issues/*` - Issue CRUD operations
- `/api/authorities/*` - Authority information
- `/api/api-docs` - Swagger documentation

**Response Format:**
```json
{
  "data": { ... },
  "message": "Success",
  "meta": { ... }
}
```

**Error Format:**
```json
{
  "error": {
    "message": "Error description",
    "statusCode": 400
  }
}
```

## Security Measures

1. **Password Hashing**: bcrypt with salt rounds = 10
2. **JWT Security**: Short-lived access tokens (7 days), long-lived refresh tokens (30 days)
3. **Rate Limiting**: 100 requests per 15 minutes per IP
4. **Input Validation**: Joi schema validation
5. **SQL Injection Prevention**: Parameterized queries
6. **CORS**: Configured for specific origins
7. **Helmet.js**: Security headers
8. **File Upload Restrictions**: Limited to images, max 10MB

## Scalability Considerations

1. **Database Indexing**: Indexes on frequently queried fields
2. **Redis Caching**: Optional caching for frequently accessed data
3. **Horizontal Scaling**: Stateless backend services
4. **Load Balancing**: Can be added with Nginx or cloud load balancer
5. **CDN**: Static assets can be served via CDN
6. **Database Read Replicas**: For read-heavy workloads (future)

## Development Workflow

1. **Feature Development**: Create feature branch → Implement → Test → PR → Merge
2. **CI/CD**: Automated linting, testing, and building
3. **Environment Management**: Separate dev, staging, production environments
4. **Database Migrations**: Version-controlled SQL migrations
5. **Code Review**: All changes reviewed before merging

## Future Enhancements

1. **ML Models**: Train ML models for urgency classification
2. **Real-time Updates**: WebSocket for live issue updates
3. **Push Notifications**: Mobile app notifications
4. **Analytics**: Dashboard with usage statistics
5. **Gamification**: Points and badges for active users
6. **Multi-language Support**: i18n for multiple languages
7. **Mobile Apps**: Native iOS and Android apps
8. **Advanced Maps**: Mapbox integration with custom styles
