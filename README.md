![Playwright Tests](https://github.com/ibnfr/playwright-orangehrm-js/actions/workflows/playwright.yml/badge.svg)

# Playwright OrangeHRM — UI Automation (JavaScript)

Automated UI tests for [OrangeHRM Open Source Demo](https://opensource-demo.orangehrmlive.com),
built with [Playwright](https://playwright.dev) and JavaScript.

This repository is the automation layer of a wider QA case study. The full test
design — 49 manual test cases covering authentication, PIM, user management,
leave management, authorization, API, and end-to-end flows — was written and
executed first. The scenarios automated here were selected from that set based
on defined criteria, not automated wholesale.

---

## Scope

11 automated test cases across 3 modules.

| Module | File | Test cases |
| --- | --- | --- |
| Authentication | `tests/auth/login.spec.js` | TC-UI-AUTH-001-1 … 001-5 |
| Session | `tests/auth/logout.spec.js` | TC-UI-AUTH-002-1, 002-3 |
| PIM — Add Employee | `tests/pim/add-employee.spec.js` | TC-UI-PIM-001-2 |
| PIM — Search | `tests/pim/search-employee.spec.js` | TC-UI-PIM-003-1, 003-2, 003-4 |

Test IDs map directly to the manual test case document, so results can be traced
back to the original design.

---

## Why these scenarios

A scenario was automated when it met all of the following:

- Runs repeatedly in every regression cycle
- Produces a deterministic result for the same input
- Requires no visual or subjective judgement
- Does not depend on data created by another test

Scenarios that were deliberately **left manual**:

- Flows that cross user roles and require switching accounts mid-test
- Verification of data consistency between modules
- Exploratory checks where the expected behaviour is not yet confirmed
- Screens whose layout is still changing, so selectors are not yet stable

One test case is intentionally excluded: **TC-UI-AUTH-002-2** (session remains
active after logout when using the browser back button). This is a confirmed
defect found during manual execution, rated Critical. Automating a known-failing
case would leave the suite permanently red, which erodes trust in the results.
The defect is tracked in the test case document instead.

---

## Setup

Requires Node.js 18 or later.

```bash
npm install
npx playwright install
```

Create a `.env` file in the project root, using `.env.example` as a template:

```
BASE_URL=https://opensource-demo.orangehrmlive.com
ADMIN_USERNAME=Admin
ADMIN_PASSWORD=admin123
```

The demo credentials are published openly by OrangeHRM. They are kept in `.env`
rather than hard-coded to follow the practice that would apply to a real
environment.

---

## Running the tests

```bash
# all tests
npx playwright test

# a single file
npx playwright test tests/auth/login.spec.js

# watch the browser
npx playwright test --headed

# filter by test name
npx playwright test -g "003-2"

# open the HTML report
npx playwright show-report
```

---

## Project structure

```
playwright-orangehrm-js/
├── pages/
│   ├── LoginPage.js
│   ├── DashboardPage.js
│   └── PimPage.js
├── tests/
│   ├── auth/
│   │   ├── login.spec.js
│   │   └── logout.spec.js
│   └── pim/
│       ├── add-employee.spec.js
│       └── search-employee.spec.js
├── .env.example
├── .gitignore
├── playwright.config.js
└── README.md
```

Page objects expose locators and actions only. Assertions live in the spec files,
which keeps the page objects reusable across tests with different expectations.

---

## Configuration notes

**Chromium only.** Cross-browser testing was declared out of scope in the test
plan, so the browser projects here match that decision rather than enabling all
three by default.

**One retry locally, two in CI.** The demo instance is shared and its data is
modified by other users during a run. A single retry separates genuine failures
from transient interference without masking a real regression.

**Two workers.** The shared instance throttles under heavy parallel load, which
produces timeouts that look like defects but are not.

**Artifacts on failure only.** Screenshots and video are captured on failure,
traces on the first retry. This keeps debugging information available without
inflating the repository.

---

## Notes from building this suite

**Locators avoid user data.** The profile dropdown was initially matched by the
logged-in user's name. That name belongs to an employee record other users can
edit, so it was replaced with a design-system class that does not change with
the data.

**`count()` does not wait.** Methods like `count()`, `textContent()` and
`isVisible()` read the DOM immediately, unlike `expect()` which retries. On this
Vue-based application the URL changes before the view finishes rendering, so
waiting on a visible element — not on the URL — is what makes the checks stable.

**"No Records Found" appears twice.** The application shows the message both in
the results area and in a toast notification, which triggers a strict mode
violation. The locator targets the `span` in the results area specifically.

---

## Related

- `playwright-orangehrm-ts` — the same suite in TypeScript *(in progress)*

---

## Author

Ibnu Farhan Ramadhan — QA Engineer