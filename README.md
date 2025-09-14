# PioneerOS - Agency Management System

[![CI](https://github.com/Brandingpioneersgit/Om/actions/workflows/ci.yml/badge.svg)](https://github.com/Brandingpioneersgit/Om/actions/workflows/ci.yml)

**Codename: PioneerOS**  
**Version: 0.1.0**

A comprehensive Agency Management System built for Branding Pioneers to centralize employee data, client management, sales pipeline, and performance tracking.

## 🚀 Features

- **Employee Management**: Onboarding, profiles, performance tracking
- **Client Portal**: Client onboarding, project management, NPS tracking  
- **Sales Pipeline**: Lead management with Kanban-style interface
- **Monthly Reports**: Tactical updates with KPI tracking and proof requirements
- **Dashboard Analytics**: Real-time insights with interactive charts
- **Role-based Access**: Granular permissions for different user types
- **Compliance Tracking**: Payment status, GST filing, and audit logs

## 🛠 Tech Stack

### Frontend
- **React 18** with **Vite** for fast development
- **TypeScript** for type safety
- **TailwindCSS** for styling with shadcn/ui components
- **Recharts** for data visualization
- **React Router** for client-side routing

### Backend
- **Express.js** with TypeScript for API
- **Supabase** (PostgreSQL) for database and authentication
- **Row Level Security (RLS)** for data access control

### Development Tools
- **ESLint** & **Prettier** for code quality
- **Husky** for pre-commit hooks
- **commitlint** for conventional commits
- **Vitest** for unit testing
- **Storybook** for component development

## 📋 Prerequisites

- Node.js >= 18.0.0
- npm or yarn package manager
- Supabase account and project

## 🔧 Environment Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Brandingpioneersgit/Om.git
   cd Om
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Environment Variables**
   
   Copy `.env.example` to `.env` and fill in your values:
   
   ```bash
   cp .env.example .env
   ```
   
   Required environment variables:
   
   ```env
   # Supabase Configuration
   VITE_SUPABASE_URL=your_supabase_project_url_here
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
   SUPABASE_SERVICE_KEY=your_supabase_service_key_here
   
   # GitHub Configuration
   GITHUB_REPO=https://github.com/Brandingpioneersgit/Om.git
   
   # Email Configuration (SMTP)
   SMTP_HOST=smtp.gmail.com
   SMTP_USER=your_email@gmail.com
   SMTP_PASS=your_app_password_here
   
   # Error Monitoring
   SENTRY_DSN=your_sentry_dsn_here
   
   # Environment
   NODE_ENV=development
   ```

4. **Database Setup**
   
   Run the initial migration in your Supabase SQL editor:
   ```sql
   -- Copy and run the contents of migrations/20240101_000000_initial_schema.sql
   ```

5. **Seed Sample Data (Optional)**
   ```bash
   npm run seed
   ```

## 🚀 Development

### Start Development Server

```bash
# Frontend (Vite dev server)
npm run dev

# Backend API (Express server)
npm run dev:api
```

The application will be available at:
- Frontend: http://localhost:3000
- API: http://localhost:3001

### Available Scripts

```bash
npm run dev          # Start frontend development server
npm run dev:api      # Start backend API server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint issues
npm run type-check   # Run TypeScript type checking
npm run test         # Run unit tests
npm run test:ui      # Run tests with UI
npm run test:coverage # Run tests with coverage
npm run storybook    # Start Storybook
npm run build-storybook # Build Storybook
```

## 📖 Documentation

- [Product Requirements Document (PRD)](./docs/Agency_PRD_v0.1.md)
- [Database Migration Guide](./migrations/README.md)
- [API Documentation](./api/README.md) *(Coming Soon)*

## 🗄️ Database Schema

Key entities:
- **employees** - Employee information and relationships
- **departments** - Department definitions  
- **roles** - Role definitions with permissions
- **clients** - Client company information
- **projects** - Client projects and assignments
- **leads** - Sales pipeline and lead tracking
- **monthly_reports** - Monthly tactical updates
- **audit_logs** - System activity tracking

See [migrations/README.md](./migrations/README.md) for detailed schema information.

## 🔐 Authentication & Security

- **Supabase Auth** with email/password authentication
- **Row Level Security (RLS)** policies for data access control
- **Role-based permissions** for different user types
- **Audit logging** for all system activities
- **Environment-based configuration** for security keys

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run tests in UI mode
npm run test:ui
```

## 📦 Deployment

### Production Build

```bash
npm run build
```

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify

```bash
# Install Netlify CLI  
npm i -g netlify-cli

# Deploy
netlify deploy --prod
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Commit Convention

This project uses [Conventional Commits](https://conventionalcommits.org/):

- `feat:` new features
- `fix:` bug fixes  
- `docs:` documentation changes
- `style:` formatting, missing semicolons, etc.
- `refactor:` code refactoring
- `test:` adding tests
- `chore:` maintenance tasks

## 📄 License

This project is proprietary and confidential to Branding Pioneers.

## 🆘 Support

For support, email [support@brandingpioneers.com](mailto:support@brandingpioneers.com) or create an issue in this repository.

## 🏗️ Project Structure

```
├── src/
│   ├── components/        # Reusable UI components
│   │   └── ui/           # shadcn/ui components
│   ├── pages/            # Page components
│   ├── services/         # API services and auth
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utility functions
│   └── types/            # TypeScript type definitions
├── api/                  # Backend API routes
├── docs/                 # Documentation
├── migrations/           # Database migrations
├── seed/                 # Database seeding scripts
├── .storybook/          # Storybook configuration
└── .github/             # GitHub Actions workflows
```

---

**Built with ❤️ by Branding Pioneers**