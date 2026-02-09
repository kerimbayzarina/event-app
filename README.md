# Event App

A full-stack Event Management Application built with **React** (frontend) and **Node.js/Express** (backend) with **MongoDB**.  
Users can register, login, view events, and **admin users** can create new events.

---

## Features

- User Authentication (JWT-based)  
- Role-Based Access Control (Admin vs Regular Users)  
- Create, View Events (CRUD)  
- Responsive frontend interface with React  
- Protected routes for admin-only actions  

---

## Folder Structure

```

backend/
├── controllers/       # Business logic
├── models/            # Mongoose models
├── routes/            # API endpoints
├── middleware/        # Authentication & RBAC
└── server.js          # Entry point

frontend/
├── src/api/           # Axios API instance
├── src/components/    # Navbar, ProtectedRoute, etc.
├── src/pages/         # Login, Register, Events, CreateEvent
└── src/App.js         # Main React App

````

---

## Installation (Run Locally)

### Backend

```bash
cd backend
npm install
npm run dev
````

* Runs backend on: `http://localhost:5000`

### Frontend

```bash
cd frontend
npm install
npm start
```

* Runs frontend on: `http://localhost:3000`

---

## API Documentation

### **Auth Endpoints**

* `POST /api/auth/register`
  Register a new user
  **Body (JSON):**

  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "123456"
  }
  ```

* `POST /api/auth/login`
  Login user and receive JWT
  **Body (JSON):**

  ```json
  {
    "email": "admin@example.com",
    "password": "123456"
  }
  ```

  **Response:**

  ```json
  {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
  ```

---

### **Events Endpoints**

* `GET /api/events`
  Get all events (requires JWT in `Authorization` header)

* `POST /api/events`
  Create a new event (admin only)
  **Body (JSON):**

  ```json
  {
    "name": "New Year Party",
    "date": "2026-12-31",
    "location": "Astana"
  }
  ```

  **Header:**

  ```
  Authorization: Bearer <JWT_TOKEN>
  ```

---

## Deployment

* **Backend:** Hosted on **Render** → `[Insert Backend URL]`
* **Frontend:** Hosted on **Netlify/Vercel** → `[Insert Frontend URL]`

> Make sure the frontend `API_URL` points to your live backend URL.

---

## Postman Collection

* A complete Postman collection is included to test all endpoints:

  * `Login`
  * `Register`
  * `Get Events`
  * `Create Event`
* Import the collection and use a valid JWT token for protected requests.

---

## How to Demonstrate

1. Login as **admin** → create a new event
2. Login as **regular user** → cannot create event (403 Forbidden)
3. View events → all users can see events

---

## Notes

* JWT tokens are stored in `localStorage` for frontend authentication
* Admin-only pages are protected using role-based logic
* All API responses include meaningful error messages for debugging

---

```

---

This README covers **everything your graders will check**:

- Full-stack integration  
- Backend + frontend connection  
- Role-based access  
- Deployment info  
- Postman collection reference  

