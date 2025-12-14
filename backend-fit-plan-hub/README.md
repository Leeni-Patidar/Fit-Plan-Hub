Fit Plan Hub – Backend (MERN Stack)

This repository contains the backend API for Fit Plan Hub, a fitness platform that connects trainees with trainers, manages fitness plans, subscriptions, and simulated payments. The backend is built using the MERN stack (MongoDB, Express, React, Node.js), focusing on scalability, role-based access, and clean architecture.

# Tech Stack

Node.js – Runtime environment

Express.js – Backend framework

MongoDB – NoSQL database

Mongoose – ODM for MongoDB

JWT (JSON Web Token) – Authentication & authorization

bcryptjs – Password hashing

dotenv – Environment variable management 

# Authentication & Roles

Authentication is handled using JWT. The platform supports multiple roles:

Visitor – Can browse plans and trainers

Trainee – Can subscribe to plans and follow trainers

Trainer – Can create and manage fitness plans

# Environment Variables

Create a .env file in the root directory and add:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key

# Getting Started
1️⃣ Install Dependencies
npm install
2️⃣ Run the Server
npm start 
or (for development with nodemon):
npm run dev

Server will start at:http://localhost:5000

# API Testing

Postman