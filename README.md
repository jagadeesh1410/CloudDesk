# CloudDesk

CloudDesk is a complete MERN-stack IT incident and service request management application built for a professional software developer assessment.

## Features

- User registration, login, logout and persistent JWT-cookie authentication
- User-specific incident dashboard with real MongoDB statistics
- Incident CRUD with unique human-readable IDs
- Server-side search, category/priority/status filters, sorting and pagination
- Status updates, profile updates, protected routes and responsive layouts
- Helmet, CORS restrictions, origin verification, rate limiting and centralized validation

## Technology Stack

- React 19, Vite, Tailwind CSS, React Router, Axios, Lucide, Recharts
- Node.js, Express 5, Mongoose, JWT, bcryptjs
- MongoDB
- Vitest, React Testing Library, Supertest

## Architecture

```mermaid
flowchart LR
  Browser[React SPA] -->|HTTPS / credentials| API[Express REST API]
  API --> Auth[JWT and cookie middleware]
  API --> Controllers[Controllers and validation]
  Controllers --> Mongo[(MongoDB / Mongoose)]
```

## Folder Structure

```text
CloudDesk/
  frontend/src/{pages,components,context,routes,services,tests}/
  backend/{config,controllers,middleware,models,routes,services,utils,validators,tests}/
  docs/
  screenshots/
```

## Prerequisites

- Node.js 20 or newer
- npm
- MongoDB local service or MongoDB Atlas
- Git

## Setup

```powershell
cd C:\Users\heman\OneDrive\Desktop\CloudDesk
npm install
npm run setup
Copy-Item backend\.env.example backend\.env
Copy-Item frontend\.env.example frontend\.env
```

Set `JWT_SECRET` to a strong random value. Configure `MONGODB_URI` for local MongoDB or Atlas.

Local MongoDB default:

```text
mongodb://127.0.0.1:27017/clouddesk
```

## Run

```powershell
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- Health: http://localhost:5000/api/health

## Commands

```powershell
npm run setup
npm run dev
npm run test
npm run lint
npm run build
```

## Database Models

### User

`name`, `email`, hashed `password`, `createdAt`, `updatedAt`.

### Incident

`incidentId`, `title`, `description`, `category`, `priority`, `status`, `createdBy`, `resolvedAt`, `createdAt`, `updatedAt`.

## API Overview

Authentication: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`, `PUT /api/auth/profile`.

Incidents: `POST /api/incidents`, `GET /api/incidents`, `GET /api/incidents/:id`, `PUT /api/incidents/:id`, `DELETE /api/incidents/:id`.

Dashboard: `GET /api/dashboard/stats`.

Health: `GET /api/health`.

See [API_DOCUMENTATION.md](docs/API_DOCUMENTATION.md).

## Testing

Backend tests use an isolated `mongodb-memory-server` database and must not run against development or production MongoDB. Frontend tests cover authentication form validation.

```powershell
npm run test
npm run build
```

Actual results are recorded in [TESTING.md](docs/TESTING.md) after execution.

## Security

- Password hashing with bcrypt cost 12
- HTTP-only JWT cookies
- Strict cookie settings in production
- CORS restricted to `CLIENT_URL`
- State-changing origin verification
- User ownership enforced for every incident operation
- Helmet security headers
- Authentication rate limiting
- Centralized error handling

## AI Development

Code0 is not available through this assistant. Its required activity log and recommended prompts are documented in [CODE0_USAGE.md](docs/CODE0_USAGE.md); no Code0 usage is represented as completed.

## Known Limitations

- MongoDB must be installed or configured externally.
- Browser-based automated screenshots are manual until a browser automation environment is available.
- The application does not include email notifications or external integrations.

## GitHub Submission

```powershell
git init
git add .
git commit -m "feat: build complete CloudDesk MERN application"
git branch -M main
git remote add origin https://github.com/<username>/<repository>.git
git push -u origin main
```

Do not publish or push until explicitly approved.
