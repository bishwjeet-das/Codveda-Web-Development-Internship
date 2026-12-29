<div align="center">

# Level 3 — Advanced

**Full-Stack CRUD Application & JWT User Authentication System**

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![React](https://img.shields.io/badge/React%2018-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![JWT](https://img.shields.io/badge/JWT%20Auth-FF5A1F?style=for-the-badge&logo=jsonwebtokens&logoColor=white)](https://jwt.io/)
[![Status](https://img.shields.io/badge/Status-Completed-22C55E?style=for-the-badge)](#contributions)

*Codveda Technology Web Development Internship · Level 3 Summary*

</div>

---

## Contributions

| Task | Project | Highlights | Details |
| :--- | :--- | :--- | :--- |
| **Task 1** | **Full-Stack CRUD Application (`TaskFlow`)** | Node.js + Express REST API backed by MongoDB (Mongoose) with full create/read/update/delete, live stats, search, filter, sort, and a React 18 + Vite 6 dashboard | [`fullstack-crud-auth/README.md`](fullstack-crud-auth/README.md) |
| **Task 2** | **User Authentication System** | Registration & login endpoints, `bcryptjs` password hashing, signed JWT auth middleware guarding private routes, ownership-scoped queries, rate limiting & `helmet` headers | [`fullstack-crud-auth/README.md`](fullstack-crud-auth/README.md) |

---

## Key Highlights

- **MERN Stack Architecture** — Clean separation between the Express/MongoDB REST API (`server/`) and the React 18 + Vite 6 client (`client/`).
- **Security Best Practices** — `bcryptjs` salted hashing, `select: false` on password field, signed JWT verification middleware, `express-rate-limit` on auth routes, `helmet` headers, and strict CORS allowlisting.
- **Responsive Dashboard** — Live stats bar, status pills with quick cycling, priority & sort filters, debounced search, create/edit modal, delete confirmation, and toast notifications.

---

## Screenshots

### Authentication (Sign In / Create Account)
![TaskFlow Sign In Page](screenshots/auth-page.jpg)

### Task Dashboard
![TaskFlow Dashboard](screenshots/dashboard.jpg)

### Create New Task Modal
![TaskFlow Create New Task Modal](screenshots/create-task-modal.png)

---

## Folder Structure

```text
level-3-advanced/
├── fullstack-crud-auth/
│   ├── server/             # Express + MongoDB + JWT REST API
│   ├── client/             # React 18 + Vite 6 frontend dashboard
│   └── README.md           # Setup guide & full API reference
├── screenshots/            # Application screenshots
└── README.md
```

---

## Related Documentation

- Full Level 3 specification: [`../documentation/LEVEL_3_ADVANCED.md`](../documentation/LEVEL_3_ADVANCED.md)
- Repository overview: [`../README.md`](../README.md)

<div align="center">
  <sub>Completed by <strong>Bishwjeet Das</strong> · Codveda Technology Web Development Internship</sub>
</div>
