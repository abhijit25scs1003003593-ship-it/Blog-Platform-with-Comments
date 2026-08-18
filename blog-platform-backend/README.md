# Blog Platform — Backend

Node.js + Express + MongoDB backend for the "Blog Platform with Comments" project.
Currently implemented: project skeleton, User/Post/Comment schemas, and full
authentication (register, login, protected routes via JWT).

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Create your `.env` file from the example and fill in real values:
   ```
   cp .env.example .env
   ```
   - `MONGO_URI`: a MongoDB Atlas connection string (free tier is fine), or a local
     `mongodb://localhost:27017/blogplatform` if you're running Mongo locally.
   - `JWT_SECRET`: any long random string (e.g. run `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`).

3. Run the dev server (auto-restarts on file changes):
   ```
   npm run dev
   ```
   Or without nodemon:
   ```
   npm start
   ```

4. The API is now running at `http://localhost:5000`.

## Endpoints implemented so far

| Method | Route             | Access  | Description                  |
|--------|--------------------|---------|-------------------------------|
| POST   | /api/auth/register | Public  | Create an account             |
| POST   | /api/auth/login    | Public  | Log in, receive a JWT         |
| GET    | /api/auth/me       | Private | Get the logged-in user's info |

Test with curl:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"jane","email":"jane@example.com","password":"secret123"}'

curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"jane@example.com","password":"secret123"}'

# copy the "token" from the login response
curl http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer <token>"
```

## Not built yet

- `routes/postRoutes.js` — post CRUD (create/list/get/update/delete), each stubbed
  with a TODO describing the exact shape to implement.
- `routes/commentRoutes.js` — add/list comments per post, same TODO pattern.
- The React frontend.

## Project structure

```
blog-platform-backend/
├── server.js              # app entry point
├── config/db.js           # MongoDB connection
├── models/                # Mongoose schemas: User, Post, Comment
├── middleware/
│   ├── auth.js            # JWT "protect" middleware
│   └── errorHandler.js    # centralized error responses
├── controllers/
│   └── authController.js  # register / login / me
└── routes/
    ├── authRoutes.js       # implemented
    ├── postRoutes.js       # TODO
    └── commentRoutes.js    # TODO
```
