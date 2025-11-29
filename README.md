# 🌴 Resort Booking Web App

Frontend: Next.js + TypeScript + Tailwind CSS

Backend: Node.js + TypeScript + Express + Repository Pattern + MongoDB

## 📌 Overview

This is a full-stack Resort Booking application built using:

### Frontend

* Next.js + TypeScript
* Tailwind CSS
* Booking Form
* Admin page to list all bookings
* Fully responsive sections (Hero, Services, Gallery, Footer)

### Backend

* Node.js + Express + TypeScript
* Repository Pattern (Controller → Service → Repository → DB)
* MongoDB (via Mongoose)
* Zod validation
* Clean folder structure
* Repository Pattern


### Integration

* Booking form → Backend API → DB
* Admin page → Fetch all bookings

#

### 🚀 Getting Started
### Clone the Repository
     git clone <your-repo-url>
     cd resort-booking 
#
  
### 🖥️ Backend Setup (Node.js + TS + Repository Pattern)

📁 Move into backend 

    cd backend

📦 Install dependencies

    npm install

⚙️ Environment variables

Create .env inside /backend:

    # ----------------------- URL -----------------------
    
    CLIENT_URL = "<Frontend URL>"
    
    # -------------------- mongodb URL -------------------

    MONGO_URI = "<MongoDB URL>"

    # ----------------------- PORT -----------------------

    PORT = "<PORT>"

▶️ Run backend

    npm run dev
#
### 🌐 Frontend Setup (Next.js)
📁 Move into frontend

    cd ../frontend

📦 Install dependencies

    npm install

⚙️ Environment file

Create .env:

    NEXT_PUBLIC_API_BASE_URL= "<Backend URL>"

▶️ Run frontend

    npm run dev

## 📡 API Endpoints
✔️ POST /api/bookings

* Stores a new booking
* Validates data using Zod
* Passes through Route → Controller → Service → Repository → DB

✔️ GET /api/bookings

Returns all bookings (latest first)
