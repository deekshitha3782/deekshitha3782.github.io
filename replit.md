# replit.md

## Overview

This is a personal portfolio website for a robotics engineer (KGD). The application is a full-stack TypeScript project featuring a React frontend with smooth scroll animations and a contact form, backed by an Express.js server with PostgreSQL database storage. The site showcases professional experience, projects, skills, and provides a way for visitors to send contact messages.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript, using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with CSS variables for theming (dark theme by default)
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Animations**: Framer Motion for scroll animations and entry effects
- **Smooth Scrolling**: react-scroll for navigation between sections
- **State Management**: TanStack React Query for server state and data fetching
- **Form Handling**: React Hook Form with Zod validation via @hookform/resolvers

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Server**: HTTP server with custom middleware for logging and JSON parsing
- **API Design**: REST endpoints defined in a shared routes file with Zod schemas for type-safe request/response validation
- **Development**: Vite dev server integration with HMR support

### Data Storage
- **Database**: PostgreSQL using Drizzle ORM
- **Schema Location**: `shared/schema.ts` contains table definitions
- **Migrations**: Drizzle Kit for schema migrations (`drizzle-kit push`)
- **Connection**: pg Pool with DATABASE_URL environment variable

### Project Structure
```
├── client/          # Frontend React application
│   └── src/
│       ├── components/   # React components including shadcn/ui
│       ├── hooks/        # Custom React hooks
│       ├── lib/          # Utilities and query client
│       └── pages/        # Page components
├── server/          # Backend Express application
│   ├── db.ts        # Database connection
│   ├── routes.ts    # API route handlers
│   ├── storage.ts   # Data access layer
│   └── index.ts     # Server entry point
├── shared/          # Shared code between client/server
│   ├── schema.ts    # Drizzle database schema
│   └── routes.ts    # API route definitions with Zod schemas
└── migrations/      # Database migration files
```

### Build System
- **Development**: `tsx` for running TypeScript directly
- **Production Build**: Custom build script using esbuild for server and Vite for client
- **Output**: Server bundles to `dist/index.cjs`, client builds to `dist/public`

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connection via `DATABASE_URL` environment variable
- **Drizzle ORM**: Type-safe database queries and schema management

### Third-Party Services
- None currently configured, but the build script includes allowlist for potential integrations:
  - Stripe (payments)
  - OpenAI / Google Generative AI
  - Nodemailer (email)
  - Passport (authentication)

### Key npm Packages
- **UI**: Radix UI primitives, shadcn/ui components, Lucide icons
- **Animation**: Framer Motion, Embla Carousel
- **Validation**: Zod, drizzle-zod for schema-to-validation conversion
- **Utilities**: clsx, tailwind-merge, date-fns