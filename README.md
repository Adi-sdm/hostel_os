🏠 HostelOS — Hostel Management System

A mobile-first Hostel Management System designed for colleges and hostels to manage students, complaints, and hostel administration efficiently.

This project is built with a modern full-stack architecture and is designed so the same frontend can later be packaged into an Android APK.

---

✨ Features

👨‍🎓 Student

- Raise hostel maintenance complaints
- Track complaint status (Pending → Solved)
- View hostel dues
- Contact hostel administration

🧑‍🔧 Caretaker

- View all complaints
- Mark complaints as solved
- Monitor hostel maintenance issues

🧑‍💼 Warden

- Monitor complaint system
- View hostel financial activity
- Oversee caretaker operations

🧑‍🏫 Principal

- View hostel analytics
- Monitor hostel management
- Access high-level reports

---

🧱 System Architecture

Student / Admin App (React)
        ↓
   REST API
        ↓
 Node.js + Express Server
        ↓
     Database
 (SQLite → PostgreSQL)

Example complaint flow:

Student raises complaint
        ↓
POST /complaints
        ↓
Backend saves complaint
        ↓
Caretaker dashboard fetches complaints
        ↓
Caretaker marks complaint solved

---

🛠 Tech Stack

Frontend

- React
- Vite
- Tailwind CSS
- React Router

Backend

- Node.js
- Express.js

Database

- SQLite (development)
- PostgreSQL (production ready)

Mobile App (Future)

- Capacitor (to build Android APK)

---

📁 Project Structure

hostel-mgt
│
├── frontend
│   ├── src
│   │   ├── components
│   │   │   ├── ui
│   │   │   └── complaints
│   │   │
│   │   ├── context
│   │   │   └── ComplaintContext.tsx
│   │   │
│   │   ├── pages
│   │   │   ├── Login.tsx
│   │   │   ├── StudentDashboard.tsx
│   │   │   └── CaretakerDashboard.tsx
│   │   │
│   │   ├── App.tsx
│   │   └── main.tsx
│   │
│   └── package.json
│
└── backend
    ├── server.js
    ├── database.db
    ├── routes
    │   ├── complaints.js
    │   └── students.js
    │
    └── package.json

---

🚀 Getting Started

Clone Repository

git clone https://github.com/yourusername/hostelos
cd hostelos

---

⚙️ Setup Frontend

cd frontend
npm install
npm run dev

Frontend runs at:

http://localhost:5173

---

⚙️ Setup Backend

cd backend
npm init -y
npm install express cors sqlite3

---

🧩 Backend Server Example

Create backend/server.js

const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
  res.send("Hostel backend running")
})

app.listen(5000, () => {
  console.log("Server running on port 5000")
})

Run backend:

node server.js

Backend runs at:

http://localhost:5000

---

🔗 API Endpoints

Complaints

GET    /complaints
POST   /complaints
PATCH  /complaints/:id

Students

GET /students

---

🔄 Development Workflow

Run frontend and backend simultaneously.

Terminal 1:

cd frontend
npm run dev

Terminal 2:

cd backend
node server.js

---

📦 Android APK Plan

Frontend will later be wrapped using Capacitor.

React App
   ↓
Capacitor
   ↓
Android APK

The APK will communicate with the backend server through APIs.

---

📈 Future Improvements

- Authentication system
- Student payment gateway
- Hostel fund management
- Complaint notifications
- Admin analytics dashboard
- Cloud deployment
- Multi-hostel support

---

🧠 Why This Architecture?

This design separates concerns:

Layer| Responsibility
React| UI + User Interaction
Node API| Business Logic
Database| Persistent Data

This makes the system scalable, maintainable, and mobile-ready.

---

📜 License

MIT License — free to use and modify.

---

❤️ Acknowledgment

Built as a full-stack learning project to explore modern web and mobile application architecture.
