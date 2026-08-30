# 📝 Full-Stack Blog Application

A full-stack blog application built with React, Tailwind CSS, Node.js, Express.js, and MongoDB.

## ✨ Features

- User Registration & Login
- JWT Authentication
- Create, Read, Update & Delete Blogs
- My Blogs
- Blog Details
- Ownership-based authorization
- Protected routes
- Responsive UI
- 404 Not Found page

## 🛠️ Tech Stack

**Frontend:** React.js, Tailwind CSS, React Router, Vite

**Backend:** Node.js, Express.js, JWT, bcrypt

**Database:** MongoDB, Mongoose

## 📂 Project Structure

```text
blog-application/
├── backend/
├── frontend/
└── README.md
```

## ⚙️ Setup

### Backend

```bash
cd backend
npm install
```

Create `.env`:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
```

Start backend:

```bash
node server.js
```

Backend runs on:

```text
http://localhost:5000
```

### Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get current user |
| GET | `/api/blogs` | Get all blogs |
| GET | `/api/blogs/:id` | Get single blog |
| POST | `/api/blogs` | Create blog |
| PUT | `/api/blogs/:id` | Update own blog |
| DELETE | `/api/blogs/:id` | Delete own blog |

## 📸 Screenshots

Add screenshots of:

- Home
- Login
- Register
- Create Blog
- Blog Details
- Edit Blog
- My Blogs
- 404 Page

## 🌐 GitHub

**Repository:**  
`https://github.com/YOUR-GITHUB-USERNAME/blog-application`

## 👩‍💻 Author

**Name:** Pari  
**Course:** B.Tech CSE  
**Roll No.:** 28240260

Built for educational/project purposes.