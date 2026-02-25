# PingFirst Admin Panel Setup

## Prerequisites

- Node.js 18+
- npm (or yarn / pnpm)

## Setup Steps

### 1. Fix permissions (if needed)

If you see `EACCES` errors when running `npm install`, fix node_modules ownership:

```bash
sudo chown -R $USER:$USER node_modules
# Or if node_modules doesn't exist yet:
sudo chown -R $USER:$USER .
```

### 2. Install dependencies

```bash
cd PingFirst
npm install
```

### 3. Environment variables

Copy `.env.example` to `.env` (or use the existing `.env`):

```bash
cp .env.example .env
```

Edit `.env` and ensure:
- `DATABASE_URL="file:./dev.db"` for SQLite (default)
- `ADMIN_SESSION_SECRET` is set to a 32+ character secret

### 4. Initialize database

```bash
npm run db:push
# Or for migrations:
npm run db:migrate
```

### 5. Seed the database

```bash
npm run db:seed
```

This creates:
- Admin user: `admin@pingflirt.com` / `admin123`
- 8 sample bot profiles

### 6. Run the development server

```bash
npm run dev
```

## Access

- **Main app**: http://localhost:3000
- **Admin panel**: http://localhost:3000/admin/login

Login with `admin@pingflirt.com` / `admin123` (or your custom credentials from `ADMIN_EMAIL` / `ADMIN_PASSWORD` env vars).
