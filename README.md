<div align="center">
  <h1>👶 Child Welfare & Growth Tracker</h1>
  <p><strong>A comprehensive platform for monitoring child health, nutrition, and developmental milestones.</strong></p>
  <p><i>Built for the DDU Hackathon</i></p>
</div>

<br />

## 🌟 Overview

The **Child Welfare & Growth Tracker** is a full-stack web application designed to bridge the gap between healthcare providers (hospitals/clinics) and parents. It offers a centralized, digital solution to register children, track their routine appointments, monitor critical growth metrics (like BMI, height, and weight), and ensure developmental milestones are being met on time.

By utilizing role-based access control, the system securely manages data across Administrators, Hospitals, and Parents, providing a holistic view of a child's health trajectory and early risk detection.

---

## ✨ Key Features

- 🔐 **Role-Based Access Control (RBAC):**
  - **Admin:** Platform oversight and management.
  - **Hospital:** Can register parents, children, and log detailed appointment metrics.
  - **Parent:** Can securely view their children's health records, growth charts, and appointment history.
- 📈 **Comprehensive Growth Tracking:**
  - Track Weight, Height, Head Circumference, and automatically calculate BMI.
  - Monitor nutrition status (Normal, Undernourished, Overweight).
- 🧠 **Developmental Milestones:**
  - Log key early-childhood milestones: ability to sit, walk, speak words, and respond to sound.
- ⚠️ **Health Risk Assessment:**
  - Track recent fevers, frequent infections, and recent hospitalizations.
  - Categorize overall health risk levels (Normal, Moderate, High) for early intervention.
- 🎨 **Modern, Responsive UI:**
  - Built with Next.js 15+ and Tailwind CSS v4 for a seamless, beautiful user experience.
  - Includes dark/light mode toggling and accessible components (Radix UI / Base UI).

---

## 🛠️ Technology Stack

### **Frontend**
- **Framework:** Next.js 15+ (App Router), React 19
- **Styling:** Tailwind CSS v4
- **UI Components:** Base UI, Radix UI, Lucide React (Icons)
- **Notifications:** Sonner
- **Theming:** `next-themes` (Dark/Light mode support)

### **Backend**
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** PostgreSQL (hosted on [Neon Serverless](https://neon.tech/))
- **ORM:** Drizzle ORM
- **Authentication & Security:** JSON Web Tokens (JWT), Bcrypt for password hashing
- **Validation:** Zod
- **File Uploads:** Multer

---

## 📂 Project Structure

```text
child_walfare/
├── backend/                  # Express.js REST API & Database logic
│   ├── src/
│   │   ├── controllers/      # Request handlers
│   │   ├── db/               # Drizzle ORM schema & Neon DB connection
│   │   ├── middlewares/      # JWT verification, RBAC, etc.
│   │   ├── routers/          # Express routes (admin, hospital, parent, heartbeat)
│   │   ├── utils/            # Helper functions
│   │   └── index.ts          # Express entry point
│   └── package.json
│
└── frontend/                 # Next.js 15 Application
    ├── src/
    │   ├── app/              # Next.js App Router (pages, layouts)
    │   ├── components/       # Reusable UI components & Theme providers
    │   ├── lib/              # Utility functions
    │   └── modules/          # Feature-specific modules
    └── package.json
```

---

## 🚀 Getting Started

Follow these instructions to get the project running on your local machine.

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- A PostgreSQL database (e.g., Neon, Supabase, or local Postgres)

### 1. Clone the Repository
```bash
git clone <repository-url>
cd child_walfare
```

### 2. Backend Setup
Navigate to the backend directory, install dependencies, and set up your environment variables.

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` root and add the following:
```env
PORT=8000
DATABASE_URL="postgresql://<user>:<password>@<host>/<dbname>?sslmode=require"
JWT_SECRET="your_super_secret_jwt_key"
```

Start the backend development server:
```bash
npm run dev
```
*The backend will be available at `http://localhost:8000`.*

### 3. Frontend Setup
Open a new terminal window, navigate to the frontend directory, and install dependencies.

```bash
cd ../frontend
npm install
```

Create a `.env.local` file in the `frontend` root (if required) and map your API URL:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Start the frontend development server:
```bash
npm run dev
```
*The frontend will be available at `http://localhost:3000`.*

---

## 💾 Database Schema Overview

The database is structured around the following core entities:
- **`admins`**: System administrators.
- **`hospitals`**: Healthcare facilities managing children.
- **`parents`**: Guardians linked to children.
- **`children`**: The core entity, tracking demographic data (DOB, Gender) and relationships to Parents and Hospitals.
- **`appointments`**: Routine checkups logging physical metrics, nutrition status, developmental milestones, and risk factors.

---

## 🤝 Contributing
Contributions, issues, and feature requests are welcome!
Feel free to check [issues page](#) for any open issues or to create a new one.

## 📝 License
This project is licensed under the **ISC License**.

---
*Developed with ❤️ during the DDU Hackathon.*
