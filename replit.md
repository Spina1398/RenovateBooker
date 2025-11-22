# Home Renovation Appointment Booking Website

## Overview

This is a home renovation appointment booking website built with a modern React frontend and Express backend. The application allows potential clients to browse renovation services, view portfolio work, and schedule free consultations through an interactive booking system. The design is inspired by Airbnb's trust-building patterns and focuses on credibility through visual portfolio showcases and streamlined appointment scheduling.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **Framework:** React 18 with TypeScript
- **Build Tool:** Vite for fast development and optimized production builds
- **Routing:** Wouter for lightweight client-side routing
- **UI Components:** shadcn/ui (Radix UI primitives) with the "new-york" style preset
- **Styling:** Tailwind CSS with custom design tokens and CSS variables for theming
- **State Management:** TanStack React Query for server state management
- **Form Handling:** React Hook Form with Zod validation via @hookform/resolvers

**Design System:**
- Custom color system using HSL values with CSS variables for easy theming
- Typography based on DM Sans/Inter fonts
- Responsive design with mobile-first approach (breakpoint at 768px)
- Elevation system using shadow utilities and hover/active states
- Spacing system based on Tailwind's default scale (2, 4, 6, 8, 12, 16, 20, 24)

**Component Structure:**
- Comprehensive UI component library in `client/src/components/ui/`
- Page components in `client/src/pages/`
- Shared utilities in `client/src/lib/`
- Custom hooks in `client/src/hooks/`

**Key Features:**
- Interactive calendar for appointment booking
- Service showcase grid
- Portfolio gallery with before/after images
- Form validation with real-time feedback
- Toast notifications for user feedback
- Responsive navigation and mobile support

### Backend Architecture

**Technology Stack:**
- **Runtime:** Node.js with TypeScript
- **Framework:** Express.js
- **Database ORM:** Drizzle ORM with PostgreSQL dialect
- **Session Storage:** connect-pg-simple for PostgreSQL-backed sessions
- **Validation:** Zod schemas shared between frontend and backend

**Server Structure:**
- **Development Mode:** Uses Vite middleware for HMR and SSR-like template injection
- **Production Mode:** Serves pre-built static files from `dist/public`
- **API Routes:** RESTful endpoints under `/api` prefix
- **Storage Layer:** Abstract storage interface (`IStorage`) with in-memory implementation for development

**Request Flow:**
1. API requests are routed through `/api/*` endpoints
2. Request bodies are validated using shared Zod schemas
3. Business logic checks (e.g., time slot conflicts) are performed
4. Data is persisted through the storage interface
5. Responses are returned with appropriate HTTP status codes

**Error Handling:**
- Zod validation errors are converted to user-friendly messages via zod-validation-error
- HTTP status codes follow REST conventions (201 for creation, 400 for validation errors, 404 for not found, 500 for server errors)
- Request/response logging with timestamps in development mode

### Data Models

**User Schema:**
- ID (UUID, auto-generated)
- Username (unique, required)
- Password (required, hashed in production scenarios)

**Appointment Schema:**
- ID (UUID, auto-generated)
- Customer Information: name, email, phone, address
- Service Details: serviceType, projectDetails
- Scheduling: preferredDate, preferredTime
- Status: defaults to "pending"
- Timestamps: createdAt (auto-generated)

**Validation Strategy:**
- Schema definitions in `shared/schema.ts` are the single source of truth
- `insertAppointmentSchema` enforces minimum lengths and format validation
- Time slot conflict detection prevents double-booking
- Email and phone format validation using Zod's built-in validators

### Build and Deployment

**Development Workflow:**
- `npm run dev` starts Vite dev server with HMR and Express backend
- Hot module replacement for instant feedback during development
- TypeScript compilation checking with `npm run check`

**Production Build:**
- `npm run build` creates optimized client bundle and bundles server code
- Client assets are built to `dist/public`
- Server is bundled as a single ESM file in `dist/index.js`
- `npm start` runs the production server

**Database Management:**
- `npm run db:push` synchronizes Drizzle schema with PostgreSQL database
- Migrations stored in `migrations/` directory
- Database credentials via `DATABASE_URL` environment variable

## External Dependencies

### Database
- **PostgreSQL:** Primary database (configured via Drizzle but not actively used in current in-memory implementation)
- **Neon Database:** Serverless PostgreSQL provider (@neondatabase/serverless)
- Database connection string required in `DATABASE_URL` environment variable

### UI Framework
- **Radix UI:** Comprehensive set of accessible component primitives for alerts, dialogs, dropdowns, popovers, navigation, form controls, and more
- **shadcn/ui:** Pre-styled components built on Radix UI following the "new-york" design style

### Date and Time Utilities
- **date-fns:** Date manipulation and formatting library for appointment scheduling

### Form and Validation
- **React Hook Form:** Performant form state management
- **Zod:** TypeScript-first schema validation
- **zod-validation-error:** Converts Zod errors to human-readable messages

### Development Tools
- **Vite Plugins:** Replit-specific plugins for error overlays, cartographer, and dev banner
- **ESBuild:** Fast JavaScript bundler for production server code

### Asset Management
- Static images stored in `attached_assets/generated_images/` directory
- Images include hero shots, before/after portfolio examples, and client testimonials
- Assets are aliased via `@assets` path for easy imports

## Recent Changes

### Completed Features (November 2025)
1. **PostgreSQL Database Migration** - Migrated from in-memory storage to persistent PostgreSQL database using Neon
2. **Admin Dashboard** (/admin) - Full appointment management interface with client details, status badges, and navigation
3. **Appointment Confirmation Page** (/confirmation) - Dedicated post-booking confirmation with sessionStorage handoff and Google Calendar integration

### Email Notifications (In Progress)
- **Note**: User dismissed Resend integration setup. Email functionality will need to be implemented with manual SMTP configuration or alternative email service API keys stored as secrets.
- Future implementation should use environment variables for email service credentials (SMTP_HOST, SMTP_PORT, EMAIL_API_KEY, etc.)
- Consider implementing email templates for appointment confirmations and admin notifications