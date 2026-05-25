# CareerFlow

CareerFlow is a modern full-stack job tracker dashboard for managing applications, interviews, analytics, and career progress. It is designed as a polished, recruiter-ready beginner portfolio project with a lightweight SaaS feel.

## Features

- JWT authentication with signup, login, logout, and protected routes
- Add, edit, delete, search, and filter job applications
- Track statuses: Applied, Interview Scheduled, Rejected, Offer Received, Pending
- Dashboard metrics for total applications, interviews, rejections, offers, and recent activity
- Analytics with weekly activity, monthly trends, company tracking, and status charts
- AI-style interview prep tips, smart reminders, and motivational insights
- Responsive sidebar layout, mobile menu, loading skeletons, empty states, and toast notifications
- Light and dark mode
- Deployment-ready frontend, backend, and environment setup

## Screenshots

Add screenshots after running the project locally:

- Landing Page: `screenshots/landing.png`
- Dashboard: `screenshots/dashboard.png`
- Applications: `screenshots/applications.png`
- Analytics: `screenshots/analytics.png`

## Tech Stack

**Frontend:** React.js, Tailwind CSS, React Router, Axios, Framer Motion, Recharts  
**Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT Authentication, bcrypt.js  
**Deployment:** Vercel, Render, MongoDB Atlas

## Installation

Clone the repository:

```bash
git clone https://github.com/rishabvdev/careerflow.git
cd careerflow
```

Install backend dependencies:

```bash
cd backend
npm install
```

Install frontend dependencies:

```bash
cd ../frontend
npm install
```

## Environment Variables

Create a `.env` file inside `backend/`:

```env
PORT=8000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_jwt_key
CLIENT_URL=http://localhost:5173
```

Create a `.env` file inside `frontend/`:

```env
VITE_API_URL=http://localhost:8000/api
```

You can also use the root `.env.example` as a reference.

## API Endpoints

### Authentication

- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get logged-in user

### User

- `GET /api/users/profile` - Get profile
- `PUT /api/users/profile` - Update profile

### Job Applications

- `GET /api/jobs` - Get all applications for logged-in user
- `POST /api/jobs` - Create a new application
- `GET /api/jobs/:id` - Get one application
- `PUT /api/jobs/:id` - Update application
- `DELETE /api/jobs/:id` - Delete application

### Dashboard and Analytics

- `GET /api/dashboard/stats` - Dashboard summary and weekly activity
- `GET /api/analytics` - Charts and career analytics

## Deployment

### Frontend on Vercel

1. Push the project to GitHub.
2. Import the `frontend/` folder in Vercel.
3. Add `VITE_API_URL` with your Render backend URL.
4. Deploy.

### Backend on Render

1. Create a new Web Service on Render.
2. Select the repository and set the root directory to `backend`.
3. Build command: `npm install`
4. Start command: `npm start`
5. Add `MONGO_URI`, `JWT_SECRET`, and `CLIENT_URL` environment variables.

### Database on MongoDB Atlas

1. Create a MongoDB Atlas cluster.
2. Add a database user.
3. Allow your Render IP or use `0.0.0.0/0` for development.
4. Copy the connection string into `MONGO_URI`.

## Future Improvements

- Google authentication
- Drag-and-drop Kanban board
- Resume upload
- Interview reminder notifications
- Export applications as CSV
- Download analytics as PDF

## License

This project is licensed under the MIT License.

## Author

Created by Rishab Vishwakarma

GitHub: https://github.com/rishabvdev
