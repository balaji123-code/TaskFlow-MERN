# TaskFlow – MERN Task Management Application

A full-stack task management application built using the MERN stack, designed to help users organize, track, and manage their daily tasks efficiently.

## Overview

TaskFlow provides an intuitive dashboard where users can create tasks, set priorities, assign due dates, track progress, and manage their workload.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| API | REST API |

## Features

- User registration and login
- Secure password hashing
- JWT-based authentication
- Create, view, update, and delete tasks
- Task priority management
- Task status tracking
- Search and filter functionality
- Due dates and overdue task tracking
- Dashboard with task statistics
- Responsive user interface

## Project Structure

```text
TaskFlow/
├── backend/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   └── server.js
├── frontend/
│   ├── src/
│   ├── index.html
│   └── vite.config.js
├── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js
- MongoDB
- npm

### Steps

1. Clone the repository:

   `git clone https://github.com/balaji123-code/TaskFlow-MERN.git`

2. Navigate to the project directory:

   `cd TaskFlow`

3. Install dependencies:

   `npm install`

   `npm run install:all`

4. Configure environment variables using `backend/.env.example`.

5. Start the development servers:

   `npm run dev`

6. Open the frontend at `http://localhost:5173`.

## API Overview

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register a user |
| POST | /api/auth/login | Authenticate a user |
| GET | /api/tasks | Retrieve user tasks |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## Security

- Password hashing using bcrypt
- JWT-based authentication
- Protected task routes
- User-specific task access
- Express security middleware

## Testing Status

The project has not yet been locally executed or functionally tested. Testing and verification remain pending.

## Future Enhancements

- Automated testing
- Password reset functionality
- Email notifications
- Pagination
- Cloud deployment

## Code0 Development Record

Document actual Code0 extension usage, prompts, generated changes, and screenshots here after performing the corresponding activities.

---

**Project:** TaskFlow – MERN Task Management Application  
**Repository:** https://github.com/balaji123-code/TaskFlow-MERN 
