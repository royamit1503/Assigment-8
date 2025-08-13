📌 To-Do App (MERN Stack)
---------------------------------
This is a To-Do List assigment built using the MERN stack:
- MongoDB for the database
- Express.js for the backend API
- React.js for the frontend UI


It allows you to create, view, update, and delete tasks :-
- Title (required)
- Description (optional)
- Due date (optional)
- Status (Pending, In-Progress, or Completed)

Features:
1. Add new tasks with title, description, and due date.
2. we can view latest task in top
3. we can also edit or delete task
4.Also we can marked as completed

📂 Project Structure:
Assignment8/
├─ backend/       → Node.js + Express + MongoDB (REST API)
├─ frontend/      → React + Tailwind CSS (User Interface)
└─ readme.txt     → This file

Setup Instructions:
1) Backend Setup
- Open terminal → cd backend
- Install dependencies: npm install
- Create `.env` in backend folder:
  MONGO_URI=mongodb+srv://amitroy02399:assigment8pswd@cluster0.9cghd5u.mongodb.net/test?retryWrites=true&w=majority&appName=Cluster0
  CLIENT_URL=http://localhost:5173
  PORT=5000
- Start backend: npm run dev


2) Frontend Setup
- Open new terminal → cd frontend
- Install dependencies: npm install
- Create `.env` in frontend folder:
  VITE_API_URL=http://localhost:5000/api
- Start frontend: npm run dev
- Visit http://localhost:5173 in browser

See All Operations
-------------------------------------------------------------
METHOD  URL                       Task
-------------------------------------------------------------
GET    /api/tasks                → Get all tasks
POST   /api/tasks                → Create task
PUT    /api/tasks/:id            → Update task
PATCH  /api/tasks/:id/status     → Update status
DELETE /api/tasks/:id            → Delete task

----------------------------------------------------------------------------------------------------
AMIT KUMAR RAY
Assignment-8

✅ Done! Run backend + frontend, open http://localhost:5173, and start creating and managing tasks.
-----------------------------------------------------------------------------------------------------
