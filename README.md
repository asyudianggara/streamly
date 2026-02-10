# STREAMLY - Professional Video Streaming Platform

A modern, full-featured video streaming platform built with **Next.js**, **Express**, and **MongoDB**. Stream legal, high-quality content with a Netflix-inspired user experience.

## 🎬 Project Overview

**STREAMLY** is a professional video streaming application featuring:

- **Full Video Playback**: Secure Vimeo API integration for high-quality streaming
- **User Authentication**: JWT-based auth with free/premium roles
- **Watch History**: Resume watching from where you left off
- **Watchlist**: Save movies to watch later
- **Recommendations**: Smart suggestions based on genre and watch history
- **Dark Theme UI**: Modern, responsive Netflix-style interface
- **Role-Based Access**: Premium content protected by subscription level

## 🛠 Tech Stack

### Frontend

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS (dark theme)
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Port**: `http://localhost:3000`

### Backend

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB Atlas (cloud)
- **Auth**: JWT (Access + Refresh tokens)
- **ORM**: Mongoose
- **Video**: Vimeo API integration
- **Port**: `http://localhost:5000`

## 📁 Project Structure

```
streamly/
├── frontend/                 # Next.js application
│   ├── app/                 # App router pages
│   ├── components/          # Reusable React components
│   ├── hooks/               # Custom React hooks
│   ├── services/            # API clients
│   ├── store/               # Zustand stores
│   ├── styles/              # Global CSS
│   ├── utils/               # Helper functions
│   └── package.json
│
├── backend/                 # Express.js server
│   ├── src/
│   │   ├── controllers/    # Route handlers
│   │   ├── routes/         # API endpoints
│   │   ├── models/         # MongoDB schemas
│   │   ├── middlewares/    # Custom middleware
│   │   ├── services/       # Business logic
│   │   └── utils/          # Helper functions
│   ├── server.js           # Server entry point
│   └── package.json
│
├── .gitignore
└── README.md               # This file
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- MongoDB Atlas account (free tier available)
- Git (for version control)

### Installation & Setup

#### 1. Clone / Setup Project

```bash
cd d:\xampp\htdocs\streamly
```

#### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file from example
copy .env.example .env

# Configure .env with your MongoDB URI and JWT secrets
# Edit .env with your values
```

#### 3. Frontend Setup

```bash
cd ..\frontend

# Install dependencies
npm install

# Create .env.local file
copy .env.local.example .env.local
```

### Running Locally

#### Terminal 1 - Backend

```bash
cd backend
npm run dev
```

Backend akan berjalan di: `http://localhost:5000`

#### Terminal 2 - Frontend

```bash
cd frontend
npm run dev
```

Frontend akan berjalan di: `http://localhost:3000`

## 🔐 Authentication

### User Roles

- **Free User**: Access to free content
- **Premium User**: Full access to all content

### Token Flow

1. User login → Server returns `accessToken` & `refreshToken`
2. Frontend stores tokens in secure HTTP-only cookies / localStorage
3. Each request sends `Authorization: Bearer <accessToken>`
4. When access token expires, refresh token used to get new one

## 📺 Video Management

### Adding Videos

1. Upload video to Vimeo (or use existing private videos)
2. Get Vimeo Video ID
3. Create movie metadata via Admin API endpoint:

```bash
POST /api/movies
{
  "title": "Movie Title",
  "description": "Description",
  "genre": "drama",
  "duration": 7200,
  "releaseYear": 2024,
  "thumbnailUrl": "https://...",
  "vimeoVideoId": "123456789",
  "isPremium": false
}
```

### Vimeo Setup

- Create Vimeo account
- Upload videos as private/unlisted
- Generate access token from Vimeo app settings
- Videos never hosted on STREAMLY servers (legally safe)

## 📊 Core Features

### 1. Landing Page

- Marketing-focused hero section
- Feature highlights
- Sign up / Login buttons

### 2. Home (Movies List)

- Browse all available movies
- Filter by genre
- Search functionality
- Pagination

### 3. Movie Detail

- Full movie information
- Ratings and reviews (basic)
- Similar movies (recommendations)
- Add to watchlist

### 4. Watch Page

