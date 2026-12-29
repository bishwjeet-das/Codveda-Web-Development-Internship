# Codveda Technology — Level 3 (Advanced)

**Internship Domain:** Web Development  
**Duration:** 27 December 2026 – 27 January 2027  
**Level:** 3 — Advanced  
**Selected Tasks:** Task 1 and Task 2

---

## 1. Selected Assignments

| Task   | Project                                | Folder                                | Status    |
| ------ | -------------------------------------- | ------------------------------------- | --------- |
| Task 1 | Full-Stack CRUD Application (`TaskFlow`) | `level-3-advanced/fullstack-crud-auth` | Completed |
| Task 2 | User Authentication System (JWT + bcrypt) | `level-3-advanced/fullstack-crud-auth` | Completed |

---

## 2. Task 1 — Full-Stack CRUD Application

### Objective

Create a full-stack web application with CRUD functionality connecting a React frontend to an Express REST API and MongoDB database.

### Implemented Features

- **Backend REST API (`server/`):** Express 4 + Mongoose 8 API providing `GET /api/tasks`, `GET /api/tasks/stats`, `GET /api/tasks/:id`, `POST /api/tasks`, `PUT /api/tasks/:id`, `PATCH /api/tasks/:id/status`, and `DELETE /api/tasks/:id`.
- **Frontend Dashboard (`client/`):** React 18 + Vite 6 interface with live summary stats, search, status tabs, priority filter, sorting, quick status cycling, create/edit modal, delete confirmation, and toast notifications.
- **Database Modeling:** Mongoose `Task` schema with validation constraints, timestamps, and compound indexes scoped to `owner`.

---

## 3. Task 2 — User Authentication System

### Objective

Implement user registration, login, password hashing, and JWT-protected routes for a web application.

### Implemented Features

- **Auth Endpoints:** `POST /api/auth/register`, `POST /api/auth/login`, and protected `GET /api/auth/me`.
- **Password Security:** Automatic `bcryptjs` hashing via Mongoose pre-save hook and `select: false` so hashes are never returned in JSON responses.
- **JWT Session Management:** Signed JSON Web Tokens verified via `Authorization: Bearer <token>` middleware, protecting all task endpoints and enforcing strict per-user ownership.
- **Hardening:** `helmet` security headers, CORS origin allowlist from `CLIENT_URL`, `express-rate-limit` on auth routes, and centralized error handling.

---

## 4. Progress Log

| Date       | Activity                                | Notes                                                |
| ---------- | --------------------------------------- | ---------------------------------------------------- |
| 29/12/2026 | Built TaskFlow MERN backend & frontend  | Express + MongoDB + JWT API and React 18 dashboard   |
| 29/12/2026 | Installed dependencies & verified build | Server syntax checks and client Vite build passed    |
| 29/12/2026 | Updated Level 3 & root documentation    | Segregated Level 3 README and root overview updated  |

---

**Author:** Bishwjeet Das  
**GitHub:** [Codveda-Web-Development-Internship](https://github.com/bishwjeet-das/Codveda-Web-Development-Internship)
