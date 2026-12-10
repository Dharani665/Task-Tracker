# Task Tracker - MERN Stack

CRUD task manager: React (Vite) + Node/Express + MongoDB (Mongoose).
Features: create/view/update/delete tasks, client + server validation, REST API,
responsive UI, no-refresh updates, filtering, sorting, search, toast notifications,
reusable components, environment variables.

## Run locally

### 1. MongoDB
Create a free MongoDB Atlas cluster, add a DB user, allow network access (0.0.0.0/0),
and copy the connection string. Add a database name, e.g.
`mongodb+srv://USER:PASS@cluster0.xxxxx.mongodb.net/taskTracker?retryWrites=true&w=majority`

### 2. Backend
```
cd backend
npm install
cp .env.example .env     # then edit MONGO_URI in .env
npm run dev
```
Runs on http://localhost:5000

### 3. Frontend (new terminal)
```
cd frontend
npm install
cp .env.example .env
npm run dev
```
Open http://localhost:5173

## API
| Method | Endpoint       | Description                                     |
|--------|----------------|-------------------------------------------------|
| GET    | /api/tasks     | List tasks (?status=&priority=&sort=&search=)   |
| GET    | /api/tasks/:id | Get one task                                    |
| POST   | /api/tasks     | Create task                                     |
| PUT    | /api/tasks/:id | Update task                                     |
| DELETE | /api/tasks/:id | Delete task                                     |

## Deploy
1. Push to GitHub.
2. Backend on Render: root dir `backend`, build `npm install`, start `npm start`.
   Env vars: `MONGO_URI`, `CLIENT_URL` (your frontend URL).
3. Frontend on Vercel/Netlify: root dir `frontend`, build `npm run build`, output `dist`.
   Env var: `VITE_API_URL` = `https://<your-render-url>/api/tasks`.
4. Set `CLIENT_URL` on Render to the deployed frontend URL and redeploy.
