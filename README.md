# 🌱 GreenMind Backend API

GreenMind is an AI-powered agricultural backend that helps farmers manage crop-related data and provides structured APIs for farming insights.

---

## 🚀 Tech Stack

- Node.js
- Express.js
- MongoDB (Mongoose)
- Zod (validation)
- Morgan (logging)
- Helmet (security)
- CORS
- express-rate-limit

---

## 📁 Project Structure

- `server.js` — app entrypoint
- `src/config/db.js` — MongoDB connection
- `src/controllers/` — request handlers (`farmerController`)
- `src/models/` — Mongoose models (`Farmer.js`)
- `src/routes/` — Express route definitions (`farmerRoutes.js`)
- `src/validators/` — request validation (`farmerValidator.js`)
- `src/middlewares/` — middleware (error handler)
- `src/utils/` — helpers (`apiResponse.js`, `AppError.js`)
- `get-farmers.js`, `post-farmer.js` — small local scripts for quick testing

---

## ⚙️ Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` in the project root with at least:

```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@cluster0/...  # URL-encode special chars in password
```

3. Run the server in development:

```bash
npm run dev
# or
node server.js
```

> Note: This project uses ESM modules (`"type": "module"` in `package.json`).

---

## 📡 Available API Endpoints

- `GET /api/farmers` — Fetch farmers (supports `page`, `limit`, `cropType`, `location` query params)
- `POST /api/farmers` — Create a farmer (validated via Zod). Required fields: `name`, `email`, `cropType`, `location`.

Example: fetch first page with two items

```bash
curl 'http://localhost:5000/api/farmers?page=1&limit=2'
```

Or run the helper script:

```bash
node get-farmers.js
```

To post via helper script:

```bash
node post-farmer.js
```

---

## ✅ Notes

- Helmet, CORS, and a basic rate limiter are enabled in `server.js`.
- Responses are standardized via `src/utils/apiResponse.js` and errors use `AppError` + centralized error middleware.
- The `.env` file is intentionally excluded from the repo; add a `.env.example` when sharing.

---

If you'd like, I can:
- Add a `.env.example` file
- Commit and push these changes
- Add API examples for Postman/HTTPie

---

## ⚙️ Setup Instructions

### 1. Clone repo
```bash
git clone https://github.com/melakatharun/GreenMind8
cd GreenMind8/backend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Create `.env`
Create a `.env` file in the `backend` folder with at least:
```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@cluster0/...  # URL-encode special chars in the password
```

### 4. Run the server
```bash
npm run dev
# or
node server.js
```
