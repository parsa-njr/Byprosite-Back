# ByPro Backend

Backend service built with **Node.js**, **Express**, and **TypeScript** for managing business operations and integrations.

---

## 🚀 Tech Stack

* **Node.js**
* **Express.js 5**
* **TypeScript**
* **Sequelize ORM**
* **Microsoft SQL Server**
* **Redis (ioredis)**
* **JWT Authentication**
* **Multer** (File Upload)
* **Axios**
* **Winston** (Logging)
* **Node Cron**
* **Joi** (Validation)

---

## 📦 Installation

Clone the repository:

```bash
git clone https://github.com/your-username/bypro.git
cd bypro
```

Install dependencies:

```bash
npm install
```

---

## ⚙️ Environment Variables

Create a `.env` file in the project root.

Example:

```env
PORT=3000

DB_HOST=
DB_PORT=
DB_NAME=
DB_USER=
DB_PASSWORD=

JWT_SECRET=

REDIS_HOST=
REDIS_PORT=
REDIS_PASSWORD=
```

> Fill these values based on your environment.

---

## 🛠 Available Scripts

Start development server:

```bash
npm run dev
```

Build the project:

```bash
npm run build
```

Run the production build:

```bash
npm start
```

---

## 📁 Project Structure

```
src/
│
├── config/          # Configuration
├── controllers/     # Route handlers
├── middlewares/     # Express middlewares
├── models/          # Sequelize models
├── routes/          # API routes
├── services/        # Business logic
├── utils/           # Helper functions
├── validators/      # Joi validation schemas
├── jobs/            # Cron jobs
└── server.ts        # Application entry point
```

---

## 🔐 Authentication

Authentication is handled using **JSON Web Tokens (JWT)**.

Protected endpoints require:

```
Authorization: Bearer <access_token>
```

---

## 🗄 Database

The application uses **Microsoft SQL Server** with **Sequelize** as the ORM.

For local development or testing, **SQLite** is also available.

---

## 📂 File Upload

File uploads are handled using **Multer**.

---

## 📅 Scheduled Tasks

Background jobs are managed using **node-cron**.

---

## 📊 Logging

Application logs are managed using **Winston**.

---

## 🧪 Validation

Incoming requests are validated using **Joi** to ensure consistent and secure API input.

---

## 📡 API

Example base URL:

```
http://localhost:3000/api
```

Example request:

```http
GET /api/health
```

Response:

```json
{
  "success": true
}
```

---

## 📜 License

This project is licensed under the ISC License.
