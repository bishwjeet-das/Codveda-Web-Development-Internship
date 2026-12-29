<div align="center">

# TaskFlow — Full-Stack CRUD & JWT Auth

**A secure MERN stack task management application built for Codveda Technology Web Development Internship — Level 3 (Tasks 1 & 2).**

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![React](https://img.shields.io/badge/React%2018-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![JWT](https://img.shields.io/badge/JWT%20Auth-FF5A1F?style=for-the-badge&logo=jsonwebtokens&logoColor=white)](https://jwt.io/)

</div>

---

## Screenshots

### Authentication (Sign In / Create Account)
![TaskFlow Sign In Page](../screenshots/auth-page.jpg)

### Task Dashboard
![TaskFlow Dashboard](../screenshots/dashboard.jpg)

### Create New Task Modal
![TaskFlow Create New Task Modal](../screenshots/create-task-modal.png)

---

## Features

### Task 1 — Full-Stack CRUD REST API & Dashboard
- Complete **Create, Read, Update, Delete** lifecycle stored persistently in **MongoDB** via Mongoose.
- Live **Stats Summary** (`Total`, `To Do`, `In Progress`, `Completed`, `High Priority`).
- Query-based **search**, **status tabs**, **priority filter**, and **sorting** (`Newest`, `Oldest`, `Due Date`, `Priority`).
- Quick **status cycling** directly on any task card via `PATCH /api/tasks/:id/status`.
- Accessible Create/Edit modal with client-side + server-side validation and `Escape` dismissal.
- Inline toast feedback and empty/error states.

### Task 2 — User Authentication System
- User **registration** and **login** backed by MongoDB.
- Password hashing via **`bcryptjs`** (automatic Mongoose pre-save hook, `select: false` so hashes never leak in API responses).
- Signed **JSON Web Tokens (JWT)** protecting every `/api/tasks/*` and `/api/auth/me` route.
- Strict **ownership scoping** (`owner: req.user._id`) so users can only view or modify their own tasks.
- Security defaults: `helmet` HTTP headers, CORS origin allowlist, `express-rate-limit` on auth endpoints, and centralized error normalization (Mongoose `CastError`, `ValidationError`, duplicate keys, JWT errors).

---

## API Reference

### Health & Auth

| Method | Endpoint | Auth | Description |
| :--- | :--- | :---: | :--- |
| `GET` | `/api/health` | Public | Server & MongoDB connection state |
| `POST` | `/api/auth/register` | Public | Register a new user & return JWT |
| `POST` | `/api/auth/login` | Public | Verify credentials & return JWT |
| `GET` | `/api/auth/me` | **JWT** | Get current authenticated user profile |

### Tasks (All Protected by `Authorization: Bearer <token>`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/tasks` | List user's tasks (supports `status`, `priority`, `category`, `search`, `sort`) |
| `GET` | `/api/tasks/stats` | Aggregated task metrics for dashboard cards |
| `GET` | `/api/tasks/:id` | Fetch a single task owned by the user |
| `POST` | `/api/tasks` | Create a new task |
| `PUT` | `/api/tasks/:id` | Update an existing task |
| `PATCH` | `/api/tasks/:id/status` | Cycle or set a task's status |
| `DELETE` | `/api/tasks/:id` | Permanently delete a task |

---

## Project Structure

```text
fullstack-crud-auth/
├── server/
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── config/db.js
│       ├── controllers/
│       │   ├── authController.js
│       │   └── taskController.js
│       ├── middleware/
│       │   ├── auth.js
│       │   └── errorHandler.js
│       ├── models/
│       │   ├── Task.js
│       │   └── User.js
│       ├── routes/
│       │   ├── authRoutes.js
│       │   └── taskRoutes.js
│       ├── utils/generateToken.js
│       └── server.js
└── client/
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── components/
        │   ├── AuthPage.jsx
        │   ├── Navbar.jsx
        │   ├── StatsBar.jsx
        │   ├── TaskCard.jsx
        │   ├── TaskModal.jsx
        │   └── Toast.jsx
        ├── context/AuthContext.jsx
        ├── services/api.js
        ├── App.jsx
        ├── index.css
        └── main.jsx
```

---

## Setup & Run Locally

### 1. Start MongoDB
Ensure a local MongoDB instance is running (e.g., `mongod`) **or** use a free [MongoDB Atlas](https://www.mongodb.com/atlas) connection string.

### 2. Configure & Start Backend (`server/`)
```bash
cd level-3-advanced/fullstack-crud-auth/server
cp .env.example .env      # Set MONGODB_URI and a strong random JWT_SECRET
npm install
npm run dev               # Runs on http://localhost:5000
```

### 3. Start Frontend (`client/`)
```bash
cd level-3-advanced/fullstack-crud-auth/client
npm install
npm run dev               # Runs on http://localhost:5173 (proxies /api to :5000)
```

---

## Author

**Bishwjeet Das**  
Email: [bis51991214@gmail.com](mailto:bis51991214@gmail.com) · GitHub: [@bishwjeet-das](https://github.com/bishwjeet-das)
