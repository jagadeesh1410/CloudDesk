# CloudDesk – AI Development Experience and Code0 Usage

## 1. Overview

CloudDesk is a MERN-based incident management application developed
using AI-assisted development, manual code review, debugging and
independent testing.

As part of the Frigga Cloud Labs technical assessment, Code0 was
used to perform five development and technical review activities.

Date: 31 December 2026

## 2. Code0 Setup Environment

| Component | Details |
| --- | --- |
| Operating System | Windows |
| Development Environment | Visual Studio Code |
| Extension | Code0 (CodeZero) |
| Project | CloudDesk |
| Technology Stack | MERN |
| AI Provider | GitHub Copilot |
| Model | Default |
| Agent | Code-Zero |
| Copilot CLI Version | 1.0.129 |
| Connection Status | Successful |
| Completed Activities | 5 |

## 3. Setup and Troubleshooting

Initially, Code0 could not connect to OpenRouter.

After switching to GitHub Copilot, another error occurred because
GitHub Copilot CLI was not installed.

The following steps resolved the issue:

1. Installed GitHub Copilot CLI.

   ```bash
   npm install -g @github/copilot
   ```

2. Verified the installation.

   ```bash
   copilot --version
   ```

3. Authenticated using the GitHub account.
4. Selected Copilot as the AI provider in Code0.
5. Selected the Code-Zero agent.
6. Successfully received responses to development review prompts.

## 4. Completed Code0 Development Activities

### Activity 1: Project Architecture and Folder Structure

**Actual prompt:**

Explain the folder structure of my CloudDesk project.
Do not modify any files.

**Code0 findings:**

- Explained the MERN application folder structure.
- Identified backend controllers, models, routes and middleware.
- Explained MongoDB configuration and Express server startup.
- Identified React pages, components, authentication context and routes.
- Explained Axios-based frontend and backend communication.
- Explained root-level development and testing commands.

**Decision:** Accepted the architectural explanation.

**Verification:** Compared the findings with the project structure.

**Changes made:** None.

**Status:** Completed.

### Activity 2: REST API and Incident CRUD Review

**Actual prompt:**

Review backend/controllers/incidentController.js,
backend/routes/incidentRoutes.js and
backend/validators/incidentValidators.js.

Explain incident CRUD operations, user ownership checks,
input validation and pagination. Identify any remaining
functional issues.

Inspect only these relevant source files. Do not modify files
or access .env credentials. Keep the findings concise.

**Code0 findings:**

- Explained incident creation, retrieval, updates and deletion.
- Confirmed incident queries enforce user ownership.
- Identified MongoDB ObjectId validation.
- Reviewed title and description validation.
- Reviewed category, priority and status restrictions.
- Explained pagination, filtering, sorting and safe search.
- Identified limitations involving partial updates and invalid filters.

**Decision:** Accepted the review findings. Retained full-field PUT
validation as the existing API design. Additional filter validation
may be considered in future improvements.

**Verification:** Compared findings against existing CRUD, ownership,
search, filtering and pagination test results.

**Changes made:** None.

**Status:** Completed.

### Activity 3: MongoDB Database Schema Review

**Actual prompt:**

Review backend/models/User.js, backend/models/Incident.js,
backend/models/Counter.js and backend/services/incidentService.js.

Explain the database schemas, relationships, unique indexes,
password hashing and incident ID generation. Identify validation
gaps or database integrity concerns.

Inspect only these files. Do not modify files or access .env
credentials. Keep the findings concise.

**Code0 findings:**

- Explained the User, Incident and Counter schemas.
- Reviewed unique email and incident ID constraints.
- Identified bcrypt password hashing.
- Explained password field selection and comparison.
- Reviewed incident ownership references and database indexes.
- Explained automatically generated incident IDs.
- Suggested additional database-level validation and integrity checks.

**Decision:** Accepted the findings. Additional schema-level validation
and concurrency testing were identified as future improvements.

**Verification:** Compared the findings with the existing models,
database integration and MongoDB Compass inspection results.

**Changes made:** None.

**Status:** Completed.

### Activity 4: Authentication and API Integration Review

**Actual prompt:**

Review backend/controllers/authController.js,
backend/middleware/auth.js, backend/middleware/origin.js,
backend/utils/authCookies.js, backend/validators/authValidators.js
and frontend/src/services/api.js.

