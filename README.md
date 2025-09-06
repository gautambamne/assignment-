Full Stack Assessment Assignment
📌 Project Overview
This repository contains the solution for the FullStack Assessment, consisting of:

Frontend: Creative Portfolio Website

Backend: User Authentication & Role-Based Access API

🖥️ Tech Stack Used
Frontend (Portfolio Website)
React.js – Component-based UI development

HTML5 / CSS3 / JavaScript (ES6+) – Core web technologies

TailwindCSS – Styling & responsiveness

Framer Motion / CSS Animations – For creative animations

React Router – Navigation and routing

Axios / Fetch API – For API requests

Dark/Light Mode Toggle – Custom feature for UI enhancement

Responsive Design – Mobile-first, hamburger navigation

Backend (Authentication API)
Node.js – Runtime environment

Express.js – REST API framework

MongoDB – Database

Mongoose – Database ORM/ODM

JWT (JSON Web Tokens) – Authentication & authorization

bcrypt.js – Password hashing for security

CORS & dotenv – Middleware and environment configuration

Role-Based Access Control – Admin/User permissions

🚀 Features
Frontend Features
Modern homepage with hero section (name/title)

Projects section with data from API/JSON file

Contact form with validation (name, email, message)

Creative feature: Dark/Light mode & animations

Fully responsive design (desktop + mobile)

Backend Features
User Authentication: Register, Login, Logout

Role-based access: Admin vs User routes

Protected routes using JWT

Error handling: Invalid credentials, unauthorized access, expired tokens

Password security using bcrypt

(Optional Bonus): Refresh tokens, password reset, last login logging

⚙️ Setup Instructions
Clone Repository
git clone [https://github.com/gautambamne/assignment-.git](https://github.com/gautambamne/assignment-.git)
cd assignment-

Frontend Setup
cd frontend
npm install
npm start # Runs on http://localhost:3000

Backend Setup
cd backend
npm install
npm run dev # Runs on http://localhost:5000

⚠️ Create a .env file in the backend/ directory with the following:

PORT=5000
MONGO_URI=your_mongo_connection_string
JWT_SECRET=your_secret_key

📡 API Endpoints
Authentication Routes
POST /auth/register → Register new user

POST /auth/login → Login user & issue JWT

POST /auth/logout → Logout user

User Routes
GET /profile → Get logged-in user profile (protected)

DELETE /users/:id → Delete user (admin only)

GET /users → Get all users (admin only)

🏆 Challenges Faced & Solutions
JWT Expiry Handling
Challenge: Initially, when JWT tokens expired, users were getting confusing error messages.

Solution: Added proper middleware to catch TokenExpiredError and return a clean error response with a re-login option.

Role-Based Access Control
Challenge: Normal users were able to access some admin routes.

Solution: Created an authorization middleware that checks the user role before allowing access to admin-only APIs.

Password Hashing Issue
Challenge: While registering users, bcrypt was not hashing correctly due to a missing await.

Solution: Used await bcrypt.hash(password, saltRounds) to securely store passwords.

CORS Errors During API Calls
Challenge: The frontend couldn’t fetch data from the backend because of blocked cross-origin requests.

Solution: Installed and configured the cors package in Express to allow requests from http://localhost:3000.
