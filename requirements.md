complete **PingFlirt Requirements Document** in clean Markdown format 👇

You can directly use this as `README.md` or `PRD.md`.

---

```md
# PingFlirt – Product Requirements Document (Phase 1)

## Tagline
**Send a ping. Start a spark.**

---

# 1. Product Overview

PingFlirt is a web-based chat-first dating platform where users browse profiles and chat in real time.

- No explicit content
- Free daily credit-based chat
- Real human operators reply from admin panel
- Simulated online presence
- Permanent chat history

---

# 2. Core Concept

Users:
- Browse bot profiles
- Chat in real time
- Send “Wynk” (😉) interaction
- Receive 100 daily credits

Operators:
- Reply live to users
- Manage multiple chats simultaneously
- Manually close chats

Admin:
- Manage users
- Manage bot profiles
- Monitor chats

---

# 3. User Side Requirements

## 3.1 Authentication

### Signup
- Name (required)
- Unique username (required)
- Password (required)
- Email (optional)

### Login
- Username + Password

No email verification required in Phase 1.

---

## 3.2 Bot Listing Page

Each profile card displays:
- Profile image
- Name
- Short bio
- Online / Offline indicator

### Online Logic
- 50% of active profiles randomly show online on listing page
- Online status is simulated (not tied to operator availability)

---

## 3.3 Bot Detail Page

Displays:
- Profile image
- Name
- Age
- Bio
- Interests
- Online status

### Buttons

#### Chat
- Opens chat window

#### Wynk
- Deducts 10 credits
- Sends predefined message:
```

😉

```

---

# 4. Chat System

## 4.1 General Rules

- Real-time messaging (WebSocket-based)
- Permanent chat history
- One chat per user per bot
- Chat reopens automatically if closed

---

## 4.2 Credit System

- 100 credits daily
- 10 characters = 1 credit
- Wynk = 10 credits
- Bot replies are free

### Credit Calculation

```

credits_used = ceil(character_count / 10)

```

If insufficient credits:
- Block sending
- Show message:
  "You’ve used today’s sparks ✨ Come back tomorrow."

---

## 4.3 Daily Reset

Cron job resets credits:

If:
```

current_date > last_credit_reset

```

Then:
- credits = 100
- update last_credit_reset

---

## 4.4 Typing Indicator

When operator types:
- Emit `operator_typing` event
- User sees:
  "Bot is typing..."

Auto-clear after:
- Message sent
- 10 seconds inactivity

---

## 4.5 Offline Handling

If no operator replies recently:

Display:
> "Currently offline. Replies may take some time."

User can still send messages.

Bot shows online if:
- Operator replied within last 5 minutes

---

# 5. Operator Panel

## 5.1 Operator Capabilities

- Login separately from admin
- View all chats
- Multiple operators can open same chat
- Unlimited simultaneous chats
- Manually close chats
- View full chat history
- View user’s past chats with other bots

---

## 5.2 Chat Sections

Sidebar sections:
- New Chats (status = new)
- Active Chats (status = active)
- Closed Chats (status = closed)

---

## 5.3 Chat Close Behavior

When operator closes chat:
```

status = closed

```

If user sends new message:
```

status = active

```

History remains permanent.

---

# 6. Admin Panel

## 6.1 User Management

Admin can:
- View all users
- Search users
- View user details
- View full chat history
- Ban / Unban users
- Reset credits manually

---

## 6.2 Bot Management

Admin can:
- Create bot manually
- Edit bot
- Activate / Deactivate bot
- Upload profile image
- Bulk generate profiles using AI (bio, interests, etc.)

AI is only used for profile generation, not chat replies.

---

# 7. Database Structure

## users
- id
- name
- username (unique)
- password
- email (nullable)
- credits
- last_credit_reset
- created_at

---

## operators
- id
- name
- email
- password
- is_active
- created_at

---

## bots
- id
- name
- age
- bio
- interests
- image
- is_active
- created_at

---

## chats
- id
- user_id (index)
- bot_id (index)
- status (new, active, closed)
- last_message_at (index)
- created_at

Unique constraint:
```

(user_id, bot_id)

```

---

## messages
- id
- chat_id (index)
- sender_type (user/operator)
- sender_id (nullable)
- message
- credits_deducted
- created_at (index)

Index:
```

(chat_id, created_at)

```

---

# 8. Real-Time Architecture

- Laravel backend
- Redis for:
  - Presence
  - Chat events
  - Typing indicators
- Laravel WebSockets or Pusher

Channels:
- `chat.{chat_id}`
- `operator.global`

Events:
- MessageSent
- OperatorTyping
- ChatClosed
- ChatReopened

---

# 9. Online Presence Strategy

### Listing Page
- Randomly show 50% of active bots as online

### Chat Page
Bot shows online if:
- Operator replied within last 5 minutes

Otherwise:
- Show offline message but allow sending

---

# 10. Safety & Moderation

- No explicit content allowed
- Admin can monitor chats
- Admin can ban users
- Future: content filtering layer

---

# 11. MVP Scope (Phase 1)

Included:
- User authentication
- Bot listing
- Real-time chat
- Credit deduction
- Daily reset
- Operator panel
- Admin panel
- AI profile generation

Excluded:
- Payments
- Email verification
- AI auto-replies
- Performance metrics
- Mobile app

---

# 12. Branding

Product Name: **PingFlirt**

Tagline:
**Send a ping. Start a spark.**

Core Offering:
- Free daily chat
- Real-time conversations
- Credit-based interaction
- Simulated presence model
```
