# 🏋️ Fit Plan Hub – MERN Stack Fitness Platform

**Fit Plan Hub** is a full-stack fitness platform built using the **MERN Stack** that connects trainees with certified trainers. Users can explore fitness plans, manage subscriptions, access role-based dashboards, and interact with trainers through a modern and responsive interface.

---

## 🚀 Features

### 🌐 Visitor
- Browse fitness plans
- View trainer profiles
- Register & Login

### 👤 Trainee
- Subscribe to fitness plans
- Follow trainers
- Access subscribed content
- Manage profile & dashboard

### 🧑‍🏫 Trainer
- Create & manage fitness plans
- View followers & subscribers
- Post fitness updates
- Manage trainer dashboard

### 🔐 Authentication & Authorization
- JWT-based authentication
- Protected routes
- Role-based access control
- Dynamic dashboard rendering

---

## 🛠️ Tech Stack

### Frontend
- **React.js**
- **Vite**
- **React Router DOM**
- **Tailwind CSS**
- **Axios**

### Backend
- **Node.js**
- **Express.js**
- **MongoDB**
- **Mongoose**
- **JWT Authentication**
- **bcrypt.js**

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone https://github.com/your-username/fit-plan-hub.git
cd fit-plan-hub
```

---

## 🔹 Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:  
`http://localhost:5173`

---

## 🔹 Backend Setup

```bash
cd backend
npm install
node server.js
```

Backend runs on:  
`http://localhost:5000`

---

## 🔑 Environment Variables

Create a `.env` file inside the **backend** folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

---

## 📡 Core Functionalities

- User Authentication
- Role-Based Dashboards
- Fitness Plan Management
- Trainer Following System
- Protected Routes
- API Integration
- Responsive UI

---

