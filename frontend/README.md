# CloudDesk – IT Incident Management System

CloudDesk is a full-stack MERN application designed to help users report, organize, prioritize, monitor and resolve technical incidents through a centralized dashboard.

This project was developed as part of the Software Developer Intern technical assessment for Frigga Cloud Labs.

## Project Overview

### Problem Statement

Organizations frequently experience technical issues such as network outages, software failures, hardware problems and server disruptions. Managing these incidents manually makes tracking, prioritization and resolution difficult.

### Proposed Solution

CloudDesk provides a centralized platform where users can create incidents, manage their status, assign priorities and monitor incident statistics through an interactive dashboard.

## Features

### Authentication and User Management

- User registration and login
- Secure password hashing using bcryptjs
- JWT-based authentication using HTTP-only cookies
- Protected application routes
- Persistent login sessions
- Duplicate email prevention
- User profile management
- User-specific data isolation
- Secure logout

### Incident Management

- Create, view, update and delete incidents
- Automatically generated unique incident IDs
- Incident categorization
- Priority and status management
- Search by incident title or ID
- Category, priority and status filtering
- Incident sorting
- Server-side pagination
- Delete confirmation
- Created and updated timestamps

### Dashboard

- Total incident count
- Open incident count
- In-progress incident count
- Resolved incident count
- Critical incident count
- Interactive status distribution chart
- Interactive priority distribution chart
- Recent incidents table
- Real-time statistics fetched from the backend on dashboard load

### User Interface

- Professional SaaS-style dashboard
- Responsive sidebar navigation
- Mobile-friendly layouts
- Form validation
- Loading indicators
- Empty states
- Error handling
- Toast notifications

## Technology Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React.js, Vite, JavaScript |
| Styling | Tailwind CSS, CSS |
| Navigation | React Router DOM |
| API Integration | Axios |
| Icons | Lucide React |
| Data Visualization | Recharts |
| Notifications | React Hot Toast |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JWT, bcryptjs |
| Validation | Express Validator |
| Security | Helmet, CORS, Express Rate Limit |
| Testing | Vitest, Supertest, React Testing Library |
| Code Quality | Oxlint |
| Version Control | Git, GitHub |

## Application Architecture

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[React Router and Auth Context]
    C --> D[Axios API Client]
    D --> E[Express REST API]
    E --> F[Authentication and Validation Middleware]
    F --> G[Controllers]
    G --> H[Mongoose Models]
    H --> I[(MongoDB Database)]
```

The React frontend communicates with the Express backend through REST APIs. The backend validates requests, authenticates users and performs database operations using Mongoose.

## Project Structure

```text
CloudDesk/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── tests/
│   ├── utils/
│   ├── validators/
│   ├── app.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── tests/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   └── package.json
│
├── docs/
│   ├── screenshots/
│   ├── API_DOCUMENTATION.md
│   ├── TESTING.md
│   └── CODE0_USAGE.md
│
├── .gitignore
├── package.json
└── README.md
```

## Database Design

CloudDesk uses three MongoDB collections.

### Users

Stores user account information.

| Field | Description |
| --- | --- |
| `_id` | Unique MongoDB document ID |
| `name` | User's full name |
| `email` | Unique email address |
| `password` | Hashed password |
| `createdAt` | Account creation timestamp |
| `updatedAt` | Account update timestamp |

### Incidents

Stores incident records.

| Field | Description |
| --- | --- |
| `_id` | Unique MongoDB document ID |
| `incidentId` | Human-readable incident identifier |
| `title` | Incident title |
| `description` | Detailed incident description |
| `category` | Incident category |
| `priority` | Incident priority |
| `status` | Current incident status |
| `createdBy` | Reference to the owner |
| `createdAt` | Incident creation timestamp |
| `updatedAt` | Incident update timestamp |
| `resolvedAt` | Resolution timestamp |

### Counters

Maintains sequences for generating unique incident identifiers, such as:

```text
CD-2026-00001
```

## Incident Categories

- Network
- Software
- Hardware
- Server
- Security
- Other

## Incident Priorities

| Priority | Description |
| --- | --- |
| Low | Minor issue with limited impact |
| Medium | Issue requiring attention |
| High | Significant operational issue |
| Critical | Urgent issue affecting important services |

## Incident Statuses

- Open
- In Progress
- Resolved

## REST API Endpoints

### Authentication

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/me` | Retrieve authenticated user |
| PUT | `/api/auth/profile` | Update user profile |
| POST | `/api/auth/logout` | Logout user |

