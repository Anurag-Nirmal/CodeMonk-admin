# Admin-Only Problem Management Platform

A clean, focused admin panel for managing coding problems. This platform allows admins to add and edit problems that are stored in MongoDB and consumed by other platforms.

## Features

- ✅ Admin authentication (JWT-based)
- ✅ Add new problems
- ✅ Edit existing problems
- ✅ View problem list
- ✅ Clean Tailwind CSS UI
- ✅ Optimized forms (no re-render issues)
- ✅ Stable auth context

## Tech Stack

- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Node.js + Express + MongoDB + Mongoose
- **Authentication**: JWT

## Quick Start

### Backend Setup

```bash
cd server
npm install
# Create .env file (see ENV_TEMPLATE.txt)
npm start
```

### Frontend Setup

```bash
cd client
npm install
npm run dev
```

### Default Admin Credentials

- **Email**: `admin@leetcode.com`
- **Password**: `Admin@123456`

(Change in `.env` before first run)

## Problem Schema

```javascript
{
  title: String (required),
  description: String (required),
  difficulty: "Easy" | "Medium" | "Hard",
  topics: [String] (required),
  constraints: [String] (required),
  sampleTestCases: [
    {
      input: String,
      output: String,
      explanation: String (optional)
    }
  ],
  hiddenTestCases: [
    {
      input: String,
      output: String,
      type: "edge" | "large" | "negative" | "stress"
    }
  ]
}
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `GET /api/auth/me` - Get current admin

### Problems (Admin Only)
- `GET /api/admin/problems` - Get all problems
- `GET /api/admin/problems/:id` - Get problem by ID
- `POST /api/admin/problems` - Create problem
- `PUT /api/admin/problems/:id` - Update problem

## Performance Optimizations

- ✅ AuthContext uses `useMemo` and `useCallback` to prevent re-renders
- ✅ Form handlers are memoized
- ✅ No unnecessary state updates
- ✅ Clean component structure

## Notes

- This is **admin-only** - no user-facing features
- Problems are stored in MongoDB `Problem` collection
- Hidden test cases are included (admin-only access)
- All routes are protected with JWT authentication
