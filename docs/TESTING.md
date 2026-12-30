# CloudDesk Testing

## Strategy

- Backend integration tests run against `mongodb-memory-server`, never development or production databases.
- Frontend tests use Vitest, jsdom and React Testing Library.
- Production verification uses a frontend Vite build.

## Backend Cases

- Successful registration and login persistence
- Duplicate email rejection
- Invalid registration and incident fields
- Incident create/list/update/delete
- Invalid ObjectId
- User isolation
- Authentication protection
- Dashboard empty-state statistics
- Search and filtering

## Frontend Cases

- Login form rendering
- Registration validation
- Incident form and protected route behavior should be extended for release.

## Actual Execution

Executed on 2026-12-30:

```powershell
npm run test
npm run build
```

- Backend: 1 test file passed, 6 tests passed.
- Frontend: 1 test file passed, 2 tests passed.
- Frontend production build: passed in 740 ms.
- Build warning: Vite reported the bundled JavaScript as larger than 500 kB; the application is functional, but chunk splitting may be added for future optimization.

## Manual Verification Checklist

1. Register a user.
2. Confirm login persistence after refresh.
3. Confirm empty dashboard statistics.
4. Create an incident.
5. Verify dashboard and incident details.
6. Edit and resolve the incident.
7. Search and filter.
8. Delete and verify updated statistics.
9. Log out and verify protected routes redirect.
10. Register a second account and verify incident isolation.
11. Check desktop and mobile layouts.

## Screenshot Instructions

Use the browser, VS Code Simple Browser or browser testing tools to capture the landing page, dashboard, incident list, create/edit form, details and mobile layout in `screenshots/`.
