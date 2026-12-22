# MK Freedom Financial

Website for **Montoya Kim, CFA**, Owner & Financial Advisor at MK Freedom Financial (Southborough, MA).

| Part      | Stack                                                  | Folder      |
|-----------|--------------------------------------------------------|-------------|
| Frontend  | React 19, TypeScript, Vite, React Router               | `frontend/` |
| Backend   | NestJS 11, Sequelize (sequelize-typescript), SQLite    | `backend/`  |

Pages: Home, About, Services, Contact. The contact form posts to `POST /api/contact`. Each message is
saved to the `contact_messages` table and emailed to `MAIL_TO` through Gmail SMTP.

## Requirements

- Node.js 20 or newer (`winget install --id OpenJS.NodeJS.LTS -e`)

## Setup

```bash
cd backend
npm install
cp .env.example .env      # then fill in SMTP_PASS (see below)
npm run db:migrate        # creates data/mkff.sqlite
npm run start:dev         # http://localhost:3000/api
```

```bash
cd frontend
npm install
npm run dev               # http://localhost:5173 (proxies /api to the backend)
```

### Contact form email

Gmail only accepts an **app password** over SMTP:

1. Turn on 2-Step Verification for the Google account.
2. Google Account → Security → App passwords → create one.
3. Put it in `backend/.env` as `SMTP_PASS`. Never commit `.env`.

If `SMTP_PASS` is empty, messages are still saved to the database. The backend logs a warning that
email is off.

### Database migrations

The schema is managed only by migrations in `backend/db/migrations` (the app never auto-syncs).

```bash
npm run db:migrate                       # apply
npm run db:migrate:undo                  # roll back the last one
npm run db:migration:generate add-thing  # new migration file
```

## Editing content

All site copy (bio, career, services, credentials and disclosures) lives in
`frontend/src/content.ts`.

## Before going live

Websites for registered representatives usually have to be approved by the broker-dealer's
compliance team (FINRA Rule 2210) before they're published. Have LPL / Prudential compliance review
the copy and the disclosures in `content.ts`.
