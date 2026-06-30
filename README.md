# ⚡ RAGURAM A – Portfolio Website

A full-stack personal portfolio for **RAGURAM A**, Computer Science Engineer at KIOT, Salem.

Built with a futuristic dark-mode cyber aesthetic — glassmorphism cards, neon highlights, Framer Motion animations.

---

## 🛠️ Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React.js + Vite + Tailwind CSS + Framer Motion |
| Backend | Node.js + Express.js |
| Database | MongoDB (Mongoose) |
| Deployment | Vercel (frontend) · Render (backend) · MongoDB Atlas (DB) |

---

## 📁 Project Structure

```
portfolio/
├── frontend/             # React + Vite app
│   ├── src/
│   │   ├── components/   # Navbar, Hero, About, Skills, Projects, Achievements, Contact, Footer, LoadingScreen
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── .env
│
├── backend/              # Express API
│   ├── src/
│   │   ├── config/db.js
│   │   ├── models/       # Project.js, Contact.js
│   │   ├── routes/       # projectRoutes.js, contactRoutes.js
│   │   └── controllers/  # projectController.js, contactController.js
│   ├── server.js
│   ├── seed.js
│   └── .env
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)

### 1. Backend Setup

```bash
cd backend
npm install

# Edit .env with your MongoDB URI:
# MONGODB_URI=mongodb://127.0.0.1:27017/raguram_portfolio
# PORT=5000

# Seed the database with your 5 projects:
node seed.js

# Start the server:
npm run dev    # (nodemon) or: node server.js
```

Backend runs at: **http://localhost:5000**

### 2. Frontend Setup

```bash
cd frontend
npm install

# Edit .env:
# VITE_API_URL=http://localhost:5000

npm run dev
```

Frontend runs at: **http://localhost:3000**

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/projects` | Get all projects |
| POST | `/api/projects` | Add a project |
| DELETE | `/api/projects/:id` | Delete a project |
| POST | `/api/contact` | Submit contact message |
| GET | `/api/contact` | Get all messages (admin) |
| GET | `/api/health` | Health check |

### Example: Add a Project

```bash
curl -X POST http://localhost:5000/api/projects \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My Project",
    "description": "Project description",
    "technologies": ["React", "Node.js"],
    "github": "https://github.com/stoicspidy/my-project",
    "demo": "https://my-project.vercel.app",
    "featured": true,
    "role": "Developer"
  }'
```

---

## ☁️ Deployment

### Frontend → Vercel

```bash
cd frontend
npm run build
# Deploy dist/ folder to Vercel, or connect GitHub repo and set:
# VITE_API_URL=https://your-backend.onrender.com
```

### Backend → Render

1. Push `backend/` folder to GitHub
2. Create a new Web Service on Render
3. Set build command: `npm install`
4. Set start command: `node server.js`
5. Add environment variables:
   - `MONGODB_URI` → MongoDB Atlas connection string
   - `PORT` → 5000
   - `CLIENT_URL` → Your Vercel frontend URL

### Database → MongoDB Atlas

1. Create account at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a free cluster
3. Get the connection string
4. Set `MONGODB_URI` in Render environment vars
5. Whitelist `0.0.0.0/0` in Network Access

---

## 📄 Resume Download

Place your resume PDF at: `frontend/public/resume.pdf`

The "Download Resume" button in the Hero section is already linked to `/resume.pdf`.

---

## 🎨 Design System

| Token | Value |
|---|---|
| Background | `#030712` |
| Surface | `rgba(13,20,36,0.6)` + `backdrop-blur` |
| Neon Cyan | `#00f5ff` |
| Neon Purple | `#a855f7` |
| Neon Pink | `#ec4899` |
| Font | Inter + JetBrains Mono |

---

## 🔗 Links

- GitHub: [github.com/stoicspidy](https://github.com/stoicspidy)
- LinkedIn: [linkedin.com/in/raguram-a-2316ba375](https://linkedin.com/in/raguram-a-2316ba375)
- Email: arraguram2006@gmail.com

---

*Built by RAGURAM A – Computer Science Engineer, KIOT Salem*
