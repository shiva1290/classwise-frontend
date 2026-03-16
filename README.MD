# ClassWise Frontend

React + Refine dashboard for university and classroom management. Connects to the [ClassWise Spring Boot backend](https://github.com/shiva1290/classwise-backend).

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 19 | UI library |
| Refine | Data-heavy admin framework |
| TypeScript | End-to-end type safety |
| Vite | Fast build tool |
| shadcn/ui | Radix + Tailwind components |
| Tailwind CSS 4 | Utility-first styling |
| Recharts | Dashboard charts |
| TanStack Table | Server-side paginated tables |
| Zod | Form & schema validation |
| Cloudinary | Image upload & CDN |

## Features

- **Multi-role auth** — Student, Teacher, and Admin dashboards with scoped views
- **Analytics dashboard** — KPIs, charts (users by role, subjects by department, classes by subject)
- **Subjects & Departments** — Full CRUD with filters and relationship tracking
- **Classes** — Create, schedule, assign teachers, share invite codes
- **Faculty directory** — Paginated search by name or email with profile images
- **Enrollment** — Admin-create or student self-join via invite code
- **Cloudinary uploads** — Profile and banner images

## Quick Start

### Prerequisites

- Node.js 18+
- The Spring Boot backend running at `http://localhost:8080`

### Setup

```bash
npm install
```

### Environment Variables

Copy `.env.example` to `.env.development` and fill in values:

```env
VITE_BACKEND_BASE_URL=http://localhost:8080/api/
VITE_API_URL=http://localhost:8080
VITE_CLOUDINARY_CLOUD_NAME=
VITE_CLOUDINARY_UPLOAD_PRESET=
VITE_CLOUDINARY_UPLOAD_URL=
```

### Run

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

### Build for Production

```bash
npm run build
```

Output goes to `dist/`.

## Deployment (Vercel)

1. Push this repo to GitHub
2. Import into [Vercel](https://vercel.com)
3. Set environment variables in Vercel dashboard:
   - `VITE_BACKEND_BASE_URL` — production API URL (e.g. `https://classwise-backend.onrender.com/api/`)
   - `VITE_API_URL` — production base URL (e.g. `https://classwise-backend.onrender.com`)
   - `VITE_CLOUDINARY_CLOUD_NAME` (optional)
   - `VITE_CLOUDINARY_UPLOAD_PRESET` (optional)
4. Deploy

## Test Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@classwise.com | test123@ |
| Teacher | teacher@classwise.com | test123@ |
| Student | student@classwise.com | test123@ |
