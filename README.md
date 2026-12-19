# TaskFlow – Full-Stack Task Management Application

This repository contains a React frontend and an Express/MongoDB backend with JWT authentication and task CRUD operations.

## Requirements
- Node.js 20+
- MongoDB local installation or MongoDB Atlas account
- VS Code

## Project structure
```text
TaskFlow_FullStack_Assignment/
├── backend/
│   ├── src/
│   │   ├── config/db.js
│   │   ├── middleware/auth.js
│   │   ├── middleware/errorHandler.js
│   │   ├── models/User.js
│   │   ├── models/Task.js
│   │   ├── routes/authRoutes.js
│   │   ├── routes/taskRoutes.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── src/
    │   ├── api.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── styles.css
    ├── index.html
    └── package.json
```

## 1. Configure the backend
Open a terminal in VS Code and run:
```bash
cd backend
npm install
```
Copy `.env.example` to `.env`, then edit the values:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/taskflow_db
JWT_SECRET=replace_this_with_a_long_random_secret
JWT_EXPIRES_IN=1d
CLIENT_URL=http://localhost:5173
```
For MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string. Never upload `.env` to GitHub.

Start backend:
```bash
npm run dev
```
Expected terminal messages:
```text
MongoDB connected
API running at http://localhost:5000
```

## 2. Start the frontend
Open a second VS Code terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL shown in the terminal, usually http://localhost:5173.

## 3. Use the application
1. Create an account using the Sign up tab.
2. Sign in. The JWT is stored in browser session storage and attached as `Authorization: Bearer <token>` to protected API requests.
3. Add, edit, complete, and delete tasks.
4. Use Logout to end the session.

## API endpoints
| Method | Endpoint | Authentication | Purpose |
|---|---|---|---|
| POST | `/api/auth/signup` | No | Create account |
| POST | `/api/auth/login` | No | Login and return JWT |
| GET | `/api/auth/me` | Yes | Get current user |
| GET | `/api/tasks` | Yes | List current user's tasks |
| POST | `/api/tasks` | Yes | Create task |
| GET | `/api/tasks/:id` | Yes | Get one task |
| PUT | `/api/tasks/:id` | Yes | Replace editable task fields |
| PATCH | `/api/tasks/:id` | Yes | Update task fields/status |
| DELETE | `/api/tasks/:id` | Yes | Delete task |

## Database initialization
MongoDB creates the `taskflow_db` database and collections automatically when the first user or task is saved. The application creates:
- `users`: name, email, hashed password, timestamps
- `tasks`: owner, title, description, dueDate, isCompleted, timestamps

Passwords are hashed with bcrypt before storage. JWT_SECRET is used to sign and verify tokens.

## Troubleshooting
- `MongoDB connection failed`: make sure MongoDB is running and `MONGODB_URI` is correct.
- `EADDRINUSE`: another process is using port 5000; stop it or change `PORT`.
- CORS error: check `CLIENT_URL` and restart the backend after editing `.env`.
- `401 Unauthorized`: log in again; the session token may have expired.

## Submission reminders
- Capture screenshots of signup/login, dashboard, add/edit task, and source code.
- Create a public GitHub repository and push the project. Do not upload `.env` or `node_modules`.
- Add the GitHub URL and your own screenshots to the report.
