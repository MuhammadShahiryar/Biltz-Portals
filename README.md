# Biltz Portal

[![CI](https://github.com/MuhammadShahiryar/Biltz-Portals/actions/workflows/ci.yml/badge.svg)](https://github.com/MuhammadShahiryar/Biltz-Portals/actions/workflows/ci.yml)

A full-stack portal for keeping track of your projects, built with [Blitz.js](https://blitzjs.com) on the Next.js App Router. People create an account, sign in, and manage their own projects.

![Projects page listing three projects with their status, next to a form for adding another](docs/projects.png)

## Features

- **Accounts:** sign up, sign in, edit your name and change your password
- **Projects:** add projects, move them between planned, active and completed, and delete them
- **Dashboard:** see how many projects are at each stage
- **Responsive and accessible:** works on phones, with labelled fields and errors that screen readers announce

![Dashboard with the number of planned, active and completed projects](docs/dashboard.png)

## Tech stack

| Area     | Tools                                           |
| -------- | ----------------------------------------------- |
| App      | Blitz.js 3, Next.js 15, React 19, TypeScript    |
| Data     | Prisma, MongoDB                                 |
| UI       | Tailwind CSS, Radix UI, React Hook Form         |
| Checking | Zod, Vitest, Playwright, ESLint, GitHub Actions |

## Security

- **Passwords** are hashed with Argon2id. Changing yours signs out your other devices.
- **Sessions** are stored in the database, with `httpOnly` cookies and CSRF tokens.
- **Login attempts** are limited to 10 per email address every 15 minutes.
- **Access checks** run on the server. Every project query is limited to its owner, and a test tries to change another user's project through the API.
- **Input** is validated on the server with the same Zod schemas the forms use.
- **Redirects** after login only go to pages on this site.

## Getting started

You need Node.js 22.12+ or 24, [pnpm](https://pnpm.io) 10, and a MongoDB replica set, which Prisma requires. A free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster works, or run one locally with Docker:

```sh
docker run -d --name biltz-mongo -p 127.0.0.1:27017:27017 mongo:7 --replSet rs0
docker exec biltz-mongo mongosh --eval "rs.initiate()"
```

Then set up the app:

```sh
pnpm install
cp .env.example .env   # fill in SESSION_SECRET_KEY
pnpm db:push           # create the collections and indexes
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command          | What it does                            |
| ---------------- | --------------------------------------- |
| `pnpm dev`       | Start the development server            |
| `pnpm build`     | Create a production build               |
| `pnpm start`     | Run the production build                |
| `pnpm test`      | Run the unit tests                      |
| `pnpm test:e2e`  | Run the browser tests                   |
| `pnpm typecheck` | Check the TypeScript types              |
| `pnpm lint`      | Run ESLint                              |
| `pnpm db:push`   | Apply the Prisma schema to the database |
| `pnpm studio`    | Browse the database with Prisma Studio  |

## Testing

Unit tests cover the validation and redirect rules. Browser tests cover the main user journeys against a production build and a temporary in-memory MongoDB, so they never touch your own data:

```sh
pnpm exec playwright install chromium   # first time only
pnpm build
pnpm test:e2e
```

GitHub Actions runs all the checks on every pull request.

## Project structure

```
components/            Shared UI components
db/                    Prisma schema and client
src/app/(auth)/        Login and signup
src/app/(dashboard)/   Dashboard, projects and settings
src/app/api/rpc/       Blitz RPC endpoint
src/app/users/         Current-user query and helper
tests/e2e/             Browser tests
```

Each feature keeps its pages, components, validation, queries and mutations together.

## What's next

- Password reset by email
- Editing a project's name and description
