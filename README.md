# User Data Registration & Management System

This is a backend-only project built with **Node.js** and **Express.js** for the **Ostad Module 21 Assignment**. It provides a secure system for user registration, authentication (JWT + Cookies), and full profile management (CRUD operations).

## 📌 Assignment Requirements Covered:
1. User Registration API
2. User Login API
3. User Authentication via JWT Token + Cookie
4. User Single Profile Read API
5. All User Profile Read API
6. Single User Profile Update API
7. Delete Single User API

---

## 📂 Project Structure
Based on the implementation, the project follows this directory structure:

```text
├── src/
│   ├── configs/
│   │   ├── db.config.js       # Database connection logic
│   │   └── jwt.config.js      # JWT encoding/decoding logic
│   ├── controllers/
│   │   └── auth.controller.js # Logic for Register, Login, Logout, and Profile CRUD
│   ├── middlewares/
│   │   └── auth.middleware.js # JWT Cookie verification middleware
│   ├── models/
│   │   └── user.model.js      # Mongoose Schema (Mandatory fields included)
│   └── routes/
│       └── auth.route.js      # API route definitions
├── .env                       # Environment variables (Private)
├── .gitignore                 # Files to ignore in Git
├── package.json               # Dependencies and scripts
└── server.js                  # Application entry point

```

## 🛠️ Tech Stack
Runtime: Node.js
Framework: Express.js
Database: MongoDB (Mongoose)
Security: JWT (jsonwebtoken), Bcryptjs (Password Hashing)
Session: Cookie-parser (HTTP-only Cookies)

## 📑 API Documentation
### Authentication
Method	Endpoint	Description	Access
- POST	/api/user-register	Create a new user account	Public
- POST	/api/user-login	Login and set JWT Cookie	Public
- POST	/api/user-logout	Clear the JWT Cookie	Private
### User Profiles
Method	Endpoint	Description	Access
- GET	/api/single-user	Read logged-in user's profile	Private
- GET	/api/all-users	Read all users (Newest first)	Private
- PUT	/api/update-user	Update logged-in user's data	Private
- DELETE	/api/delete-user	Delete logged-in user's account	Private

## 🔒 Security Features
Password Hashing: Passwords are encrypted using bcryptjs before being saved to the database.
JWT Security: Tokens are stored in HTTP-only cookies to prevent XSS (Cross-Site Scripting) attacks.
Data Privacy: The "All Users" list only displays names to prevent NID and Phone number leaks to other users.
Ownership Protection: Users can only update or delete their own specific profiles.

## 📝 Submission Details
- Assignment: Module 21 Assignment
- Platform: Ostad
- Requirements Covered: Registration, Login, JWT+Cookie Auth, Single Profile Read, All Profiles Read, Profile Update, and Profile Delete.

## 👤 Author
- Name: Tasklin_M_Mubassir
- Batch: Ostad MERN Batch 12
- Assignment: Module 21

