# AtPeace Setup Guide

## Quick Start Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment Variables
Create a `.env.local` file in the root directory with the following content:

```env
# Database - Replace with your PostgreSQL connection string
DATABASE_URL="postgresql://username:password@localhost:5432/atpeace_db"

# NextAuth - Generate a secure secret key
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here-replace-with-random-string"

# Stripe - Get these from your Stripe dashboard
STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# UploadThing - Get these from uploadthing.com
UPLOADTHING_SECRET="sk_live_..."
UPLOADTHING_APP_ID="your-app-id"

# Email - Configure with your SMTP provider
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"

# App Configuration
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_APP_NAME="AtPeace"
```

### 3. Set Up Database
```bash
# Generate Prisma client
npx prisma generate

# Create and run migrations
npx prisma migrate dev --name init

# Seed the database with sample data
npm run db:seed
```

### 4. Start Development Server
```bash
npm run dev
```

Visit `http://localhost:3000` to see the application.

## Test Accounts
After seeding the database, you can use these accounts:
- **Admin**: admin@atpeace.com / admin123
- **Staff**: staff@atpeace.com / staff123
- **Customer**: john.smith@email.com / customer123

## Minimal Setup (For Testing)
If you want to get started quickly without external services:

1. Use a local PostgreSQL database or SQLite
2. Skip Stripe integration initially
3. Use a simple email service or skip email features
4. Focus on core functionality first

## Production Setup
For production deployment:
1. Set up a PostgreSQL database (Railway, Supabase, etc.)
2. Configure Stripe with production keys
3. Set up UploadThing for file uploads
4. Configure email service (SendGrid, Resend, etc.)
5. Deploy to Vercel, Railway, or your preferred platform
