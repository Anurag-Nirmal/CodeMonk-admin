# LeetCode Admin Platform - Setup Guide

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn

## Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the `server` directory (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Update the `.env` file with your MongoDB connection string:
```
MONGODB_URI=mongodb://localhost:27017/leetcode-platform
```

5. Start MongoDB (if running locally):
```bash
# Windows
mongod

# Mac/Linux
sudo systemctl start mongod
```

6. Start the backend server:
```bash
npm start
```

The backend will run on `http://localhost:5000`

## Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Default Admin Credentials

After starting the backend, a default super admin will be created:

- **Email**: `admin@leetcode.com`
- **Password**: `Admin@123456`

You can change these in the `.env` file before starting the server.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - User login
- `POST /api/auth/admin/login` - Admin login
- `GET /api/auth/me` - Get current user

### Problems (Public)
- `GET /api/problems` - Get all published problems
- `GET /api/problems/:id` - Get problem by ID

### Submissions (User)
- `POST /api/submissions` - Submit solution
- `GET /api/submissions` - Get user's submissions
- `GET /api/submissions/:id` - Get submission by ID

### Admin
- `GET /api/admin/dashboard` - Get dashboard stats
- `GET /api/admin/problems` - Get all problems (admin view)
- `POST /api/admin/problems` - Create problem
- `PUT /api/admin/problems/:id` - Update problem
- `DELETE /api/admin/problems/:id` - Archive problem
- `PUT /api/admin/problems/:id/status` - Update problem status
- `GET /api/admin/submissions` - Get all submissions

## Features

### User Features
- Register/Login
- View published problems
- Submit code solutions
- View submission results
- View personal submission history

### Admin Features
- Admin dashboard with analytics
- Create/Edit/Delete problems
- Manage problem lifecycle (draft/published/archived)
- View all submissions
- Filter submissions by problem/user/verdict
- Problem versioning

## Security Notes

- Hidden test cases are never exposed to the frontend
- Admin routes are protected by JWT + role middleware
- Passwords are hashed using bcrypt
- JWT tokens expire after 7 days (configurable)

## Production Deployment

1. Set `NODE_ENV=production` in `.env`
2. Use a strong `JWT_SECRET` (minimum 32 characters)
3. Use MongoDB Atlas or a managed MongoDB service
4. Build the frontend: `cd client && npm run build`
5. Serve the frontend build with a production server (nginx, etc.)

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check the `MONGODB_URI` in `.env`
- Verify network connectivity if using MongoDB Atlas

### Port Already in Use
- Change `PORT` in `.env` for backend
- Change port in `vite.config.js` for frontend

### CORS Issues
- Ensure backend CORS is configured correctly
- Check that frontend proxy is set up in `vite.config.js`
