# Task Manager App

A full-stack mobile application for managing projects and tasks.

🔗 **Live API:** https://your-backend.railway.app  
📱 **Mobile App:** Download APK or scan Expo QR

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React Native (Expo) |
| State | Redux Toolkit |
| Backend | Node.js + Express |
| Database | MongoDB Atlas |
| Auth | OTP Email + JWT |
| API | Axios |

---

## ✨ Features

- 📧 OTP-based email authentication
- 🔐 JWT session persistence
- 📁 Create, view, delete projects
- ✅ Create, complete, delete tasks
- 📅 Due date support
- 🌙 Light/Dark mode
- 🌐 Works on Android, iOS and Web

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB Atlas account
- Expo Go app (for mobile)

### Backend Setup
```bash
cd backend
npm install
```

Create `backend/.env`:
```
MONGODB_URI=your_mongodb_atlas_uri
JWT_SECRET=your_secret_key
PORT=5000
SMTP_USER=your_gmail@gmail.com
SMTP_PASS=your_gmail_app_password
```

```bash
npm run dev
```
Server runs at `http://localhost:5000`

### Mobile Setup
```bash
cd mobile
npm install
```

Create `mobile/.env`:
```
EXPO_PUBLIC_API_URL=http://YOUR_PC_IP:5000
```

```bash
npx expo start
```
- Press `w` → opens in browser
- Scan QR with Expo Go → opens on phone

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/request-otp | Send OTP to email |
| POST | /api/auth/verify-otp | Verify OTP, get JWT |

### Projects
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/projects | Get all projects |
| POST | /api/projects | Create project |
| DELETE | /api/projects/:id | Delete project |

### Tasks
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/tasks?projectId=X | Get tasks |
| POST | /api/tasks | Create task |
| PATCH | /api/tasks/:id | Update status |
| DELETE | /api/tasks/:id | Delete task |

---

## 📁 Project Structure

task-manager/
├── backend/
│   ├── controllers/     # Route handlers
│   ├── middleware/      # JWT auth
│   ├── models/          # Mongoose schemas
│   ├── routes/          # Express routes
│   └── server.js
└── mobile/
├── components/      # Reusable UI
├── screens/         # App screens
├── services/        # Axios API
└── store/
└── slices/      # Redux slices
---

## 💡 Design Decisions

- **OTP auth** — simpler and more secure than passwords for demo
- **MongoDB** — flexible schema for rapid development
- **Redux Toolkit** — clean and scalable state management
- **Separated styles** — `.styles.js` files keep components clean

---

## 👨‍💻 Author
Vinay — Built as part of a web developer assignment