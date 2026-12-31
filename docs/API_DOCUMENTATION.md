# CloudDesk – REST API Documentation

## 1. Overview

CloudDesk provides REST APIs for user authentication,
profile management, incident management and dashboard
statistics.

The backend is developed using Node.js, Express.js
and MongoDB with Mongoose.

## 2. Base URL

```text
http://localhost:5000/api
```

## 3. Request Format

Requests containing a body must use JSON.

```http
Content-Type: application/json
```

## 4. Authentication

CloudDesk uses JWT authentication through an HTTP-only
cookie named `token`.

The authentication cookie is issued after successful
registration or login.

Protected endpoints require a valid authentication cookie.

The frontend uses Axios with credentials enabled to
send cookies with API requests.

Example:

```javascript
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  withCredentials: true
});
```

Passwords and authentication secrets are not included
in public user response data.

## 5. Standard API Responses

### Success Response

```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": {}
}
```

### Error Response

```json
{
  "success": false,
  "message": "An error occurred"
}
```

### Validation Error Response

```json
{
  "success": false,
  "message": "Validation failed",
  "fields": {
    "email": "Enter a valid email address"
  }
}
```

The following request and response examples use
illustrative sample values, not actual user records.

## 6. API Endpoint Summary

| Method | Endpoint | Authentication | Description |
| --- | --- | --- | --- |
| POST | `/auth/register` | No | Register a user |
| POST | `/auth/login` | No | Login |
| GET | `/auth/me` | Yes | Retrieve current user |
| PUT | `/auth/profile` | Yes | Update user profile |
| POST | `/auth/logout` | Yes | Logout |
| POST | `/incidents` | Yes | Create incident |
| GET | `/incidents` | Yes | Retrieve incidents |
| GET | `/incidents/:id` | Yes | Retrieve incident details |
| PUT | `/incidents/:id` | Yes | Update incident |
| DELETE | `/incidents/:id` | Yes | Delete incident |
| GET | `/dashboard/stats` | Yes | Retrieve dashboard statistics |
| GET | `/health` | No | Check API health |

## 7. Authentication APIs

### 7.1 Register User

**Method:** POST

**Endpoint:** `/api/auth/register`

**Authentication:** Not required.

Request:

```json
{
  "name": "Alex Morgan",
  "email": "alex@example.com",
  "password": "password123"
}
```

Validation:

| Field | Rules |
| --- | --- |
| name | String, 2–80 characters |
| email | Valid email address |
| password | String, minimum 8 characters |

Successful response: `201 Created`.

```json
{
  "success": true,
  "message": "Registration successful",
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "name": "Alex Morgan",
      "email": "alex@example.com",
      "createdAt": "2026-12-31T10:00:00.000Z"
    }
  }
}
```

A successful registration also sets the authentication cookie.

Possible errors:

- 400: Invalid input
- 409: Duplicate email
- 429: Authentication rate limit exceeded

### 7.2 Login User

**Method:** POST

**Endpoint:** `/api/auth/login`

**Authentication:** Not required.

Request:

```json
{
  "email": "alex@example.com",
  "password": "password123"
}
```

Successful response: `200 OK`.

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "name": "Alex Morgan",
      "email": "alex@example.com",
      "createdAt": "2026-12-31T10:00:00.000Z"
    }
  }
}
```

The backend sets an HTTP-only authentication cookie.

Invalid credentials:

```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

Status: `401 Unauthorized`.

### 7.3 Retrieve Authenticated User

**Method:** GET

**Endpoint:** `/api/auth/me`

**Authentication:** Required.

Retrieves the current authenticated user's information.

Successful response: `200 OK`.

An invalid, missing or expired authentication cookie
returns `401 Unauthorized`.

### 7.4 Update Profile

**Method:** PUT

**Endpoint:** `/api/auth/profile`

**Authentication:** Required.

Request:

```json
{
  "name": "Alex Johnson"
}
```

Validation:

- Name must be a string.
- Name must contain between 2 and 80 characters.

Successful response: `200 OK`.

The response includes the updated public user information.

### 7.5 Logout User

**Method:** POST

**Endpoint:** `/api/auth/logout`

**Authentication:** Required.

Successful response:

```json
{
  "success": true,
  "message": "Logout successful",
  "data": {}
}
```

Status: `200 OK`.

The authentication cookie is cleared.

## 8. Incident Management APIs

All incident endpoints require authentication.

Users can only access, modify and delete their own incidents.

### Incident Validation Rules

| Field | Rules |
| --- | --- |
| title | 3–120 characters |
| description | 10–5000 characters |
| category | Must match an allowed category |
| priority | Must match an allowed priority |
| status | Must match an allowed status |

Allowed categories:

- Network
- Software
- Hardware
- Server
- Security
- Other

Allowed priorities:

- Low
- Medium
- High
- Critical

Allowed statuses:

- Open
- In Progress
- Resolved

### 8.1 Create Incident

**Method:** POST

**Endpoint:** `/api/incidents`

**Authentication:** Required.

Request:

```json
{
  "title": "Office Network Outage",
  "description": "Employees cannot access the office network.",
  "category": "Network",
  "priority": "Critical",
  "status": "Open"
}
```

Successful response: `201 Created`.

The response contains the newly created incident
inside `data.incident`.

The backend automatically generates:

- Unique incident ID
- Incident owner
- Creation timestamp
- Updated timestamp
- Resolution timestamp when applicable

Example incident identifier:

```text
CD-2026-00001
```

The incident owner is derived from the authenticated user.

### 8.2 Retrieve Incidents

**Method:** GET

**Endpoint:** `/api/incidents`

**Authentication:** Required.

#### Query Parameters

