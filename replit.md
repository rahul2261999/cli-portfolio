# Terminal Portfolio Website

## Overview

A single-page portfolio website designed as an interactive terminal emulator. The application presents a software engineer's resume and portfolio information through a command-line interface, featuring smooth typing animations and a modern terminal aesthetic. Users interact with the portfolio by typing commands (like `bio`, `experience`, `skills`, etc.) to explore different sections, mimicking a real bash terminal experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework:** React with TypeScript using Vite as the build tool and development server.

**Routing:** Wouter for lightweight client-side routing with a simple route structure (home page and 404 fallback).

**State Management:** React hooks for local component state. The Terminal component manages command history, input state, typing animations, and boot sequence states using useState and useRef hooks.

**UI Component Library:** Shadcn UI (New York style) with Radix UI primitives for accessible component foundations. The design system uses Tailwind CSS with custom terminal-themed color variables.

**Design System:**
- **Typography:** Monospace fonts (JetBrains Mono, Fira Code) for authentic terminal appearance
- **Color Scheme:** Dark terminal theme with customizable green/amber text variants, defined through CSS custom properties
- **Spacing:** Tailwind's utility-based spacing system with consistent units (2, 4, 6, 8)
- **Layout:** Responsive design with mobile and desktop breakpoints

**Terminal Emulation:**
- Command registry system (`commandRegistry.ts`) that maps command names to execution functions
- Structured command output with multiple content types (text, link, error, header, subheader)
- History management with arrow key navigation
- Boot sequence animation with ASCII art branding
- Auto-scrolling to latest output

**Data Architecture:** Static portfolio data stored in `terminalData.ts` containing personal information, experience, skills, education, and achievements. The command system pulls from this centralized data source.

### Backend Architecture

**Server Framework:** Express.js with TypeScript running on Node.js.

**Development Environment:** 
- Development mode uses Vite's middleware mode for HMR (Hot Module Replacement)
- Production mode serves pre-built static files from the dist directory
- HTTP server created separately to support potential WebSocket upgrades

**Build Process:** Custom build script using esbuild for server bundling and Vite for client bundling. Server dependencies are selectively bundled (allowlist approach) to reduce filesystem syscalls and improve cold start performance.

**Routing Strategy:** 
- API routes prefixed with `/api` (currently empty, ready for future backend features)
- Catch-all route serves the React SPA for client-side routing
- Fallback to index.html for unmatched routes

**Storage Interface:** Abstracted storage layer with in-memory implementation (`MemStorage`). The interface defines CRUD operations for user management, designed to be swappable with database implementations.

### Data Storage Solutions

**Current Implementation:** In-memory storage using JavaScript Maps for user data. This is a development/placeholder implementation.

**Database Schema:** Drizzle ORM configured with PostgreSQL dialect. User table schema defined with UUID primary keys, username (unique), and password fields.

**Migration System:** Drizzle Kit configured for schema migrations with output directory at `./migrations`.

**Design Decision:** The storage interface pattern allows switching from in-memory to PostgreSQL without changing application logic. The schema is defined but database connection depends on `DATABASE_URL` environment variable being set.

### Authentication and Authorization

**Placeholder Implementation:** User schema exists with username/password fields, but no authentication routes or middleware are currently implemented. The storage interface includes methods for user creation and retrieval by username/ID, suggesting future authentication features.

**Design Consideration:** The current application is a public portfolio with no authentication requirements. The user schema appears to be scaffolding for potential future features (admin panel, blog, contact form with spam protection, etc.).

### External Dependencies

**UI Component Libraries:**
- Radix UI primitives (accordion, dialog, dropdown-menu, etc.) for accessible components
- Shadcn UI components built on top of Radix
- Lucide React for icons
- CMDK for command palette components (though not currently used in terminal interface)

**Styling and Theming:**
- Tailwind CSS for utility-first styling
- PostCSS with Autoprefixer
- Class Variance Authority for component variant management
- Custom CSS variables for terminal color theming

**Data Handling:**
- Drizzle ORM for database operations
- Drizzle Zod for schema validation
- Zod for runtime type validation
- @neondatabase/serverless for PostgreSQL connectivity (Neon-compatible)

**State and Data Fetching:**
- TanStack Query (React Query) for server state management and caching (configured but not actively used since no API endpoints exist)

**Development Tools:**
- Replit-specific plugins for development experience (cartographer, dev banner, runtime error modal)
- TypeScript for type safety
- ESBuild for fast bundling

**Fonts:** Google Fonts API for JetBrains Mono and Fira Code monospace typefaces.

**Session Management:** Dependencies include express-session, connect-pg-simple, and memorystore, suggesting preparation for session-based authentication, though not currently implemented.