### Incident Management

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/incidents` | Retrieve incidents |
| POST | `/api/incidents` | Create an incident |
| GET | `/api/incidents/:id` | Retrieve incident details |
| PUT | `/api/incidents/:id` | Update an incident |
| DELETE | `/api/incidents/:id` | Delete an incident |

### Dashboard and System

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/dashboard/stats` | Retrieve dashboard statistics |
| GET | `/api/health` | Check API availability |

Most application endpoints require authentication. Incident operations enforce user ownership.

For detailed API information, see:

[API Documentation](docs/API_DOCUMENTATION.md)

## Installation and Setup

### Prerequisites

- Node.js 24 LTS, version 24.15.0 or later within the 24.x release line
- npm
- MongoDB Community Server or MongoDB Atlas
- Git
- Visual Studio Code

MongoDB Compass is optional and can be used to inspect database records.

### Step 1: Obtain the Project

Clone the repository using its GitHub URL or download the source code.

Open the CloudDesk root directory in your terminal.

### Step 2: Install Dependencies

```bash
npm install
npm run setup
```

### Step 3: Configure Backend Environment

Create `backend/.env` using `backend/.env.example` as a reference.

Example configuration:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/clouddesk
JWT_SECRET=your_secure_random_secret
JWT_EXPIRES_IN=1d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Replace the JWT secret placeholder with a strong random secret.

For MongoDB Atlas, replace the local MongoDB URI with your own Atlas connection string.

Never commit actual environment files or database credentials.

### Step 4: Configure Frontend Environment

Create `frontend/.env` using `frontend/.env.example`.

```env
VITE_API_URL=http://localhost:5000/api
```

### Step 5: Start MongoDB

Ensure that the local MongoDB service is running, or configure an accessible MongoDB Atlas database.

### Step 6: Run the Application

From the project root:

```bash
npm run dev
```

This starts the frontend and backend concurrently.

| Service | URL |
| --- | --- |
| Frontend | http://localhost:5173 |
| Backend | http://localhost:5000 |
| Health Check | http://localhost:5000/api/health |

## Application Screenshots

### Landing Page

![CloudDesk Landing Page](docs/screenshots/landing.png)

### Login Page

![Login Page](docs/screenshots/login.png)

### Registration Page

![Registration Page](docs/screenshots/register.png)

### Dashboard

![Dashboard](docs/screenshots/dashboard.png)

### All Incidents

![Incident Management](docs/screenshots/incident.png)

### Create Incident

![Create Incident](docs/screenshots/create-incident.png)

### Incident Details

![Incident Details](docs/screenshots/incident-details.png)

### Edit Incident

![Edit Incident](docs/screenshots/edit-incident.png)

### User Profile

![User Profile](docs/screenshots/profile.png)

## Testing and Quality Assurance

The application was tested using automated integration tests,
frontend component tests and manual functional testing.

### Automated Testing

Run all automated tests:

```bash
npm run test
```

### Test Results

Verified on December 31, 2026.

| Test Suite | Passed | Failed |
| --- | --- | --- |
| Backend API Tests | 6 | 0 |
| Frontend Component Tests | 2 | 0 |
| Total | 8 | 0 |

### Backend Test Coverage

- User registration and authentication
- Duplicate email rejection
- Incident CRUD operations
- User-specific incident isolation
- Authentication protection and dashboard statistics
- Invalid incident IDs and fields

### Frontend Test Coverage

- Login form rendering
- Registration password confirmation validation

Backend integration tests use an isolated test database through
mongodb-memory-server.