| Parameter | Description | Default |
| --- | --- | --- |
| search | Search incident title or human-readable ID | None |
| category | Filter by category | All |
| priority | Filter by priority | All |
| status | Filter by status | All |
| sort | Sort by creation or update date | -createdAt |
| page | Current page number | 1 |
| limit | Maximum records per page | 10 |

The maximum supported page size is 100.

Supported sorting values:

- `-createdAt`
- `createdAt`
- `-updatedAt`
- `updatedAt`

Example requests:

```http
GET /api/incidents?page=1&limit=10
```

```http
GET /api/incidents?category=Network&priority=Critical
```

```http
GET /api/incidents?search=Office
```

```http
GET /api/incidents?status=In%20Progress
```

Successful response: `200 OK`.

Example empty result:

```json
{
  "success": true,
  "message": "Incidents retrieved",
  "data": {
    "incidents": [],
    "pagination": {
      "currentPage": 1,
      "pageSize": 10,
      "totalRecords": 0,
      "totalPages": 0
    }
  }
}
```

### 8.3 Retrieve Incident Details

**Method:** GET

**Endpoint:** `/api/incidents/:id`

**Authentication:** Required.

Example:

```http
GET /api/incidents/507f1f77bcf86cd799439012
```

The route parameter uses the MongoDB `_id`,
not the human-readable `incidentId`.

Successful response: `200 OK`.

The response contains incident information
inside `data.incident`.

Possible errors:

- 400: Invalid MongoDB ObjectId
- 401: Authentication required
- 404: Incident unavailable or not owned by the user

### 8.4 Update Incident

**Method:** PUT

**Endpoint:** `/api/incidents/:id`

**Authentication:** Required.

Request:

```json
{
  "title": "Office Network Outage",
  "description": "The network issue has been resolved.",
  "category": "Network",
  "priority": "High",
  "status": "Resolved"
}
```

The update API requires the five validated incident fields.

Successful response: `200 OK`.

When an incident becomes resolved, its resolution
timestamp is recorded.

When a resolved incident is reopened, the
resolution timestamp is cleared.

User ownership is verified before modification.

### 8.5 Delete Incident

**Method:** DELETE

**Endpoint:** `/api/incidents/:id`

**Authentication:** Required.

Successful response:

```json
{
  "success": true,
  "message": "Incident deleted successfully",
  "data": {}
}
```

Status: `200 OK`.

The frontend displays a confirmation dialog
before sending the deletion request.

## 9. Dashboard API

### Retrieve Dashboard Statistics

**Method:** GET

**Endpoint:** `/api/dashboard/stats`

**Authentication:** Required.

The backend calculates statistics from the authenticated
user's incident records.

Successful response:

```json
{
  "success": true,
  "message": "Dashboard statistics retrieved",
  "data": {
    "total": 0,
    "open": 0,
    "inProgress": 0,
    "resolved": 0,
    "critical": 0,
    "statusDistribution": [],
    "priorityDistribution": [],
    "recent": []
  }
}
```

The response includes:

- Total incident count
- Open incident count
- In-progress incident count
- Resolved incident count
- Critical incident count
- Status distribution
- Priority distribution
- Up to five recent incidents

Example distribution values:

```json
[
  {
    "name": "Open",
    "value": 2
  },
  {
    "name": "Resolved",
    "value": 3
  }
]
```

The critical count includes incidents with Critical
priority, regardless of their current status.

## 10. Health Check API

**Method:** GET

**Endpoint:** `/api/health`

**Authentication:** Not required.

Successful response:

```json
{
  "success": true,
  "message": "CloudDesk API is healthy",
  "data": {
    "status": "ok",
    "timestamp": "2026-12-31T10:07:45.714Z"
  }
}
```

Status: `200 OK`.

The endpoint confirms that the API is responding.
It does not perform a separate database connectivity
check on every request.

## 11. HTTP Status Codes

| Status | Meaning |
| --- | --- |
| 200 | Request completed successfully |
| 201 | Resource created successfully |
| 400 | Invalid request or validation error |
| 401 | Missing or invalid authentication |
| 403 | Request origin not allowed |
| 404 | Resource or route not found |
| 409 | Duplicate record conflict |
| 429 | Authentication rate limit exceeded |
| 500 | Internal server error |

## 12. Security Considerations

- JWT authentication using HTTP-only cookies
- Password hashing using bcryptjs
- User ownership enforcement
- Restricted CORS configuration
- Origin verification for state-changing requests
- Authentication rate limiting
- Input validation
- Invalid MongoDB ObjectId handling
- Helmet security headers
- Environment-based credentials
- Centralized error handling

Internal server errors are restricted in production mode.

## 13. Testing APIs Using Postman

1. Start MongoDB.
2. Start the CloudDesk backend.
3. Open Postman.
4. Set the base URL to `http://localhost:5000/api`.
5. Send a registration or login request.
6. Ensure the authentication cookie is stored in
   Postman's cookie jar.
7. Use the authenticated session to test incident
   and dashboard APIs.
8. Test logout and verify protected endpoints
   reject unauthenticated requests.

Use `Content-Type: application/json` for JSON bodies.

Never include real passwords, authentication cookies,
JWT secrets or database credentials in public API
documentation.

## 14. API Testing Results

Backend API integration tests were executed successfully
on December 31, 2026.

| Test Category | Result |
| --- | --- |
| Registration and authentication | Pass |
| Duplicate email rejection | Pass |
| Incident CRUD operations | Pass |
| User data isolation | Pass |
| Authentication and dashboard statistics | Pass |
| Invalid IDs and fields | Pass |

Total backend automated tests: 6 passed, 0 failed.

For complete testing results, see:

[Testing Documentation](TESTING.md)