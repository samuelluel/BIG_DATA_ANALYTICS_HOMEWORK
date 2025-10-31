# Piazza Coursework Backend (Express + MongoDB)

This project implements the coursework requirements for a Twitter‑like "Piazza" SaaS with JWT authentication and an OAuth2‑style token endpoint.

## Features
- Register users and issue OAuth2‑style `access_token` (JWT) via `/oauth/token`.
- Create posts under topics: `Politics`, `Health`, `Sport`, `Tech`.
- Expiry logic: posts become `Expired` after `expiresAt`.
- Interactions: like, dislike, comment (blocked after expiry; owner cannot like own post).
- Browse:
  - `/posts?topic=Tech&status=Live|Expired`
  - `/topics/:topic/most-active` (highest likes+dislikes among Live)
  - `/topics/:topic/expired` (history)

## Environment
Copy `.env.example` to `.env` and fill values:
- `MONGO_URI` – your MongoDB connection string
- `JWT_SECRET` – long random string
- OAuth client: `OAUTH_CLIENT_ID`, `OAUTH_CLIENT_SECRET`

## Core Endpoints (JSON)
- `POST /auth/register` → { name, email, password }
- `POST /oauth/token` → { grant_type: "password", client_id, client_secret, username, password }
- `GET /health`

Protected (Bearer token required):
- `POST /posts` → { title, topics[], body, expiresInMinutes }
- `GET /posts?topic=Tech&status=Live`
- `GET /posts/:id`
- `POST /posts/:id/like`
- `POST /posts/:id/dislike`
- `POST /posts/:id/comments` → { text }
- `GET /topics/:topic/most-active`
- `GET /topics/:topic/expired`

## Notes
- Keep `.env` out of version control.
- For testing, create users Olga, Nick, Mary, Nestor and follow TCs (1–20) from the brief.
- Report must **not** list Linux commands.
