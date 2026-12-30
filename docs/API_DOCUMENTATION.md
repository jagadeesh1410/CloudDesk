# CloudDesk API Documentation

Base URL: `http://localhost:5000/api`

All success responses use:

```json
{ "success": true, "message": "Operation completed successfully", "data": {} }
```

Authentication is provided by the HTTP-only `token` cookie.

## Authentication

### POST /auth/register

Request:

```json
{ "name": "Alex Morgan", "email": "alex@example.com", "password": "password123" }
```

Response: `201`, user data. Duplicate email: `409`.

### POST /auth/login

```json
{ "email": "alex@example.com", "password": "password123" }
```

Response: `200`, sets the authentication cookie. Invalid credentials: `401`.

### GET /auth/me

Requires authentication. Returns the current user.

### POST /auth/logout

Requires authentication. Clears the cookie.

### PUT /auth/profile

```json
{ "name": "Alex Morgan" }
```

## Incidents

All incident endpoints require authentication and enforce ownership.

### POST /incidents

```json
{
  "title": "Network outage",
  "description": "The office network is unavailable.",
  "category": "Network",
  "priority": "Critical",
  "status": "Open"
}
```

### GET /incidents

Query parameters:

- `search`: incident title or incident ID
- `category`: Network, Software, Hardware, Server, Security, Other
- `priority`: Low, Medium, High, Critical
- `status`: Open, In Progress, Resolved
- `sort`: `-createdAt`, `createdAt`, `-updatedAt`, `updatedAt`
- `page`: positive integer
- `limit`: positive integer, maximum 100

Pagination response:

```json
{
  "success": true,
  "message": "Incidents retrieved",
  "data": {
    "incidents": [],
    "pagination": { "currentPage": 1, "pageSize": 10, "totalRecords": 0, "totalPages": 0 }
  }
}
```

### GET /incidents/:id

Returns an owned incident or `404`.

### PUT /incidents/:id

Accepts title, description, category, priority and status. Invalid ObjectId: `400`. Missing ownership: `404`.

### DELETE /incidents/:id

Deletes an owned incident.

## Dashboard

### GET /dashboard/stats

Returns total, open, in-progress, resolved, critical, status/priority distributions and five recent incidents.

## Health

### GET /health

Returns API status and timestamp without sensitive configuration.

## Errors

```json
{ "success": false, "message": "Validation failed", "fields": { "title": "Title is required" } }
```

Common statuses: `400`, `401`, `403`, `404`, `409`, `500`.