- Embedded Vimeo player
- Full screen support
- Next/Previous episode (if series)
- Resume watching feature
- Comments section

### 5. Authentication

- Register page (with validation)
- Login page
- Password reset (future feature)

### 6. Watchlist

- View saved movies
- Remove from watchlist
- Sort and filter

### 7. Profile

- User information
- Watch history
- Subscription status
- Settings

## 🔗 API Endpoints

### Authentication

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/logout` - User logout

### Movies

- `GET /api/movies` - List all movies
- `GET /api/movies/:id` - Get movie details
- `GET /api/movies/genre/:genre` - Filter by genre
- `POST /api/movies` - Create movie (admin only)
- `PUT /api/movies/:id` - Update movie (admin only)
- `DELETE /api/movies/:id` - Delete movie (admin only)

### Watch History

- `POST /api/watch-history` - Save progress
- `GET /api/watch-history/:movieId` - Get progress
- `GET /api/watch-history` - Get all history

### Watchlist

- `POST /api/watchlist` - Add to watchlist
- `DELETE /api/watchlist/:movieId` - Remove from watchlist
- `GET /api/watchlist` - Get all watchlist items

### Recommendations

- `GET /api/recommendations` - Get personalized recommendations

## 📝 Development Notes

### Environment Setup

1. Create MongoDB Atlas cluster (free tier)
2. Get connection string with username/password
3. Generate JWT secrets (min 32 chars)
4. Update .env files

### Local Development Workflow

```bash
# Terminal 1 - Backend with auto-reload
npm run dev

# Terminal 2 - Frontend with hot-reload
npm run dev

# Both auto-reload on file changes
```

### Code Structure

- **Controllers**: Handle HTTP requests/responses
- **Services**: Business logic and data processing
- **Models**: MongoDB schema definitions
- **Routes**: API endpoint definitions
- **Middlewares**: Auth, error handling, validation

## 🚀 Deployment

### Deploy Backend (Heroku / Render)

```bash
# Option 1: Heroku
heroku login
heroku create streamly-backend
git push heroku main

# Option 2: Render.com
# Connect GitHub repo directly via Render dashboard
```

### Deploy Frontend (Vercel)

```bash
# Option 1: Vercel CLI
npm install -g vercel
vercel

# Option 2: GitHub Integration
# Push to GitHub, connect repo in Vercel dashboard
```

### Production Checklist

- [ ] Set production environment variables
- [ ] Enable CORS for production domain
- [ ] Set secure cookie flags
- [ ] Enable MongoDB IP whitelist
- [ ] Setup monitoring/logging
- [ ] SSL certificates enabled

## 📚 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Express.js Guide](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Vimeo API Reference](https://developer.vimeo.com/)
- [JWT Authentication](https://jwt.io/)

## ⚖️ Legal & Content

### Content Policy

- STREAMLY **does not host pirated content**
- All videos are legal/licensed:
  - Indie/independent films
  - Creative Commons licensed content
  - Original productions
  - Public domain content
- Vimeo handles all video delivery

### Security

- Passwords hashed with bcryptjs
- JWT tokens for stateless auth
- CORS restrictions
- Rate limiting (recommended for production)
- XSS/CSRF protection via Next.js

## 🔄 Git Workflow

### Initial Setup

```bash
git init
git add .
git commit -m "Initial STREAMLY commit"
git branch -M main
git remote add origin https://github.com/yourusername/streamly.git
git push -u origin main
```

### Regular Development

```bash
git add .
git commit -m "Feature: Add watchlist functionality"
git push origin main
```

## 🐛 Troubleshooting

### Backend won't connect to MongoDB

- Check MONGODB_URI in .env
- Verify IP whitelist in MongoDB Atlas
- Ensure credentials are correct

### Frontend can't reach backend

- Verify backend is running on :5000
- Check NEXT_PUBLIC_API_BASE_URL in .env.local
- Check browser console for CORS errors

### Vimeo videos not playing

- Verify vimeoVideoId is correct
- Check video is marked as playable in Vimeo
- Test video URL directly in Vimeo player

## 📧 Support & Contact

For questions or issues:

1. Check GitHub Issues
2. Review troubleshooting section
3. Contact development team

---

**STREAMLY** © 2024. Built with ❤️ using modern web technologies.
