# CloudDesk – Testing and Quality Assurance

## 1. Overview

This document describes the testing strategy, automated
test results, manual functional testing, identified defects,
bug fixes and production build verification for CloudDesk.

The objective is to verify application functionality,
authentication, database integration, validation,
responsiveness and code quality.

## 2. Testing Environment

| Component | Technology |
| --- | --- |
| Operating System | Windows |
| Browser | Google Chrome |
| Code Editor | Visual Studio Code |
| Database | MongoDB |
| Database Management | MongoDB Compass |
| Backend Testing | Vitest, Supertest |
| Frontend Testing | Vitest, React Testing Library, jsdom |
| Test Database | mongodb-memory-server |
| Code Quality Tool | Oxlint |
| Build Tool | Vite |

## 3. Testing Strategy

The application was evaluated using:

- Backend API integration testing
- Frontend component testing
- Manual functional testing
- Authentication and authorization testing
- Database integration testing
- Input validation testing
- Error handling verification
- Responsive layout testing
- Regression testing
- Code quality checks
- Production build verification

Backend automated tests use an isolated MongoDB test instance.

Development and production databases are not used for
destructive automated tests.

## 4. Automated Test Execution

Execution date: December 31, 2026.

Command:

```bash
npm run test
```

### Overall Results

| Test Suite | Total | Passed | Failed |
| --- | --- | --- | --- |
| Backend | 6 | 6 | 0 |
| Frontend | 2 | 2 | 0 |
| Total | 8 | 8 | 0 |

Automated test pass rate: 100% of executed tests.

### Backend Automated Test Cases

Test file: `backend/tests/api.test.js`

Test framework: Vitest 4.1.12.

| Test ID | Test Scenario | Result |
| --- | --- | --- |
| BE-01 | Register and authenticate a user | Pass |
| BE-02 | Reject duplicate email registration | Pass |
| BE-03 | Create, list, update and delete an owned incident | Pass |
| BE-04 | Isolate incidents between users | Pass |
| BE-05 | Protect APIs and retrieve dashboard statistics | Pass |
| BE-06 | Reject invalid incident IDs and fields | Pass |

Execution results:

- Test files passed: 1 of 1
- Tests passed: 6 of 6
- Tests failed: 0
- Test execution duration: 5.165 seconds
- Total runner duration: 8.56 seconds

### Frontend Automated Test Cases

Test file: `frontend/src/tests/AuthPages.test.jsx`

Test framework: Vitest 5.1.2.

| Test ID | Test Scenario | Result |
| --- | --- | --- |
| FE-01 | Render login fields | Pass |
| FE-02 | Validate registration password confirmation | Pass |

Execution results:

- Test files passed: 1 of 1
- Tests passed: 2 of 2
- Tests failed: 0
- Test execution duration: 1.209 seconds
- Total runner duration: 9.21 seconds

## 5. Manual Functional Test Cases

Manual test results were recorded during application
development and browser verification.

### Authentication Testing

| ID | Test Scenario | Expected Result | Actual Result | Status |
| --- | --- | --- | --- | --- |
| AUTH-01 | Register with valid details | Account is created | Registration successful | Pass |
| AUTH-02 | Register with an existing email | Duplicate email rejected | Error displayed | Pass |
| AUTH-03 | Register with mismatched passwords | Validation error displayed | Error displayed | Pass |
| AUTH-04 | Login with incorrect email | Login rejected | Error displayed | Pass |
| AUTH-05 | Login with incorrect password | Login rejected | Error displayed | Pass |
| AUTH-06 | Login with valid credentials | Dashboard opens | Dashboard opened | Pass |
| AUTH-07 | Refresh authenticated dashboard | Session remains active | User remained logged in | Pass |
| AUTH-08 | Logout | Redirect to login | Login page displayed | Pass |
| AUTH-09 | Access dashboard after logout | Redirect to login | Login page displayed | Pass |
| AUTH-10 | Register a second account | Independent account created | Account created | Pass |
| AUTH-11 | Access incidents using second account | First user's incidents remain hidden | Data isolation verified | Pass |

### Incident Management Testing