Explain JWT authentication, password verification, HTTP-only cookies,
login persistence, logout, request validation and unauthorized access
handling.

Identify any remaining security or functional concerns.

Do not modify files or access .env credentials.
Keep the findings concise.

**Code0 findings:**

- Explained JWT generation and verification.
- Reviewed bcrypt-based password verification.
- Explained HTTP-only authentication cookies.
- Reviewed login persistence and logout behavior.
- Explained protected API access.
- Reviewed frontend Axios credential handling.
- Identified potential improvements to token expiration consistency
  and token revocation.

**Decision:** Accepted the authentication explanation. Additional
authentication hardening was recorded as a future improvement.

**Verification:** Compared findings with previously completed manual
login, registration, logout, refresh and protected-route tests.

**Changes made:** None.

**Status:** Completed.

### Activity 5: Automated Testing and Code Quality Review

**Actual prompt:**

Review backend/tests/api.test.js and
frontend/src/tests/AuthPages.test.jsx.

Explain the existing automated test cases and their coverage.
Identify important missing test scenarios for authentication,
incident CRUD, user isolation, pagination and profile management.

Do not modify any files. Keep the findings concise.

**Code0 findings:**

- Reviewed six backend integration tests.
- Reviewed two frontend component tests.
- Explained authentication and registration test coverage.
- Reviewed incident CRUD and user isolation tests.
- Reviewed dashboard and validation test coverage.
- Suggested additional automated tests for pagination,
  profile updates, logout and token expiration.

**Decision:** Accepted the test coverage review. Additional regression
tests were recorded as future improvements.

**Verification:** Compared the findings with the actual Vitest
execution results.

**Changes made:** None.

**Status:** Completed.

## 5. Code0 Activity Summary

| Activity | Result |
| --- | --- |
| Project architecture review | Completed |
| REST API and CRUD review | Completed |
| MongoDB schema review | Completed |
| Authentication review | Completed |
| Automated testing review | Completed |

Total successful Code0 activities: 5

These activities were technical reviews. Code0 was instructed not
to modify files. Its recommendations were evaluated against the
existing application behavior, source code and testing results.

Repository indexing was unavailable during the architecture review,
but Code0 successfully inspected local project files.

## 6. Other AI-Assisted Development Activities

GitHub Copilot and ChatGPT were also used for development assistance,
debugging and implementation guidance.

These activities are separate from the five Code0 reviews.

| Development Activity | Outcome |
| --- | --- |
| MERN application planning | Project architecture established |
| MongoDB connectivity | Database connection established |
| React runtime debugging | Invalid JavaScript method corrected |
| Pagination debugging | Next and Previous functionality corrected |
| Dashboard chart review | Consistent colour mapping implemented |
| Authentication review | Email normalization improved |
| Documentation | Project and API documentation prepared |

## 7. Independent Verification

Application verification included:

- Browser-based functional testing
- MongoDB Compass inspection
- Backend integration testing
- Frontend component testing
- Authentication and authorization testing
- Incident CRUD verification
- Search and filtering verification
- Pagination testing
- Frontend linting
- Production build verification

The following results were obtained during application testing
on 31 December 2026, before the Code0 review activities.

| Verification | Result |
| --- | --- |
| Backend automated tests | 6/6 passed |
| Frontend automated tests | 2/2 passed |
| Total automated tests | 8/8 passed |
| Frontend lint errors | 0 |
| Frontend lint warnings | 0 |
| Production build | Successful |
| MongoDB integration | Working |
| Manual functional testing | Passed for tested workflows |

The production build reported a JavaScript bundle size warning.
Code splitting remains a possible future optimization.

Refer to [Testing Documentation](TESTING.md) for more details.

## 8. Future Improvements

- Expand automated regression test coverage.
- Add more database-level validation.
- Improve authentication token lifecycle management.
- Validate incident list query parameters.
- Optimize the frontend bundle through code splitting.

## 9. Conclusion

Code0 was successfully configured using GitHub Copilot CLI and
used to complete five technical development review activities.

The reviews helped evaluate the application architecture,
REST API implementation, database schemas, authentication
and automated test coverage.

The suggestions were evaluated rather than applied automatically.
No source code changes were made during these five review activities.

Other AI-assisted development activities are documented separately
and are not represented as Code0 usage.