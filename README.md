# Campus Lost and Found Portal

A full-stack MERN (MongoDB, Express.js, React Vite, Node.js) web application that enables students to report lost or found items on campus, browse and filter reports, view item details, update claim/return statuses, and monitor portal statistics.

- **Student Name:** Annapurna
- **Roll Number:** 2500320100217
- **Repository:** https://github.com/pannapurna041-hash/fsd3-mt2

## Live Deployment (Render)

- **Frontend (Static Site):** https://fsd3-mt2-frontend-o1lh.onrender.com
- **Backend (Web Service):** https://fsd3-mt2-backend-uiky.onrender.com

## Tech Stack

- **Frontend:** React (Vite), Functional Components & Hooks, `react-router-dom`, Fetch API
- **Backend:** Node.js, Express.js, CORS, `dotenv`
- **Database:** MongoDB Atlas (`CampusLostFoundDB`, collection `items`), Mongoose

## Project Structure

```text
fsd3-mt2/
├── backend/
│   ├── config/db.js
│   ├── controllers/
│   │   ├── dashboard.controller.js
│   │   └── item.controller.js
│   ├── models/Item.js
│   ├── routes/
│   │   ├── dashboard.routes.js
│   │   └── item.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/_redirects
│   ├── src/
│   │   ├── components/
│   │   │   ├── Footer.jsx
│   │   │   ├── ItemForm.jsx
│   │   │   ├── ItemList.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── pages/
│   │   │   ├── BrowseItems.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ItemDetails.jsx
│   │   │   └── ReportItem.jsx
│   │   ├── services/
│   │   │   ├── dashboard.service.js
│   │   │   └── item.service.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

## Local Setup

### 1. Backend
```bash
cd backend
npm install
```
Create `backend/.env` from `backend/.env.example`:
```env
PORT=5000
MONGO_URI=<your_mongodb_connection_string>
CLIENT_URL=http://localhost:5173
```
Run the backend:
```bash
npm start
```

### 2. Frontend
```bash
cd frontend
npm install
```
Create `frontend/.env` from `frontend/.env.example`:
```env
VITE_API_URL=http://localhost:5000/api
```
Run the frontend:
```bash
npm run dev
```

## REST API Endpoints

### Item APIs
| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/items` | Create a lost/found item report (always initialized with `status: "Open"`) |
| `GET` | `/api/items` | List all item reports (newest first); supports `?search=&reportType=&category=` |
| `GET` | `/api/items/:id` | Get full details of a single item report |
| `PUT` | `/api/items/:id` | Update item details or status (`Open`, `Claimed`, `Returned`) |
| `DELETE` | `/api/items/:id` | Delete an item report |

### Dashboard API
| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/dashboard` | Get `{ totalReports, lostItems, foundItems, openReports, returnedItems }` |
