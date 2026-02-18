# PingFlirt – Technical Specification

**Stack:** Next.js (no PHP).  
**Reference:** Product requirements in `requirements.md`.

---

## 1. Tech Stack

| Layer | Choice | Notes |
|-------|--------|--------|
| **Frontend** | Next.js 14+ (App Router), React, TypeScript | SSR/SSG where useful, client for chat |
| **API** | Next.js Route Handlers (App Router) or API Routes | REST + optional BFF pattern |
| **Database** | PostgreSQL | Via Prisma or Drizzle ORM |
| **Auth** | NextAuth.js (or Auth.js) | Credentials provider (username + password) |
| **Real-time** | Pusher, Ably, or Socket.io on Node | See §5 |
| **Cache / presence** | Redis (Upstash or self-hosted) | Presence, typing, rate limits |
| **File storage** | S3-compatible (e.g. Vercel Blob, AWS S3, Cloudflare R2) | Bot profile images |
| **Cron** | Vercel Cron or external (e.g. cron job hitting API) | Daily credit reset |
| **Hosting** | Vercel (recommended) or Node server | Next.js + serverless/edge |

---

## 2. Project Structure (High Level)

```
pingfirst/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/             # login, signup
│   │   ├── (main)/             # dashboard, listing, bot detail, chat
│   │   ├── api/                # REST API routes
│   │   ├── admin/              # Admin panel (protected)
│   │   ├── operator/           # Operator panel (protected)
│   │   └── layout.tsx
│   ├── components/
│   ├── lib/
│   │   ├── db/                 # Prisma/Drizzle client, queries
│   │   ├── auth.ts
│   │   ├── redis.ts
│   │   └── realtime.ts
│   └── types/
├── prisma/                     # or drizzle schema
├── public/
└── env.example
```

- **User app:** `(main)` – listing, bot detail, chat UI.  
- **Operator app:** `operator/*` – operator layout + chat management.  
- **Admin app:** `admin/*` – user/bot management, monitoring.

---

## 3. Database (PostgreSQL)

ORM: **Prisma** (or Drizzle). Same logical model as PRD, implemented in SQL.

### 3.1 Tables

- **users**  
  `id`, `name`, `username` (unique), `password` (hashed), `email` (nullable), `credits`, `last_credit_reset` (date), `banned_at` (nullable), `created_at`, `updated_at`.

- **operators**  
  `id`, `name`, `email`, `password` (hashed), `is_active`, `created_at`, `updated_at`.

- **bots**  
  `id`, `name`, `age`, `bio`, `interests` (JSON or text[]), `image` (URL or key), `is_active`, `created_at`, `updated_at`.

- **chats**  
  `id`, `user_id`, `bot_id`, `status` (`new` | `active` | `closed`), `last_message_at`, `created_at`, `updated_at`.  
  **Unique:** `(user_id, bot_id)`.

- **messages**  
  `id`, `chat_id`, `sender_type` (`user` | `operator`), `sender_id` (nullable), `message` (text), `credits_deducted` (int, default 0), `created_at`.  
  **Index:** `(chat_id, created_at)`.

- **sessions**  
  For NextAuth (or Auth.js): standard session table if using database adapter.

---

## 4. Authentication

- **Library:** NextAuth.js (Auth.js) with Credentials provider.
- **User login:** username + password (no email verification in Phase 1).
- **Signup:** name, username (unique), password; email optional. Hash passwords (e.g. bcrypt) before storing.
- **Separate operator login:**  
  - Either separate NextAuth provider/credentials for “operator” (e.g. `role` in session), or  
  - Separate route group `operator` with its own credential check (e.g. `operators` table lookup).  
  Same for **admin:** admin-only routes protected by role or dedicated admin auth.

Suggested session shape (for users):

- `user.id`, `user.name`, `user.username`, `user.role` (e.g. `user` | `operator` | `admin`).

Use middleware to guard:

- `/operator/*` → operator (or admin).
- `/admin/*` → admin only.

---

## 5. Real-Time (No PHP)

- **Option A – Pusher / Ably:**  
  - Next.js API route receives new message → publish to channel `chat.{chat_id}`.  
  - Client (and operator client) subscribe to same channel.  
  - Typing: publish `operator_typing` on `chat.{chat_id}` or `operator.global` as per PRD.  
  - No WebSocket server to run; use provider SDKs.

- **Option B – Socket.io (Node server):**  
  - Separate small Node server (or Next.js custom server) with Socket.io.  
  - Channels/rooms: `chat.{chat_id}`, `operator.global`.  
  - Events: `MessageSent`, `OperatorTyping`, `ChatClosed`, `ChatReopened`.  
  - Next.js API writes to DB and then emits via Socket.io (e.g. shared Redis adapter for multi-instance).

Recommendation for MVP: **Pusher or Ably** (simpler ops; no extra Node process).

---

## 6. Redis Usage

- **Presence:** Store “operator replied in last 5 minutes” per chat or bot (key TTL 5 min). Used to compute “online” on chat page.
- **Listing page “50% online”:** Either:  
  - Deterministic hash (e.g. `bot_id + date`) so 50% of active bots are “online” for the day, or  
  - Cache a random subset of active bot IDs with short TTL and treat those as online.
- **Typing:** Optional: store typing state in Redis with 10s TTL; API clears on message send; clients subscribe via real-time channel.
- **Rate limiting / abuse:** Optional: limit sends per user per chat per minute.

