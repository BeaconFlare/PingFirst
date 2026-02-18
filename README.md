# PingFirst

**Send a ping. Start a spark.**

PingFirst (PingFlirt) is a web-based chat-first dating platform where users browse profiles and chat in real time. Built with Next.js and TypeScript.

## Features

- **Authentication** — Sign up, login, and user sessions
- **Profile browsing** — Discover profiles with photos, bios, and online status
- **Profile detail** — View full profile and start a conversation
- **Conversations** — Chat interface (UI ready for real-time backend)
- **Responsive UI** — Tailwind CSS, light/dark-friendly layout

## Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- [React 18](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm (or yarn / pnpm)

### Install

```bash
git clone https://github.com/ronak4u/PingFirst.git
cd PingFirst
npm install
```

### Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

## Project Structure

```
src/
├── app/
│   ├── (auth)/          # Login, register
│   ├── (main)/          # Dashboard, profiles, conversations
│   ├── layout.tsx
│   ├── page.tsx         # Home / profile listing
│   └── globals.css
├── components/
│   ├── ImageLightbox.tsx
│   └── ProfilesSection.tsx
```

## License

Private — All rights reserved.
