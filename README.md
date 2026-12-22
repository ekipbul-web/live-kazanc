# Live Kazanç
Multi-user creator analytics dashboard for TikTok LIVE.

## Implemented foundation
- Responsive creator dashboard and account UI.
- Email/password registration and login using scrypt password hashes and opaque server-side sessions in HttpOnly cookies.
- Neon Postgres schema for users, sessions, TikTok accounts, live sessions, gift events, payout estimates and audit logs.
- TikTok Login Kit authorization-code OAuth scaffold with encrypted token storage.
- Per-user dashboard endpoint, admin-only overview endpoint and signed-secret gift ingestion endpoint.
- Vercel serverless API routes.

## Required Vercel environment variables
Set in Project Settings for Production, Preview and Development:
- DATABASE_URL: Neon pooled connection string.
- APP_SESSION_SECRET: long random secret.
- APP_ENCRYPTION_KEY: a different long random secret for AES-256-GCM token encryption.
- LIVE_EVENT_SECRET: independent random secret for trusted server-side event ingestion.
- TIKTOK_CLIENT_KEY and TIKTOK_CLIENT_SECRET: from an approved TikTok for Developers app with Login Kit.
- TIKTOK_REDIRECT_URI: exactly the callback URL registered in TikTok, normally https://live-kazanc.vercel.app/api/tiktok/callback.

Never commit secrets. Rotate any credential accidentally exposed.

## Neon
Project: live-kazanc, AWS eu-central-1, database: live_kazanc. Initial schema applied to the Neon project. SQL is also stored in db/schema.sql.

## TikTok limitation
Login Kit OAuth links an identity and the scopes approved for the app. It does **not** grant general access to TikTok LIVE gift events, viewer counts, Diamonds or creator payout statements. The LIVE event ingestion endpoint is an internal adapter boundary, not connected to TikTok. Verify any third-party event source for legality, TikTok terms compliance, reliability and security before connecting it. No gift or payout data is fabricated.

## Trusted gift event adapter
POST /api/live-event with x-live-event-secret and JSON fields userId, liveSessionId, senderId, senderName, giftId, giftName, repeatCount, coinValue, eventKey. Only trusted server-side adapters should call it. Never put LIVE_EVENT_SECRET in browser code.

## Admin
/api/admin is read-only and only returns data for an account whose role is admin. New accounts are creators by default. Grant the first admin only after verifying the owner's account:
UPDATE app_users SET role='admin' WHERE email='verified-owner-email';

## Local run
npm install
vercel dev
