# CleanTrack Deployment Guide

## Overview

This guide covers deploying CleanTrack to production environments.

## Prerequisites

- Docker and Docker Compose installed
- Domain name configured
- SSL certificate (recommended)
- Cloud provider account (AWS, GCP, Azure, or Vercel/Railway/etc.)

## Deployment Options

### Option 1: Docker Compose (Simple)

Best for: Small to medium deployments, quick setup

1. **Prepare production environment file:**
   ```bash
   cp .env.example .env.production
   # Edit .env.production with production values
   ```

2. **Update docker-compose.yml for production:**
   - Remove volume mounts for development
   - Add proper resource limits
   - Configure SSL/reverse proxy
   - Set up proper logging drivers

3. **Deploy:**
   ```bash
   docker-compose -f docker-compose.yml --env-file .env.production up -d
   ```

### Option 2: Container Registry + Cloud Run (Recommended)

Best for: Scalable, managed deployments

#### Backend Deployment

1. **Build and push Docker image:**
   ```bash
   cd backend
   docker build -t your-registry/cleantrack-backend:latest .
   docker push your-registry/cleantrack-backend:latest
   ```

2. **Deploy to Cloud Run (GCP):**
   ```bash
   gcloud run deploy cleantrack-backend \
     --image your-registry/cleantrack-backend:latest \
     --platform managed \
     --region us-central1 \
     --allow-unauthenticated \
     --set-env-vars DATABASE_URL=$DATABASE_URL,JWT_SECRET=$JWT_SECRET
   ```

#### Frontend Deployment

**To Vercel:**
1. Connect GitHub repository to Vercel
2. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `.next`
3. Set environment variables:
   - `NEXT_PUBLIC_API_URL`: Your backend API URL
4. Deploy

**To Netlify:**
1. Connect GitHub repository to Netlify
2. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
3. Add environment variables
4. Deploy

#### AI Service Deployment

Similar to backend - build Docker image and deploy to Cloud Run:

```bash
gcloud run deploy cleantrack-ai \
  --image your-registry/cleantrack-ai:latest \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

#### Database Deployment

**To Supabase:**
1. Create new project
2. Get connection string
3. Run migrations via Supabase SQL editor or CLI

**To Railway:**
1. Create PostgreSQL database
2. Get connection string
3. Use Railway CLI to run migrations

**To AWS RDS:**
1. Create PostgreSQL instance
2. Configure security groups
3. Run migrations locally against RDS

### Option 3: Kubernetes (Large Scale)

Best for: Enterprise deployments, high availability

1. **Create Kubernetes manifests:**
   - Deployment for each service
   - Services for networking
   - Ingress for routing
   - ConfigMaps and Secrets for config

2. **Apply manifests:**
   ```bash
   kubectl apply -f k8s/
   ```

## Environment Variables

### Required for All Environments:
- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - Secret for JWT signing (use strong random string)
- `JWT_REFRESH_SECRET` - Secret for refresh tokens

### Production Specific:
- `NODE_ENV=production`
- `FRONTEND_URL` - Production frontend URL
- `REDIS_HOST` - Redis connection (if using caching)
- SMTP settings for email notifications

## Database Setup

1. **Run migrations:**
   ```bash
   # Using Docker
   docker-compose exec backend npm run db:migrate
   
   # Or directly
   PGPASSWORD=password psql -h host -U user -d cleantrack -f database/schema.sql
   ```

2. **Seed initial data:**
   ```bash
   docker-compose exec backend npm run db:seed
   ```

3. **Create admin user:**
   ```bash
   # Via API or direct SQL insertion
   ```

## SSL/TLS Configuration

### Using Let's Encrypt with Certbot:

```bash
sudo certbot --nginx -d yourdomain.com
```

### Using Cloudflare:
1. Set up Cloudflare proxy
2. Enable SSL/TLS in Cloudflare dashboard

## Monitoring and Logging

### Application Monitoring:
- **Sentry** - Error tracking
- **LogRocket** - Session replay
- **Datadog/New Relic** - APM

### Infrastructure Monitoring:
- **Prometheus + Grafana** - Metrics
- **CloudWatch/Azure Monitor** - Cloud native
- **Uptime Robot** - Uptime monitoring

### Logging:
- **Winston** - Application logs (configured)
- **ELK Stack** - Centralized logging
- **Cloud Logging** - Cloud native

## Backup Strategy

### Database Backups:
```bash
# Daily backups via cron
0 2 * * * pg_dump -U user cleantrack | gzip > /backup/cleantrack-$(date +\%Y\%m\%d).sql.gz
```

### File Storage Backups:
- Backup user-uploaded files regularly
- Consider using object storage (S3, GCS) with versioning

## Scaling Considerations

1. **Horizontal Scaling:**
   - Add more backend instances
   - Use load balancer (Nginx, ALB)
   - Enable sticky sessions for WebSocket (if used)

2. **Database Scaling:**
   - Read replicas for read-heavy operations
   - Connection pooling (PgBouncer)
   - Database indexing optimization

3. **CDN for Frontend:**
   - Serve static assets via CDN
   - Enable caching headers

## Security Checklist

- [ ] Change all default passwords
- [ ] Use strong JWT secrets
- [ ] Enable HTTPS everywhere
- [ ] Configure CORS properly
- [ ] Set up rate limiting
- [ ] Enable security headers
- [ ] Regular dependency updates
- [ ] Implement proper logging (don't log sensitive data)
- [ ] Set up firewall rules
- [ ] Regular security audits
- [ ] Backup strategy in place
- [ ] Disaster recovery plan documented

## Troubleshooting

### Common Issues:

**Database Connection Issues:**
- Verify DATABASE_URL is correct
- Check firewall/security group settings
- Ensure database is accessible from application

**Authentication Failures:**
- Verify JWT_SECRET matches across services
- Check token expiration
- Verify CORS settings

**File Upload Issues:**
- Check upload directory permissions
- Verify file size limits
- Check disk space

**Performance Issues:**
- Check database query performance
- Enable caching with Redis
- Scale backend instances
- Review database indexes

## Rollback Procedure

1. **Database Rollback:**
   ```bash
   psql -U user -d cleantrack -f migrations/rollback/001.sql
   ```

2. **Application Rollback:**
   ```bash
   # Deploy previous version
   git checkout <previous-tag>
   # Rebuild and deploy
   ```

## Support and Maintenance

- Monitor error rates and performance
- Review logs regularly
- Keep dependencies updated
- Schedule maintenance windows for updates
- Have incident response procedures documented
