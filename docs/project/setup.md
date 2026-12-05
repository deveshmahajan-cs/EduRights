# Local Setup Guide - EduRights

## 1. Environment Preparation
Ensure you have Node.js 18+ and a running MongoDB database.

## 2. Install Dependencies
Run from project root:
```bash
npm run install:all
```
Or manually in each subfolder:
```bash
cd backend && npm install
cd ../frontend && npm install
```

## 3. Environment Variables
- `backend/.env`:
  ```env
  PORT=5000
  MONGO_URI=mongodb://127.0.0.1:27017/edurights
  JWT_SECRET=your_super_secret_jwt_key
  ```
- `frontend/.env`:
  ```env
  VITE_API_URL=http://localhost:5000/api
  ```

## 4. Database Seeding
Populate the database with initial child-rights modules, levels, quizzes, badges, and admin user:
```bash
npm run seed
```

## 5. Running
```bash
npm run backend   # Starts API on http://localhost:5000
npm run frontend  # Starts React frontend on http://localhost:5173
```
