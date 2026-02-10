/\*\*

- STREAMLY Backend API Documentation
- ==================================
-
- Base URL: http://localhost:5000/api
-
- Authentication: Use JWT Bearer token in Authorization header
- Example: Authorization: Bearer <accessToken>
  \*/

// ============ AUTHENTICATION ENDPOINTS ============

/\*\*

- POST /auth/register
- Register a new user
-
- Body:
- {
- "username": "john_doe",
- "email": "john@example.com",
- "password": "secure_password",
- "passwordConfirm": "secure_password"
- }
-
- Response: 201
- {
- "message": "User registered successfully",
- "user": {
-     "id": "...",
-     "username": "john_doe",
-     "email": "john@example.com",
-     "role": "free"
- },
- "accessToken": "...",
- "refreshToken": "..."
- }
  \*/

/\*\*

- POST /auth/login
- Login an existing user
-
- Body:
- {
- "email": "john@example.com",
- "password": "secure_password"
- }
-
- Response: 200
- {
- "message": "Login successful",
- "user": { ... },
- "accessToken": "...",
- "refreshToken": "..."
- }
  \*/

/\*\*

- POST /auth/refresh
- Refresh access token
-
- Body:
- {
- "refreshToken": "..."
- }
-
- Response: 200
- {
- "accessToken": "..."
- }
  \*/

// ============ MOVIE ENDPOINTS ============

/\*\*

- GET /movies
- Get all movies with pagination and filtering
-
- Query Parameters:
- - page: 1 (default)
- - limit: 10 (default)
- - genre: "action,drama" (comma-separated)
- - search: "movie title"
- - isPremium: true/false
-
- Response: 200
- {
- "data": [...movies],
- "pagination": {
-     "total": 100,
-     "page": 1,
-     "limit": 10,
-     "pages": 10
- }
- }
  \*/

/\*\*

- GET /movies/:id
- Get movie details by ID
-
- Response: 200
- {
- "\_id": "...",
- "title": "Movie Title",
- "description": "...",
- "genre": ["action"],
- "duration": 7200,
- "releaseYear": 2024,
- "rating": 8.5,
- "vimeoVideoId": "123456789",
- ...
- }
  \*/

/\*\*

- GET /movies/genre/:genre
- Get movies by genre
-
- Query: page, limit
- Response: Same as /movies
  \*/

/\*\*

- GET /movies/genres
- Get available genres
-
- Response: 200
- {
- "genres": ["action", "comedy", "drama", ...]
- }
  \*/

/\*\*

- POST /movies
- Create a new movie (admin only)
-
- Body: Complete movie object
- Response: 201
  \*/

/\*\*

- PUT /movies/:id
- Update movie (admin only)
- Response: 200
  \*/

/\*\*

- DELETE /movies/:id
- Delete movie (admin only)
- Response: 200
  \*/

// ============ WATCHLIST ENDPOINTS ============

/\*\*

- POST /watchlist
- Add movie to watchlist (authenticated)
-
- Body:
- {
- "movieId": "..."
- }
-
- Response: 201
  \*/

/\*\*

- GET /watchlist
- Get user's watchlist (authenticated)
-
- Query: page, limit
- Response: 200
- {
- "data": [
-     {
-       "_id": "...",
-       "movieId": {...movie details},
-       "addedAt": "2024-01-15T..."
-     }
- ],
- "pagination": {...}
- }
  \*/

/\*\*

- DELETE /watchlist/:movieId
- Remove from watchlist (authenticated)
- Response: 200
  \*/

/\*\*

- GET /watchlist/check/:movieId
- Check if movie is in watchlist (authenticated)
-
- Response: 200
- {
- "isInWatchlist": true/false
- }
  \*/

// ============ WATCH HISTORY ENDPOINTS ============

/\*\*

- POST /watch-history
- Save watch progress (authenticated)
-
- Body:
- {
- "movieId": "...",
- "currentTime": 1200,
- "isCompleted": false
- }
-
- Response: 201
  \*/

/\*\*

- GET /watch-history/:movieId
- Get watch progress for specific movie (authenticated)
-
- Response: 200
- {
- "userId": "...",
- "movieId": "...",
- "currentTime": 1200,
- "isCompleted": false,
- "watchedAt": "2024-01-15T..."
- }
  \*/

/\*\*

- GET /watch-history
- Get user's watch history (authenticated)
-
- Query: page, limit
- Response: 200
- {
- "data": [...watch history items],
- "pagination": {...}
- }
  \*/

// ============ RECOMMENDATION ENDPOINTS ============

/\*\*

- GET /recommendations
- Get personalized recommendations (authenticated)
-
- Query: limit (default: 10)
- Response: 200
- {
- "type": "based_on_genres",
- "genres": ["action", "drama"],
- "data": [...movies]
- }
  \*/

/\*\*

- GET /recommendations/trending
- Get trending movies
-
- Query: limit (default: 10)
- Response: 200
- {
- "type": "trending",
- "data": [...movies]
- }
  \*/

/\*\*

- GET /recommendations/top-rated
- Get top-rated movies
-
- Query: limit (default: 10)
- Response: 200
- {
- "type": "top_rated",
- "data": [...movies]
- }
  \*/

module.exports = {};
