# My HR

My HR is a modular HR management website and app in the spirit of cloud HCM suites. It ships as plain HTML, CSS and JavaScript, so it has no build step and no server.

## Modules

| Module | What it covers |
| --- | --- |
| Employee management | Employee records with department, role and salary, plus search |
| Attendance | Daily check-in and check-out per employee |
| Leave management | Leave requests with approve and reject |
| Payroll | Monthly base salary, deductions and net pay |
| Recruitment | Openings and candidates moving through stages |
| Expenses | Claims with approval and paid status |
| Reports | Headcount summary and employee CSV export |

## Data

Sample records are stored in the browser's local storage. Nothing leaves the device.

## Layout

- `index.html` is the landing page.
- One HTML file per module, all rendered by `assets/app.js`.
- `assets/style.css` holds the shared styling and animations.
- `assets/logo.svg` is the logo, also used as the favicon.
- `docs/SETUP.md` has the run steps. `CHANGELOG.md` lists versions.
