# 🧠 Task Tracker with Smart Insights

A modern **MERN (MongoDB, Express, React, Node.js)** web application that helps users **create, manage, and analyze their tasks** efficiently — featuring a dynamic **AI-style insights dashboard**, beautiful **3D UI effects**, and real-time task tracking.

---

## 🚀 Features

### 🧾 Task Management
- Create, update, and delete tasks.
- Track **status** (`To Do`, `In Progress`, `Done`).
- Set **priority levels** (`Low`, `Medium`, `High`).
- Add **due dates** and **descriptions**.

### 💡 Smart Insights
- Auto-generated insights summarize:
  - Total number of tasks
  - Priority distribution
  - Status breakdown
  - Tasks due in the next 3 days
- Provides human-like feedback (“⚠️ 3 tasks are due soon!”).

### 🎨 Modern 3D UI
- Fully styled with **3D hover effects**, **glassmorphism**, and **gradient animations**.
- Modular CSS structure:
  - `App.css`
  - `TaskForm.css`
  - `TaskList.css`
  - `Insights.css`

---

## 🏗️ Project Structure

```
task-tracker-app/
│
├── backend/
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── api.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskForm.js
│   │   │   ├── TaskList.js
│   │   │   ├── Insights.js
│   │   │   ├── TaskForm.css
│   │   │   ├── TaskList.css
│   │   │   └── Insights.css
│   │   ├── App.js
│   │   └── App.css
│   ├── public/
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Durgaprasad1030/task_tracker_app_backend.git
cd task_tracker_app_backend
```

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

#### Create `.env` file
```env
PORT=5001
MONGO_URI=mongodb+srv://<your_user>:<your_password>@cluster0.mongodb.net/tasktracker
```

#### Start backend server
```bash
node server.js
```
Runs on ➤ [http://localhost:5001](http://localhost:5001)

The backend will auto-seed sample tasks if the database is empty.

---

### 3️⃣ Frontend Setup

```bash
cd ../frontend
npm install
```

#### Start frontend
```bash
npm start
```

Runs on ➤ [http://localhost:3000](http://localhost:3000)

Make sure your backend (`server.js`) is running for full functionality.

---

## 🧩 API Endpoints

| Method | Endpoint | Description |
|--------|-----------|-------------|
| `POST` | `/api/tasks` | Create a new task |
| `GET` | `/api/tasks` | Get all tasks (with optional filters & sorting) |
| `PATCH` | `/api/tasks/:id` | Update task status or priority |
| `DELETE` | `/api/tasks/:id` | Delete a task |
| `GET` | `/api/insights` | Get real-time smart insights summary |

---

## 🧠 Example Insight Response

```json
{
  "summary": "You have 4 pending tasks. Most are high-priority tasks. ⚠️ 2 are due in the next 3 days!",
  "byPriority": { "high": 2, "medium": 1, "low": 1 },
  "byStatus": { "open": 2, "inProgress": 1, "completed": 2 },
  "totalTasks": 5
}
```

---

## 🪄 Tech Stack

**Frontend**
- React.js (Hooks)
- Axios
- Modern CSS (3D, gradients, glassmorphism)
- Lucide React Icons

**Backend**
- Node.js + Express
- MongoDB + Mongoose
- RESTful API design
- CORS + JSON middleware

---

## 🌱 Auto-Seed Logic

When the backend starts:
- Checks if the `tasks` collection is empty.
- Automatically inserts **sample data** (6 example tasks).
- Helps you test insights immediately.

---

## 🎯 Future Enhancements

- Add authentication (JWT)
- Enable task search & filtering by due date range
- Add charts (Recharts or Chart.js) for insights visualization
- Dark/light theme toggle
- AI text generation for summaries

---

## 🧑‍💻 Author

**Durga Prasad Tadi**

📧 tadidurgaprasad01@example.com  


---

## 🏁 License

This project is licensed under the **MIT License** — free to use, modify, and distribute.

---

> “Focus on progress, not perfection. Small consistent tasks lead to big insights.” 💡
"# task_tracker_app_frontend" 