| ID | Test Scenario | Expected Result | Actual Result | Status |
| --- | --- | --- | --- | --- |
| INC-01 | Create an incident | Record created | Incident created | Pass |
| INC-02 | Verify generated incident ID | Unique ID displayed | ID displayed | Pass |
| INC-03 | View incident details | Complete details displayed | Details displayed | Pass |
| INC-04 | Edit incident priority | Priority updated | Priority updated | Pass |
| INC-05 | Change status to In Progress | Status updated | Status updated | Pass |
| INC-06 | Change status to Resolved | Status updated | Status updated | Pass |
| INC-07 | Cancel incident deletion | Record remains | Record retained | Pass |
| INC-08 | Confirm incident deletion | Record removed | Incident removed | Pass |
| INC-09 | Verify database after deletion | Record removed from MongoDB | Database verified | Pass |
| INC-10 | Verify updated timestamp | Timestamp reflects update | Timestamp updated | Pass |

### Search, Filtering and Pagination

| ID | Test Scenario | Expected Result | Actual Result | Status |
| --- | --- | --- | --- | --- |
| FILTER-01 | Search by incident title | Matching records displayed | Matching records displayed | Pass |
| FILTER-02 | Filter by category | Relevant records displayed | Filter worked | Pass |
| FILTER-03 | Filter by priority | Relevant records displayed | Filter worked | Pass |
| FILTER-04 | Filter by status | Relevant records displayed | Filter worked | Pass |
| FILTER-05 | Clear filters | Filters reset | Filters reset | Pass |
| FILTER-06 | Search for nonexistent incident | Empty state displayed | Empty state displayed | Pass |
| PAGE-01 | Set page size to two records | Two records on first page | Two records displayed | Pass |
| PAGE-02 | Click Next | Second page displayed | Second page displayed after fix | Pass |
| PAGE-03 | Click Previous | First page displayed | Pagination working | Pass |

### Dashboard Testing

| ID | Test Scenario | Expected Result | Actual Result | Status |
| --- | --- | --- | --- | --- |
| DASH-01 | Load empty dashboard | Zero incidents displayed | Empty statistics displayed | Pass |
| DASH-02 | Create incident | Dashboard counts increase | Statistics updated | Pass |
| DASH-03 | Update incident priority | Priority statistics update | Statistics updated | Pass |
| DASH-04 | Resolve incident | Resolved count increases | Count updated | Pass |
| DASH-05 | Delete incident | Dashboard counts decrease | Statistics updated | Pass |
| DASH-06 | Display status distribution | Correct status data displayed | Chart displayed | Pass |
| DASH-07 | Display priority distribution | Correct priority data displayed | Chart displayed | Pass |
| DASH-08 | Verify chart colours | Consistent status and priority colours | Colours corrected | Pass |
| DASH-09 | Display recent incidents | Recent records displayed | Records displayed | Pass |

### Profile and User Interface Testing

| ID | Test Scenario | Expected Result | Actual Result | Status |
| --- | --- | --- | --- | --- |
| UI-01 | Open profile page | User information displayed | Profile displayed | Pass |
| UI-02 | Update full name | Updated name saved | Name updated | Pass |
| UI-03 | Verify header after profile update | Updated name displayed | Header updated | Pass |
| UI-04 | Refresh updated profile | Changes persist | Changes retained | Pass |
| UI-05 | Verify desktop layout | Interface displays correctly | Layout verified | Pass |
| UI-06 | Verify mobile layout | Responsive interface | Layout verified | Pass |
| UI-07 | Verify browser title | CloudDesk title displayed | Title updated | Pass |
| UI-08 | Verify favicon | CloudDesk favicon displayed | Favicon updated | Pass |

## 6. Identified Bugs and Fixes

### BUG-01: MongoDB Connection Failure

- Severity: High
- Issue: Backend could not connect to MongoDB.
- Actual error: ECONNREFUSED 127.0.0.1:27017
- Root cause: Local MongoDB service was unavailable.
- Resolution: Installed and configured MongoDB Community
  Server and established the database connection.
- Retest: Backend connected and health API responded.
- Status: Resolved.

### BUG-02: White Screen After Registration

- Severity: High
- Affected file: AppLayout.jsx
- Issue: Dashboard displayed a blank screen after registration.
- Root cause: Invalid JavaScript method toUpper().
- Resolution: Replaced toUpper() with toUpperCase().
- Retest: Dashboard rendered successfully.
- Status: Resolved.

