# Instagaram

Instagram-inspired social media prototype built with React and Vite.

## Run

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

## Features

- Responsive desktop sidebar and mobile bottom navigation
- Mock feed, stories, comments, likes, saves, direct messages, and sharing
- Local persistence with `localStorage`
- Seed data works immediately on first launch
- Toast notifications and loading/empty states

## Backend integration

Replace the mock state and `localStorage` calls with your preferred API later. Recommended boundaries:

- Auth and users: Supabase Auth / Firebase Auth / REST API
- Posts, stories, comments, chats: REST or GraphQL
- Realtime messages and typing: WebSockets or Supabase Realtime
- Images and videos: Supabase Storage / Firebase Storage / S3
- Live streaming: WebRTC peer-to-peer for small rooms, or HLS/RTMP + WebSocket chat for public broadcasts
