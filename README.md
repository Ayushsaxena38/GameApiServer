# 🎮 Game API

A scalable and secure **RESTful backend API** built with **NestJS** for managing game data.  
The project includes **JWT authentication**, **automatic database seeding**, **CSV bulk imports**, and **Swagger-powered API documentation**.

---

## ✨ Key Highlights

- ✅ Production-ready NestJS architecture
- 🔐 Secure JWT-based authentication
- 📦 Automatic & manual database seeding
- 📄 CSV bulk upload support
- 🧩 Advanced validation & exception handling
- 📘 Interactive Swagger API documentation

---

## 🚀 Features

### 🔐 Authentication
- User **Signup & Login** using JWT
- Secure password hashing
- Protected routes using JWT Guards

### 🎮 Game Management
- Full **CRUD operations**
- Filtering, sorting, and search support
- Clean DTO-based validation

### 🌱 Database Seeding
- **Automatic seeding** on server startup if the database is empty
- **Manual CSV upload** endpoint for bulk insertion

### 📂 File Upload & Validation
- CSV file uploads using **Multer**
- MIME type validation (`text/csv`, `application/vnd.ms-excel`)
- Structured CSV parsing using **csv-parser**

### 📘 API Documentation
- Swagger (OpenAPI) integration
- Request/response schemas with examples
- JWT authorization via Swagger UI
- check the documentation at http://localhost:3000/api/docs

---

## 🛠 Tech Stack

| Category        | Technology |
|-----------------|------------|
| Framework       | NestJS (Node.js) |
| Language        | TypeScript |
| ORM             | Sequelize |
| Database        | PostgreSQL |
| Authentication  | JWT |
| File Handling   | Multer, csv-parser |
| Documentation   | Swagger (OpenAPI) |

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/Ayushsaxena38/GameApiServer
cd GameApiServer