### BUG-03: Profile Rendering Error

- Severity: High
- Affected file: ProfilePage.jsx
- Issue: The same invalid string method existed in
  profile avatar generation.
- Resolution: Corrected the method and added fallback initials.
- Retest: Profile functionality verified.
- Status: Resolved.

### BUG-04: Pagination Reset

- Severity: Medium
- Affected file: IncidentsPage.jsx
- Issue: Clicking Next reset the current page to page 1.
- Root cause: Page number was reset during every
  filter update, including pagination.
- Resolution: Reset pagination only when changing
  search or filter parameters.
- Retest: Page 2 displayed the remaining incident.
- Status: Resolved.

### BUG-05: Clear Filter State

- Severity: Low
- Affected file: IncidentsPage.jsx
- Issue: Clearing URL filters did not explicitly
  reset the search input.
- Resolution: Added a dedicated clearFilters function.
- Status: Corrected.

### BUG-06: Inconsistent Chart Colours

- Severity: Low
- Affected file: DashboardPage.jsx
- Issue: Chart colours depended on the order of
  returned categories.
- Resolution: Introduced fixed colour mappings
  for status and priority.
- Retest: Dashboard chart colours verified.
- Status: Resolved.

### BUG-07: Inconsistent Email Normalization

- Severity: Medium
- Affected file: authValidators.js
- Issue: Registration normalized email addresses
  differently from login.
- Resolution: Applied consistent email normalization
  in both validators.
- Retest: Existing automated test suite passed.
- Status: Corrected.
- Note: Additional email-alias-specific regression
  tests are recommended.

## 7. Code Quality Verification

Command:

```bash
npm run lint
```

Results:

| Metric | Value |
| --- | --- |
| Files checked | 20 |
| Rules applied | 104 |
| Errors | 0 |
| Warnings | 0 |
| Execution duration | 144 ms |
| Result | Pass |

The root lint command runs frontend Oxlint checks.

## 8. Production Build Verification

Command:

```bash
npm run build
```

Results:

| Metric | Value |
| --- | --- |
| Vite version | 8.4.6 |
| Modules transformed | 2,927 |
| JavaScript bundle | 731.75 kB |
| Gzipped JavaScript bundle | 222.52 kB |
| CSS bundle | 23.52 kB |
| Gzipped CSS bundle | 5.66 kB |
| Build duration | 2.90 seconds |
| Build status | Successful |

### Build Warning

The JavaScript bundle exceeded the default 500 kB
chunk-size warning threshold.

This was a non-blocking warning and did not prevent
successful completion of the production build.

Potential improvements:

- Dynamic imports
- Route-based lazy loading
- Code splitting
- Bundle optimization

## 9. Regression Testing

Regression verification was performed after fixing
application issues.

The final automated test execution completed successfully
with eight passing tests and no failures.

The corrected dashboard, profile, incident listing and
pagination functionality were verified through the browser.

Further automated regression coverage is recommended.

## 10. Screenshot Evidence

Application screenshots are available in the following folder:

[screenshots](screenshots/)

Captured application pages include:

- Landing page
- Login page
- Registration page
- Dashboard
- Incident listing
- Create incident
- Incident details
- Edit incident
- Profile page

## 11. Known Testing Limitations

- Automated frontend coverage is limited to two tests.
- Additional automated tests for pagination, profile
  updates and logout are recommended.
- Email-alias-specific authentication tests are pending.
- Full browser-based automated end-to-end testing
  has not been implemented.
- Load and performance testing have not been conducted.
- Cross-browser compatibility has not been comprehensively tested.
- Code0 activities are pending because the provider
  connection could not be completed.

## 12. Final Conclusion

CloudDesk completed manual functional verification,
backend integration testing, frontend component testing,
frontend linting and production build verification.

Final verified automated results:

- Backend tests: 6 passed.
- Frontend tests: 2 passed.
- Failed automated tests: 0.
- Frontend lint errors: 0.
- Frontend lint warnings: 0.
- Production build: Successful.

The implemented application is functional for its tested
scope. Further automated coverage and performance
optimization remain future improvements.