### Manual Functional Testing

| Test Scenario | Result |
| --- | --- |
| User registration | Passed |
| Duplicate email validation | Passed |
| Password confirmation validation | Passed |
| Incorrect login credentials | Passed |
| Valid login credentials | Passed |
| Login persistence | Passed |
| Logout | Passed |
| Protected route redirection | Passed |
| Incident creation | Passed |
| Incident details | Passed |
| Incident editing | Passed |
| Incident status updates | Passed |
| Incident deletion | Passed |
| Delete confirmation | Passed |
| Search functionality | Passed |
| Incident filtering | Passed |
| Pagination | Passed |
| Dashboard statistics | Passed |
| Profile updates | Passed |
| User data isolation | Passed |
| MongoDB synchronization | Passed |
| Mobile responsiveness | Passed |

### Code Quality

```bash
npm run lint
```

Verified results:

- Frontend files checked: 20
- Errors: 0
- Warnings: 0

### Production Build

```bash
npm run build
```

Verified results:

- Build status: Successful
- Build duration: 2.90 seconds
- Modules transformed: 2,927
- JavaScript bundle: 731.75 kB
- Gzipped JavaScript bundle: 222.52 kB

A non-blocking bundle-size optimization warning was reported.

For additional testing documentation, see:

[Testing Documentation](docs/TESTING.md)

## Security Features

- Password hashing using bcryptjs
- JWT authentication
- HTTP-only authentication cookies
- Protected frontend routes
- Backend authentication middleware
- User-specific incident authorization
- Input validation
- Authentication rate limiting
- Restricted CORS configuration
- Origin verification
- Helmet security middleware
- Centralized error handling
- Environment-based configuration

Environment files and sensitive credentials are excluded from version control.

## Development Challenges and Solutions

| Challenge | Solution |
| --- | --- |
| MongoDB connection refused | Configured and started the local MongoDB service |
| Blank screen after registration | Corrected the invalid JavaScript toUpper() method |
| Profile page rendering error | Replaced toUpper() with toUpperCase() |
| Pagination resetting to page one | Separated page navigation from filter reset logic |
| Inconsistent chart colours | Assigned fixed colours to incident statuses and priorities |
| Search input not clearing | Reset search state along with URL filters |
| Inconsistent email normalization | Applied consistent validation to registration and login |

## AI Development Experience

AI coding assistance was used during project development,
code review and debugging.

The implementation was independently verified using manual
application testing, MongoDB Compass, automated tests,
frontend linting and production builds.

### Code0 Integration Status

Code0 was successfully configured using GitHub Copilot CLI
and authenticated through GitHub.

Five Code0-assisted technical review activities were completed:

1. Project architecture and folder structure review.
2. REST API and incident CRUD review.
3. MongoDB database schema review.
4. Authentication and API integration review.
5. Automated testing and code quality review.

The findings were evaluated against the existing application
and testing results.

See [Code0 Usage Documentation](docs/CODE0_USAGE.md).

## Known Limitations

- MongoDB must be configured externally.
- Automated frontend test coverage is currently limited.
- Additional API integration and regression tests can be added.
- The frontend build reports a non-blocking bundle-size warning.
- The project does not currently include team-based incident assignment.
- Email notifications and external integrations are not implemented.

## Future Improvements

- Role-based access control
- Incident assignment to support engineers
- Incident activity history
- Email notifications
- Enhanced dashboard analytics
- Improved automated test coverage
- Lazy loading and code splitting
- Cloud deployment

## Available Commands

| Command | Purpose |
| --- | --- |
| `npm install` | Install root dependencies |
| `npm run setup` | Install frontend and backend dependencies |
| `npm run dev` | Start development servers |
| `npm run test` | Run automated tests |
| `npm run lint` | Check frontend code quality |
| `npm run build` | Generate production frontend build |

## Conclusion

CloudDesk demonstrates full-stack application development
using MongoDB, Express.js, React.js and Node.js.

It combines secure authentication, database integration,
REST API development, incident management, data visualization
and software testing in a maintainable application.