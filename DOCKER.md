# Docker Setup for AtPeace Funeral SaaS

This guide will help you run the AtPeace Funeral SaaS application using Docker.

## Prerequisites

- Docker Desktop installed and running
- Docker Compose (usually included with Docker Desktop)

## Quick Start

1. **Clone the repository** (if you haven't already):
   ```bash
   git clone <repository-url>
   cd atpeace-funeral-saas
   ```

2. **Update environment variables** in `docker-compose.yml`:
   - Replace Stripe keys with your actual test/live keys
   - Replace UploadThing keys with your actual keys
   - Update SMTP settings for email functionality
   - Change the NextAuth secret to a secure random string

3. **Build and start the application**:
   ```bash
   docker-compose up --build
   ```

4. **Access the application**:
   - Web application: http://localhost:3000
   - Database: localhost:5432 (postgres/postgres)

## What happens during startup

1. **Database container** starts and creates the PostgreSQL database
2. **Database initialization** runs migrations and seeds the database
3. **Web application** starts and connects to the database

## Test Accounts

After the database is seeded, you can use these test accounts:

- **Admin**: `admin@atpeace.com` / `admin123`
- **Staff**: `staff@atpeace.com` / `staff123`  
- **Customer**: `john.smith@email.com` / `customer123`

## Environment Variables

The following environment variables are configured in `docker-compose.yml`:

### Required for basic functionality:
- `DATABASE_URL`: PostgreSQL connection string
- `NEXTAUTH_URL`: Application URL
- `NEXTAUTH_SECRET`: Secret key for NextAuth

### Required for full functionality:
- `STRIPE_PUBLISHABLE_KEY`: Stripe public key
- `STRIPE_SECRET_KEY`: Stripe secret key
- `STRIPE_WEBHOOK_SECRET`: Stripe webhook secret
- `UPLOADTHING_SECRET`: UploadThing secret key
- `UPLOADTHING_APP_ID`: UploadThing app ID
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`: Email settings

## Docker Commands

### Start the application:
```bash
docker-compose up
```

### Start in background:
```bash
docker-compose up -d
```

### Rebuild and start:
```bash
docker-compose up --build
```

### Stop the application:
```bash
docker-compose down
```

### Stop and remove volumes (clears database):
```bash
docker-compose down -v
```

### View logs:
```bash
docker-compose logs -f web
docker-compose logs -f db
```

### Access database directly:
```bash
docker-compose exec db psql -U postgres -d atpeace_db
```

### Run database commands:
```bash
docker-compose exec web npx prisma studio
docker-compose exec web npx prisma db push
docker-compose exec web npm run db:seed
```

## Troubleshooting

### Database connection issues:
- Ensure the database container is healthy: `docker-compose ps`
- Check database logs: `docker-compose logs db`

### Application not starting:
- Check web container logs: `docker-compose logs web`
- Ensure all environment variables are set correctly

### Port conflicts:
- If port 3000 is in use, change it in `docker-compose.yml`
- If port 5432 is in use, change the database port mapping

### Database initialization fails:
- Check if the database is ready: `docker-compose logs db-init`
- Manually run initialization: `docker-compose exec web ./init-db.sh`

## Production Deployment

For production deployment:

1. **Use environment files** instead of hardcoded values
2. **Use secrets management** for sensitive data
3. **Enable SSL/TLS** for secure connections
4. **Use a managed database** service
5. **Set up proper monitoring** and logging
6. **Configure backup strategies**

## File Structure

```
atpeace-funeral-saas/
├── Dockerfile              # Multi-stage Docker build
├── docker-compose.yml      # Service orchestration
├── .dockerignore          # Files to exclude from build
├── init-db.sh             # Database initialization script
└── DOCKER.md              # This file
```

## Support

If you encounter issues:

1. Check the logs: `docker-compose logs`
2. Verify environment variables
3. Ensure Docker Desktop is running
4. Check for port conflicts
5. Review the troubleshooting section above

