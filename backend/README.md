# CertiGuard AI — Backend

> **Python · Flask · SQLite · JWT Authentication**  
> AI-powered certificate forgery detection & secure verification platform.

---

## 📂 Project Structure

```
backend/
├── app.py                  ← Flask app factory + entry point
├── config.py               ← Environment-driven configuration
├── extensions.py           ← Shared Flask extension instances (db, jwt, cors)
├── requirements.txt        ← Python dependencies
├── .env                    ← Environment variables (never commit)
│
├── models/
│   ├── user_model.py       ← User ORM model (bcrypt passwords)
│   └── certificate_model.py← Certificate ORM model
│
├── routes/
│   ├── auth_routes.py      ← POST /api/auth/register & login
│   ├── user_routes.py      ← GET/PUT /api/user/profile
│   └── verify_routes.py    ← POST/GET/DELETE /api/verify/*
│
├── services/
│   ├── auth_service.py     ← Registration & login business logic
│   └── verification_service.py ← Upload, analyse, CRUD certs
│
├── utils/
│   ├── validators.py       ← Email, password, phone, username validators
│   └── jwt_handler.py      ← Token generation & identity helpers
│
├── database/               ← SQLite DB lives here (auto-created)
└── uploads/                ← Uploaded certificate files (auto-created)
```

---

## ⚡ Quick Start

### 1. Create & activate a virtual environment

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate

# macOS / Linux
source venv/bin/activate
```

### 2. Install dependencies

```bash
pip install -r requirements.txt
```

### 3. Configure environment

Copy `.env` and update values as needed (the defaults work for local dev):

```bash
# Already present — edit SECRET_KEY & JWT_SECRET_KEY for production
```

### 4. Run the development server

```bash
python app.py
```

Server starts at **http://127.0.0.1:5000**

---

## 🔑 API Endpoints

### Auth

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Create new account | ❌ |
| POST | `/api/auth/login` | Login → JWT token | ❌ |
| GET  | `/api/auth/health` | Health check | ❌ |

### User

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET  | `/api/user/profile` | Get profile | ✅ JWT |
| PUT  | `/api/user/profile` | Update profile | ✅ JWT |
| DELETE | `/api/user/account` | Delete account | ✅ JWT |

### Verification

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/verify/upload` | Upload & analyse cert | ✅ JWT |
| GET  | `/api/verify/history` | List all user certs | ✅ JWT |
| GET  | `/api/verify/<id>` | Single cert details | ✅ JWT |
| DELETE | `/api/verify/<id>` | Delete cert record | ✅ JWT |

---

## 🔐 Authentication

All protected routes require the `Authorization` header:

```
Authorization: Bearer <your_jwt_token>
```

Token lifetime is **24 hours** (configurable via `JWT_ACCESS_TOKEN_EXPIRES` in `.env`).

---

## 🔮 Next Steps (Part 2)

- Plug in real AI/ML model inside `services/verification_service.py → analyse_certificate()`
- Add password-reset email flow
- Add profile image upload to `/api/user/profile` (multipart)
- Add pagination to `/api/verify/history`
- Switch SQLite → PostgreSQL for production
