# DomenDomen - Gaming Review Website

## Overview

DomenDomen is a comprehensive Steam game review website built as a full-stack application. The platform provides in-depth game reviews, community feedback, gaming news, guides, and analysis for Steam games including War Thunder, The Messenger, SUPERVIVE, and Stronghold Crusader. The application features age verification, responsible gaming practices, and GDPR compliance with a modern gaming-focused UI.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing with page-based architecture
- **UI Framework**: shadcn/ui components built on Radix UI primitives with Tailwind CSS
- **State Management**: TanStack React Query for server state management
- **Styling**: Tailwind CSS with custom gaming-themed color variables and dark mode support
- **Component Structure**: Modular component architecture with layout, UI, and page components

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API structure with `/api` prefix routing
- **Middleware**: Custom logging middleware for API requests with response tracking
- **Development**: Hot reload support with Vite integration in development mode

### Data Storage Solutions
- **Database**: PostgreSQL using Drizzle ORM for type-safe database operations
- **Database Provider**: Neon Database serverless PostgreSQL
- **Schema Management**: Drizzle migrations in `./migrations` directory
- **Local Development**: In-memory storage implementation for rapid prototyping
- **Data Layer**: Repository pattern with storage interface abstraction

### Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL session store
- **Age Verification**: Client-side age verification modal with localStorage persistence
- **User Schema**: Basic user model with username/password fields and UUID primary keys

### External Dependencies
- **Database**: Neon Database (@neondatabase/serverless) for production PostgreSQL hosting
- **UI Components**: Radix UI primitives for accessible, unstyled components
- **Fonts**: Google Fonts (Inter, JetBrains Mono) for typography
- **Icons**: Font Awesome 6.4.0 for comprehensive icon library
- **Development Tools**: Replit-specific plugins for development environment integration
- **Form Handling**: React Hook Form with Zod validation for type-safe forms
- **Date Utilities**: date-fns for date manipulation and formatting

### Key Architectural Decisions

1. **Monorepo Structure**: Single repository with client, server, and shared code for simplified development
2. **Type Safety**: Full TypeScript implementation with shared schema types between client and server
3. **Modern Tooling**: Vite for fast development builds and ES modules throughout
4. **Responsive Design**: Mobile-first approach with Tailwind CSS breakpoints
5. **SEO Optimization**: Dynamic meta tag management with custom SEOHead component
6. **Responsible Gaming**: Built-in age verification and responsible gaming resources
7. **Performance**: Code splitting with page-based routing and optimized asset loading