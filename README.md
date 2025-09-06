# 📌 Project Overview  

This repository contains the solution for the **FullStack Assessment**, consisting of:  
- **Frontend**: Creative Portfolio Website  
- **Backend**: User Authentication & Role-Based Access API  

---

# 🖥️ Tech Stack Used  

### **Frontend (Portfolio Website)**  
- **React.js** – Component-based UI development  
- **HTML5 / CSS3 / JavaScript (ES6+)** – Core web technologies  
- **TailwindCSS** – Styling & responsiveness  
- **Framer Motion / CSS Animations** – For creative animations  
- **React Router** – Navigation and routing  
- **Axios / Fetch API** – For API requests  
- **Dark/Light Mode Toggle** – Custom feature for UI enhancement  
- **Responsive Design** – Mobile-first, hamburger navigation  

### **Backend (Authentication API)**  
- **Node.js** – Runtime environment  
- **Express.js** – REST API framework  
- **MongoDB** – Database  
- **Mongoose** – Database ORM/ODM  
- **JWT (JSON Web Tokens)** – Authentication & authorization  
- **bcrypt.js** – Password hashing for security  
- **CORS & dotenv** – Middleware and environment configuration  
- **Role-Based Access Control** – Admin/User permissions
- **Resend** – For sending mail for verificationcode
  

---

# 📡 API Endpoints  

### **Authentication Routes**  
- `POST /auth/register` → Register new user  
- `POST /auth/login` → Login user & issue JWT  
- `POST /auth/forgot-password` → Forgot user password  
- `POST /auth/verify-password` → Verify user password  
- `POST /auth/refresh-token` → Refresh token
- `POST /auth/resend-verification-code` → Resend verification code  
- `POST /auth/reset-password` → Reset user password  
- `POST /auth/logout` → Logout user  

### **Post Routes**  
- `POST /posts` - Create new post
- `GET /posts/me/my-posts` - Get current user's posts
- `PUT /posts/:id` - Update post by ID
- `DELETE /posts/:id` - Delete post by ID

---

# 🏆 Challenges Faced & Solutions  

### **JWT Expiry Handling**  
- **Challenge**: Initially, when JWT tokens expired, users were getting confusing error messages.  
- **Solution**: Added proper middleware to catch `TokenExpiredError` and return a clean error response with a re-login option.  

### **Role-Based Access Control**  
- **Challenge**: Normal users were able to access some admin routes.  
- **Solution**: Created an authorization middleware that checks the user role before allowing access to admin-only APIs.  

### **Password Hashing Issue**  
- **Challenge**: While registering users, bcrypt was not hashing correctly due to a missing `await`.  
- **Solution**: Used `await bcrypt.hash(password, saltRounds)` to securely store passwords.  

### **CORS Errors During API Calls**  
- **Challenge**: The frontend couldn’t fetch data from the backend because of blocked cross-origin requests.  
- **Solution**: Installed and configured the `cors` package in Express to allow requests from `http://localhost:3000`.  

---
# ⚙️ Setup Instructions  

Follow these steps to run the project locally:  

---

## 1. Clone Repository  
```bash
git clone https://github.com/gautambamne/assignment-.git
cd assignment-
```
frontend setup
```bash
cd frontend
npm install
npm start   # Runs on http://localhost:3000
```
backend setup
```bash
cd backend
npm install
npm run dev   # Runs on http://localhost:5000
```

Environment variables
```bash
PORT = 5000
NODE_ENV = "development"

DATABASE_URL = "" 

ACCESS_TOKEN_SECRET= ""
REFRESH_TOKEN_SECRET= ""

RESEND_API_KEY=""
FROM_EMAIL=""
```
