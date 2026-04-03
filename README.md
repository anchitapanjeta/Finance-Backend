# 💰 Finance Backend API

A secure backend system for managing personal financial records with authentication, CRUD operations, and dashboard insights.

---

## 🚀 Features

* User Authentication (Register & Login)
* JWT-based Authorization
* Role-Based Access Control (Viewer, Analyst, Admin)
* Protected Routes
* Create, Read, Update, Delete (CRUD) for financial records
* Filtering support for records (by type and category using query parameters)
* Dashboard Summary (Income, Expense, Balance)
* Transaction Properties (Status, Payment Method)
* Error Handling with try-catch
* Clean API Responses

---

## 🛠 Tech Stack

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT (Authentication)
* bcrypt.js (Password hashing)

---

## 📌 API Endpoints

### 🔐 Auth Routes

* POST `/api/auth/register` → Register user
* POST `/api/auth/login` → Login user

---

### 💳 Record Routes

* POST `/api/records/create` → Create record
* GET `/api/records` → Get all records
* PUT `/api/records/update/:id` → Update record
* DELETE `/api/records/delete/:id` → Delete record
* GET `/api/records/summary` → Get dashboard summary

---

## ⚙️ Setup Instructions

1. Clone the repository
2. Install dependencies:

   ```
   npm install
   ```
3. Create a `.env` file:

   ```
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   ```
4. Run the server:

   ```
   npm start
   ```

---

## 📊 Example Summary Response

```json
{
  "income": 7000,
  "expense": 3000,
  "balance": 4000
}
```

---
## 🧠 Assumptions

- Role-based access control implemented with three roles: Viewer, Analyst, Admin
- JWT used for authentication and secure API access
- MongoDB used for data persistence
- Basic input validation added for required fields
- Only Admin users can create, update, and delete records

---
## 👩‍💻 Author

Anchita Panjeta
