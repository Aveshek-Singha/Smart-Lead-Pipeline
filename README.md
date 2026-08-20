# Smart Lead Pipeline

Mini CRM for a service company to add, score, assign, and move leads through a sales pipeline.

## What It Does

Smart Lead Pipeline lets an admin and sales users manage leads from Website, Facebook, Phone, and Other sources. Leads move through `New`, `Qualified`, `Proposal`, `Won`, and `Lost`; scores and dashboard metrics recalculate from the stored data.

## MVP Requirements Implemented

- [x] Auth with roles and Gmail/Nodemailer email confirmation
- [x] Lead CRUD with duplicate email handling and automatic Hot/Warm/Cold scoring
- [x] Assigned-lead pipeline with drag/drop and persistent stage changes
- [x] Dashboard metrics, lead search, and role-scoped visibility

## Demo Credentials

Run the seed script first.

| Role | Email | Password |
|---|---|---|
| Admin | `admin@example.com` | `Password123!` |
| Sales | `sales1@example.com` | `Password123!` |
| Sales | `sales2@example.com` | `Password123!` |

Seeded users are already email-confirmed.

## How to Run Locally

```bash
npm run install:all
```

Create `api/.env`:

```bash
MONGODB_URI=mongodb+srv://...
JWT_SECRET=replace-with-a-long-secret
CLIENT_URL=http://localhost:5173
GMAIL_USER=your-gmail-address@gmail.com
GMAIL_APP_PASSWORD=your-gmail-app-password
DNS_SERVERS=8.8.8.8,1.1.1.1
```

Seed demo data:

```bash
npm run seed
```

Start the API and client in two terminals:

```bash
npm run dev:api
npm run dev:client
```

Open `http://localhost:5173`.

## Environment Variables

| Variable | Required | Purpose |
|---|---|---|
| `MONGODB_URI` | Yes | MongoDB Atlas connection string |
| `JWT_SECRET` | Yes in production | Signs JWT access tokens |
| `CLIENT_URL` | Yes for email links | Frontend URL used in confirmation emails |
| `GMAIL_USER` | For email sending | Gmail SMTP sender |
| `GMAIL_APP_PASSWORD` | For email sending | Gmail app password for Nodemailer |
| `DNS_SERVERS` | Optional | DNS servers for MongoDB Atlas SRV lookup, defaults to `8.8.8.8,1.1.1.1` |
| `VITE_API_URL` | Local optional | Local client API base URL, defaults to same-origin |

## What Is Mocked

Nothing is mocked in the app workflow. If Gmail SMTP env vars are missing or sending fails, the account is still created as unconfirmed and the API returns a confirmation URL for local development/debugging.

## What We Would Build Next

- Admin user-management screen
- Lead notes and activity timeline
- CSV import/export
- Production email provider with stronger deliverability

## Live URL

Add the deployed Vercel URL here after deployment.
