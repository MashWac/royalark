# Royal Ark Website

## Overview

Royal Ark is a professional agricultural export company website specializing in Kenyan agricultural products. The platform serves as a B2B marketplace showcasing premium products including coffee, cereals, and sugar, while providing comprehensive export services and farm advisory solutions. The website emphasizes trust, credibility, and professional presentation of agricultural products to international buyers.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast hot module replacement
- Wouter for lightweight client-side routing
- Path aliases configured for clean imports (`@/`, `@shared/`, `@assets/`)

**UI Component System**
- Shadcn UI components (New York style variant) with Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Component library includes 30+ pre-built components (buttons, cards, forms, dialogs, etc.)
- Design system based on agricultural export platform patterns prioritizing trust and credibility

**State Management & Data Fetching**
- TanStack Query (React Query) for server state management and caching
- Custom query client with disabled automatic refetching for controlled data flow
- React Hook Form with Zod resolvers for type-safe form validation
- Toast notifications for user feedback

**Styling & Design**
- Custom color palette using HSL CSS variables with light/dark mode support
- Typography: Inter font family for headings and body, DM Serif Display for accent text
- Responsive grid system with mobile-first breakpoints
- Spacing primitives based on Tailwind's 4px increment scale
- Custom shadow and elevation system for depth

### Backend Architecture

**Server Framework**
- Express.js as the HTTP server framework
- Node.js runtime with ES modules
- Separate development and production entry points for optimized builds
- Request logging middleware with timestamp formatting

**Development vs Production**
- Development: Vite dev server integration with HMR and instant reloading
- Production: Static asset serving from compiled dist directory
- ESBuild for fast server-side bundling in production builds

**API Structure**
- Route registration system in `server/routes.ts`
- All API routes prefixed with `/api`
- Storage abstraction layer for data persistence operations
- HTTP server creation tied to route registration

### Data Storage Solutions

**Database Configuration**
- Drizzle ORM configured for PostgreSQL dialect
- Database schema defined in `shared/schema.ts` with Zod validation
- Connection via `@neondatabase/serverless` for serverless PostgreSQL
- Environment variable `DATABASE_URL` required for database connection
- Migration files stored in `./migrations` directory

**Storage Layer Abstraction**
- `IStorage` interface for storage operations
- `MemStorage` in-memory implementation (placeholder for development)
- Designed to be swapped with Drizzle-based implementation for production persistence

### Authentication & Authorization

Not currently implemented. The architecture suggests session-based authentication could be added via:
- `connect-pg-simple` package (already installed) for PostgreSQL session storage
- Express session middleware integration
- User schema and authentication routes to be added to storage interface

### Design System Principles

**Visual Hierarchy**
- Professional, clean layouts inspired by Fair Trade and specialty export platforms
- Agricultural heritage subtly integrated through typography and imagery
- Product prominence with clear information architecture

**Component Patterns**
- Fixed navigation header with scroll-based transparency transition
- Mobile-responsive with hamburger menu and full-screen overlay
- Card-based content presentation for products and services
- Form components with validation and error handling

**Typography Scale**
- H1: 48-60px (hero statements)
- H2: 30-36px (section headers)
- H3: 20-24px (subsections)
- Body Large: 18px (introductory text)
- Body: 16px (standard content)
- Small: 14px (captions/metadata)

**Layout System**
- Container max-width: 1280px (max-w-7xl)
- Section padding: 64-96px vertical, 16-32px horizontal
- Grid columns: 1/2/3 column responsive layouts
- Consistent gap spacing: 24-32px between major elements

## External Dependencies

### UI & Component Libraries
- Radix UI primitives (accordion, dialog, dropdown, popover, select, tabs, toast, etc.)
- Embla Carousel for image/content carousels
- Lucide React for iconography
- React Icons (Simple Icons) for brand logos
- CMDK for command palette functionality

### Form & Validation
- React Hook Form for form state management
- Zod for schema validation
- @hookform/resolvers for integration between libraries
- Drizzle-Zod for database schema validation

### Styling
- Tailwind CSS with PostCSS and Autoprefixer
- Class Variance Authority (CVA) for component variant management
- clsx and tailwind-merge for conditional class handling
- Custom CSS variables for theme tokens

### Data & State
- TanStack React Query for async state and caching
- Date-fns for date manipulation

### Database & ORM
- Drizzle ORM for type-safe database queries
- Drizzle Kit for schema migrations
- Neon Database serverless driver for PostgreSQL

### Development Tools
- TypeScript for type checking
- Vite plugins: runtime error overlay, cartographer (Replit), dev banner (Replit)
- TSX for TypeScript execution in development

### Build & Deployment
- ESBuild for production server bundling
- Vite for client-side bundling and optimization
- Express for static file serving in production