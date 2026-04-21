# Assignment 5 — User Profile Administration (RBAC)

Insurance platform extension — adds user profile management and role-based access control.

## Team

- Jake — auth middleware, RBAC infrastructure, safety rules, README
- Denzel — seed data
- Silas — admin user CRUD (create, update, list)
- Jayden — account status management, self-suspend
- Christian — own profile view and edit
- Vishal — role assignment and revocation

## Setup

```
cd backend-api
npm install
cp .env.example .env         # fill in your values
node src/seed/roles.seed.js
node src/seed/users.seed.js
npm start
```

```
cd frontend-web
npm install
cp .env.local.example .env.local
npm run dev
```

Default login: admin1 / Password123!

## Implemented Features

- view own profile (all roles)
- edit own profile (all roles)
- self-suspend account (all roles except admin)
- admin: view all users
- admin: create new user
- admin: update other users
- admin: change account status (active/inactive/suspended)
- admin: assign and revoke roles
- RBAC enforcement on all routes
- blocked login for suspended users
- safety rule: cannot suspend last active admin

## API Endpoints

### Profile (all authenticated users)

- GET /profile/me — view own profile
- PUT /profile/me — update own profile
- PUT /profile/me/suspend — suspend own account (non-admin only)

### Admin (admin only)

- GET /admin/users — list all users
- POST /admin/users — create user
- PUT /admin/users/:userId — update user
- PUT /admin/users/:userId/status — change account status
- GET /admin/rbac/roles — list available roles
- PUT /admin/rbac/users/:userId/roles — assign/revoke roles

## RBAC Rules

- all roles can view and edit their own profile
- all non-admin roles can suspend their own account
- admin cannot suspend their own account
- only admin can access /admin/* routes
- non-admin users get redirected to /unauthorized
- at least one active admin must always exist

## Screenshots

1. profile page
2. edit profile page
3. admin users page
4. create user page
5. edit user page
6. role assignment page
7. account status page
8. unauthorized access attempt
9. admin navigation (sidebar)
10. non-admin navigation (sidebar)
