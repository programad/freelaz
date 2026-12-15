# 🇧🇷 Freelaz

A modern, intelligent rate calculator for Brazilian freelancers working with international clients. Built as a monorepo with React frontend and Cloudflare Workers API.

## 🏗️ Project Structure

```
freelaz/
├── apps/
│   ├── web/          # React + Vite frontend
│   └── api/          # Hono + Cloudflare Workers API
├── packages/
│   ├── shared/       # Shared types and utilities
│   └── config/       # Shared configurations (future)
└── scripts/
    └── sync-env.js   # Environment synchronization
```

## 🚀 Quick Start

### Prerequisites

- Node.js 26.15.0 (run `nvm use`)
- pnpm 12.29.0

### Setup

1. **Clone and install dependencies:**

   ```bash
   git clone <repository-url>
   cd freelaz
   pnpm install --frozen-lockfile
   ```

2. **Set up environment variables:**

   ```bash
   # Copy the example file
   cp .env.example .env

   # Edit .env with your values
   # At minimum, set VITE_ANALYTICS_ID if you want Google Analytics

   # Sync environment files to apps
   pnpm run sync-env
   ```

3. **Build shared packages:**

   ```bash
   pnpm --filter @freelaz/shared run build
   ```

4. **Start development:**

   ```bash
   # Start both API and web app
   pnpm run dev:all

   # Or start individually:
   pnpm run dev:api    # API at http://localhost:8787
   pnpm run dev        # Web app at http://localhost:5173
   ```

## 🔧 Environment Variables

The project uses a centralized environment management system:

### Root `.env` file:

- Contains all environment variables
- Synced to individual apps using `pnpm run sync-env`

### App-specific files (auto-generated):

- **Web app** (`apps/web/.env`): Only `VITE_` prefixed variables
- **API** (`apps/api/.dev.vars`): Non-VITE, non-analytics variables

### Required Variables:

```bash
# Web App (optional but recommended)
VITE_ANALYTICS_ID=G-XXXXXXXXXX      # Google Analytics 4 ID
VITE_API_URL=http://localhost:8787   # API URL for development

# API
API_BASE_URL=http://localhost:8787   # Internal API base URL

# Deployment (for production)
CLOUDFLARE_ACCOUNT_ID=your-account-id
CLOUDFLARE_API_TOKEN=your-api-token
```

## 📦 Available Scripts

### Root level:

- `pnpm run dev` - Start web app
- `pnpm run dev:api` - Start API
- `pnpm run dev:all` - Start both API and web app
- `pnpm run build` - Build web app
- `pnpm run sync-env` - Sync environment variables
- `pnpm run type-check` - Type check all workspaces

### Web app (`apps/web`):

- `pnpm --filter @freelaz/web run dev`
- `pnpm --filter @freelaz/web run build`
- `pnpm --filter @freelaz/web run preview`

### API (`apps/api`):

- `pnpm --filter @freelaz/api run dev`
- `pnpm --filter @freelaz/api run build`
- `pnpm --filter @freelaz/api run deploy`

## 🌐 Deployment

### Web App (Cloudflare Pages):

Run these commands manually when a deployment is authorized. Build `@freelaz/shared` first.

```bash
pnpm --filter @freelaz/web run build
pnpm run deploy:web  # Deploys to freelaz-web project
```

### API (Cloudflare Workers):

Run this command manually when a deployment is authorized.

```bash
pnpm run deploy:api  # Deploys to freelaz-api worker
```

## 🏛️ Architecture

### Frontend (React + Vite)

- Modern React 18 with TypeScript
- Tailwind CSS for styling
- Responsive design
- Google Analytics integration
- PWA ready

### Backend (Hono + Cloudflare Workers)

- Serverless API with Hono framework
- TypeScript throughout
- CORS enabled
- Future: D1 database integration

### Shared Package

- Common types and interfaces
- Utility functions
- Data constants (states, professions)
- Centralized business logic

## 🔄 Environment Sync System

The `sync-env.js` script automatically:

1. **Web App**: Syncs only `VITE_` prefixed variables to `apps/web/.env`
2. **API**: Syncs non-VITE, non-analytics variables to `apps/api/.dev.vars`
3. **Excludes**: Cloudflare deployment variables (handled by `wrangler.toml`)

Run `pnpm run sync-env` after updating the root `.env` file.

## 🧪 Development

### Type Checking

```bash
pnpm run type-check  # All workspaces
pnpm --filter @freelaz/web run type-check  # Web only
pnpm --filter @freelaz/api run type-check  # API only
```

### Building

```bash
pnpm --filter @freelaz/shared run build  # Build shared package first
pnpm --filter @freelaz/web run build         # Build web app
pnpm --filter @freelaz/api run build         # Build API
```

## 📝 Notes

- The API uses `.dev.vars` for Cloudflare Workers local development
- Web app requires `VITE_` prefix for client-side environment variables
- Shared package must be built before other packages can use it
- All TypeScript configurations extend from workspace-specific configs

## 🤝 Contributing

1. Make sure all type checks pass: `pnpm run type-check`
2. Build shared package after changes: `pnpm --filter @freelaz/shared run build`
3. Sync environment variables: `pnpm run sync-env`
4. Test both web and API: `pnpm run dev:all`

## 📄 License

MIT License - see LICENSE file for details.

API Cloudflare packaging can be validated locally with
`pnpm --filter @freelaz/api run deploy:check`. To check a named environment,
build with `pnpm --filter @freelaz/api exec vite build --mode staging` and dry-run
with `pnpm --filter @freelaz/api exec cf deploy --prebuilt --mode staging --dry-run`.
Use `release` in both commands to select the prior Wrangler production environment.
