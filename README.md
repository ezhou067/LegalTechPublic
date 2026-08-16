# Closeline

Closeline is a demo/portfolio web app inspired by the category of online,
lawyer-guided real-estate closing platforms (e.g. Ownright). It lets a
client start a home purchase, sale, refinance, or title transfer, get
"matched" with a (simulated) lawyer, work through a checklist, upload and
e-sign documents, and message their assigned lawyer.

**This is not a real law firm and provides no real legal services.** All
lawyer/staff behavior (assignment, welcome messages, chat replies) is
simulated — there is only a single "client" account type, and mocked
lawyer responses are canned/keyword-based rather than from a real person.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- PostgreSQL via Prisma ORM (with the `@prisma/adapter-pg` driver adapter,
  required by Prisma 7)
- Cookie + DB-backed sessions (no third-party auth provider)
- Documents are stored on local disk under `storage/uploads` (not committed,
  not publicly served — downloads are streamed through an authenticated
  route that checks the requester owns the transaction)

## Getting started

### 1. Prerequisites

- Node.js 20+
- A running PostgreSQL instance

### 2. Configure environment

Copy `.env.example` to `.env` and point `DATABASE_URL` at your Postgres
database:

```bash
cp .env.example .env
```

### 3. Install dependencies

```bash
npm install
```

### 4. Set up the database

```bash
npx prisma migrate dev
npx prisma db seed   # seeds a handful of mock "team member" (lawyer) profiles
```

### 5. Run the dev server

```bash
npm run dev
```

Visit http://localhost:3000, sign up for an account, and start a
transaction from the dashboard.

## Project structure

```
prisma/schema.prisma        Data model (users, transactions, milestones,
                             documents, signatures, messages, team members)
prisma/seed.ts               Seeds mock lawyer/team member profiles
src/lib/                     Auth, Prisma client, storage, and the
                             transaction/milestone/reply "business logic"
src/app/(auth)/               Login / signup
src/app/(app)/dashboard/      Transaction list + "start a transaction" wizard
src/app/(app)/transactions/[id]/
  page.tsx                    Overview + checklist
  documents/                  Upload, download, and simulated e-sign
  messages/                   Chat with the (mocked) assigned lawyer
  team/                       Assigned lawyer's profile card
```

## Notes on scope

This is a single-role (client) MVP: there's no separate staff/lawyer
login — "lawyer" behavior (welcome messages, chat replies, checklist
setup) is simulated by the server when a transaction is created or a
message is sent. Extending this to a real two-sided app would mean adding
a staff role/dashboard and replacing the canned replies with real actions
taken by that role.