Use **Upstash Redis** if hosting on Vercel (serverless-friendly).

---

## 7. API Design (REST)

All under `/api/` (or versioned `/api/v1/`). Auth via session cookie (NextAuth).

### 7.1 Public / User

- `POST /api/auth/signup` – name, username, password, email?
- `POST /api/auth/login` – username, password (NextAuth handles if using credentials).
- `GET /api/bots` – list active bots (with optional “online” overlay from Redis).
- `GET /api/bots/[id]` – bot detail (for detail page).
- `GET /api/chats` – current user’s chats (list).
- `GET /api/chats/[id]` – single chat + messages (paginated).
- `POST /api/chats` – create or get existing chat (user_id, bot_id); return chat id.
- `POST /api/chats/[id]/messages` – send message (body: `message`); deduct credits (10 chars = 1 credit); broadcast via Pusher/Socket.
- `POST /api/chats/[id]/wynk` – deduct 10 credits, send “😉”, broadcast.
- `POST /api/chats/[id]/typing` – user typing (optional; for future).
- `GET /api/me` or `/api/user` – current user (credits, last_credit_reset, etc.).

### 7.2 Operator

- `GET /api/operator/chats` – all chats (query: status = new | active | closed).
- `GET /api/operator/chats/[id]` – chat + messages + user info (and user’s other chats if needed).
- `POST /api/operator/chats/[id]/messages` – send message as operator; emit MessageSent + clear typing.
- `POST /api/operator/chats/[id]/typing` – emit OperatorTyping (and persist to Redis with 10s TTL if needed).
- `POST /api/operator/chats/[id]/close` – set status = closed; emit ChatClosed.

### 7.3 Admin

- `GET /api/admin/users` – list users (search, pagination).
- `GET /api/admin/users/[id]` – user detail + chats.
- `POST /api/admin/users/[id]/ban`, `POST /api/admin/users/[id]/unban`.
- `POST /api/admin/users/[id]/reset-credits` – set credits = 100, update last_credit_reset.
- `GET /api/admin/bots` – list bots.
- `POST /api/admin/bots` – create bot (name, age, bio, interests, image).
- `PATCH /api/admin/bots/[id]` – edit, activate/deactivate.
- `POST /api/admin/bots/upload-image` – upload image; return URL/key.
- `POST /api/admin/bots/generate-profiles` – bulk AI profile generation (bio, interests); store in DB.

---

## 8. Credit & Daily Reset

- **Deduction:** In `POST /api/chats/[id]/messages` and `POST /api/chats/[id]/wynk`:  
  - Ensure `current_date > last_credit_reset` → reset to 100 and update `last_credit_reset`.  
  - Then: message length → `ceil(len/10)` credits; Wynk → 10. If insufficient credits, return 400 and message: *“You’ve used today’s sparks ✨ Come back tomorrow.”*
- **Cron:**  
  - **Vercel:** use `vercel.json` cron to hit e.g. `GET /api/cron/daily-credit-reset` (with secret header).  
  - Handler: for each user where `current_date > last_credit_reset`, set `credits = 100`, `last_credit_reset = today`.  
  - Alternatively run a small script (e.g. in CI or a separate worker) that calls the same logic.

---

## 9. File Storage (Bot Images)

- Upload in admin: `POST /api/admin/bots/upload-image` (multipart).
- Use Vercel Blob, or S3/R2 with presigned URLs or server-side upload.
- Store in `bots.image` the public URL or storage key.

---

## 10. AI Profile Generation (Admin)

- Single endpoint: e.g. `POST /api/admin/bots/generate-profiles` (body: count or list of names).
- Call external AI API (OpenAI, Anthropic, etc.) to generate bio + interests per bot.
- Create or update `bots` rows. No AI in chat replies in Phase 1.

---

## 11. Safety & Moderation

- **No explicit content:** Terms of use + future content filter (Phase 2).
- **Admin:** Can monitor chats (read-only in admin panel) and ban users (set `users.banned_at`).  
  - In API, reject requests from banned users (check in middleware or per-route).

---

## 12. Environment Variables

```env
# Database
DATABASE_URL=

# NextAuth
NEXTAUTH_URL=
NEXTAUTH_SECRET=

# Redis (e.g. Upstash)
REDIS_URL=

# Real-time (e.g. Pusher)
PUSHER_APP_ID=
PUSHER_KEY=
PUSHER_SECRET=
PUSHER_CLUSTER=

# Storage (e.g. Vercel Blob)
BLOB_READ_WRITE_TOKEN=

# Cron secret (for daily reset)
CRON_SECRET=

# AI (for profile generation)
OPENAI_API_KEY=
```

---

## 13. Deployment (Vercel)

- **Next.js:** Deploy as Vercel project; use serverless for API routes.
- **PostgreSQL:** Vercel Postgres, Neon, or Supabase.
- **Redis:** Upstash.
- **Cron:** `vercel.json`:

```json
{
  "crons": [{ "path": "/api/cron/daily-credit-reset", "schedule": "0 0 * * *" }]
}
```

- **Auth:** Set `NEXTAUTH_URL` to production URL.

---

## 14. Out of Scope (Phase 1)

- No PHP / Laravel.
- No payments, no email verification, no AI chat replies, no performance dashboard, no mobile app (web only).

---

This document is the single source of technical truth for the Next.js build. Product behavior remains as in `requirements.md`.
