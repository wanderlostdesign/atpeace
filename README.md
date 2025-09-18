# AtPeace - Funeral Home Management SaaS

A comprehensive funeral home management platform built with Next.js 14, featuring customer portals, admin dashboards, memorial pages, and integrated payment processing.

## 🚀 Features

### Customer Portal
- **Arrangement Wizard**: Step-by-step funeral arrangement process
- **Memorial Pages**: Create and manage beautiful memorial pages with photos and guestbook
- **Dashboard**: View arrangement status, payment information, and upcoming services
- **Document Upload**: Secure document management for certificates and forms
- **Help & Support**: Integrated support system with FAQ and contact forms

### Admin Portal
- **Dashboard**: Comprehensive overview of operations, revenue, and upcoming services
- **Arrangement Management**: Full CRUD operations for funeral arrangements
- **Calendar Integration**: Schedule and manage services with drag-and-drop functionality
- **Inventory Management**: Track caskets, urns, flowers, and other inventory
- **Pricing Management**: Dynamic pricing for services and products
- **Billing & Invoices**: Stripe integration for payments and invoicing
- **Reports**: Financial and service summary reports with PDF export
- **Staff Management**: Role-based access control for staff and administrators

### Core Integrations
- **Stripe**: Secure payment processing and invoicing
- **UploadThing**: File and image upload management
- **NextAuth**: Role-based authentication (Customer, Staff, Admin)
- **Prisma**: Type-safe database operations with PostgreSQL
- **Email Service**: Automated notifications and confirmations

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router, TypeScript, React Server Components)
- **Styling**: TailwindCSS with custom design system
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js with role-based access
- **Payments**: Stripe integration
- **File Uploads**: UploadThing
- **Email**: Nodemailer with custom templates
- **UI Components**: Radix UI with custom styling

## 📋 Prerequisites

- Node.js 18+ 
- PostgreSQL database
- Stripe account
- UploadThing account
- SMTP email service (Gmail, SendGrid, etc.)

## 🚀 Quick Start

### 1. Clone and Install

```bash
git clone <repository-url>
cd atpeace-funeral-saas
npm install
```

### 2. Environment Setup

Copy the environment template and fill in your values:

```bash
cp env.example .env.local
```

Required environment variables:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/atpeace_db"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# Stripe
STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# UploadThing
UPLOADTHING_SECRET="sk_live_..."
UPLOADTHING_APP_ID="your-app-id"

# Email
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"

# App Configuration
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_APP_NAME="AtPeace"
```

### 3. Database Setup

```bash
# Generate Prisma client
npx prisma generate

# Run database migrations
npm run db:migrate

# Seed the database with sample data
npm run db:seed
```

### 4. Start Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to see the application.

## 👥 Test Accounts

After running the seed script, you can use these test accounts:

- **Admin**: `admin@atpeace.com` / `admin123`
- **Staff**: `staff@atpeace.com` / `staff123`  
- **Customer**: `john.smith@email.com` / `customer123`

## 📁 Project Structure

```
atpeace-funeral-saas/
├── app/                          # Next.js App Router
│   ├── api/                      # API routes
│   │   ├── auth/                 # Authentication endpoints
│   │   ├── arrangements/         # Arrangement management
│   │   ├── admin/                # Admin-specific APIs
│   │   └── uploadthing/          # File upload endpoints
│   ├── customer/                 # Customer portal pages
│   ├── admin/                    # Admin portal pages
│   ├── auth/                     # Authentication pages
│   └── globals.css               # Global styles
├── components/                   # Reusable components
│   ├── ui/                       # Base UI components
│   ├── customer/                 # Customer-specific components
│   └── admin/                    # Admin-specific components
├── lib/                          # Utility libraries
│   ├── auth.ts                   # NextAuth configuration
│   ├── prisma.ts                 # Prisma client
│   ├── stripe.ts                 # Stripe integration
│   ├── email.ts                  # Email service
│   └── utils.ts                  # Utility functions
├── prisma/                       # Database schema and migrations
│   ├── schema.prisma             # Database schema
│   └── seed.ts                   # Seed data
└── public/                       # Static assets
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:push` - Push schema changes to database
- `npm run db:migrate` - Run database migrations
- `npm run db:seed` - Seed database with sample data
- `npm run db:studio` - Open Prisma Studio
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode

## 🗄️ Database Schema

The application uses the following main models:

- **User**: Authentication and user management
- **FuneralHome**: Funeral home information and settings
- **Arrangement**: Funeral arrangement details
- **Service**: Individual services within arrangements
- **MemorialPage**: Memorial pages with photos and guestbook
- **Invoice**: Billing and payment tracking
- **InventoryItem**: Product and service inventory
- **Message**: Internal messaging system

## 🔐 Authentication & Authorization

The application uses NextAuth.js with role-based access control:

- **CUSTOMER**: Can access customer portal, create arrangements, manage memorial pages
- **STAFF**: Can access admin portal, manage arrangements, view all customer data
- **ADMIN**: Full access to all features including staff management and settings

## 💳 Payment Integration

Stripe integration includes:

- Secure checkout sessions for arrangements
- Invoice generation and management
- Payment status tracking
- Refund processing
- Webhook handling for payment events

## 📧 Email System

Automated email notifications for:

- Arrangement confirmations
- Payment confirmations
- Service reminders
- Staff notifications
- Customer communications

## 🧪 Testing

Run the test suite:

```bash
npm test
```

The project includes unit tests for API routes and key components.

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms

The application can be deployed to any platform that supports Next.js:

- Railway
- Render
- DigitalOcean App Platform
- AWS Amplify

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:

- Create an issue in the GitHub repository
- Contact the development team
- Check the documentation in the `/docs` folder

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Prisma team for the excellent ORM
- Stripe for payment processing
- Radix UI for accessible components
- The open-source community for inspiration and tools

---

Built with ❤️ for funeral homes and the families they serve.
