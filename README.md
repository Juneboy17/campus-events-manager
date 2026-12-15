# Campus Events Manager

A full-stack web application for managing campus events. Students can discover events, register accounts, and manage their own events, while administrators can manage users and oversee events.

## Features

### Authentication
- User registration and login
- Secure password hashing with bcrypt
- JWT-based authentication using HTTP-only cookies
- Persistent authentication sessions
- Password reset functionality

### Event Management
- Create, view, edit, and delete events
- Browse all available events
- View individual event details
- Manage personal events
- Event ownership protection

### Administration
- Dedicated administrator dashboard
- Manage registered users
- Update user roles
- Delete user accounts
- Manage all campus events

## Technologies Used

**Frontend**
- React 19
- Vite
- React Router
- Axios
- CSS

**Backend**
- Node.js
- Express.js
- Prisma ORM
- JWT
- bcrypt
- Cookie Parser

**Database**
- MySQL / MariaDB

## Project Structure

```text
campus-events-manager/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── api.js
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── lib/
│   ├── middleware/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   ├── routes/
│   ├── scripts/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MySQL or MariaDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Juneboy17/campus-events-manager.git
cd campus-events-manager
```

### 2. Set Up the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
DATABASE_URL="your_database_connection_string"
JWT_TOKEN="your_jwt_secret"
PORT=5000
CLIENT_URL=http://localhost:5173
```

Replace the example values with your own configuration.

### 3. Configure the Database

Make sure your MySQL or MariaDB database is running.

Apply the existing Prisma migrations:

```bash
npx prisma migrate deploy
```

### 4. Start the Backend

```bash
npm run dev
```

The backend will run at:

`http://localhost:5000`

### 5. Set Up the Frontend

Open another terminal from the project root:

```bash
cd client
npm install
npm run dev
```

For local development, the frontend uses `http://localhost:5000/api` by default. To override it, create `client/.env.local`:

```env
VITE_API_URL=http://localhost:5000/api
```

The frontend will run at:

`http://localhost:5173`

### Deployment environment variables

For a deployed frontend and backend, configure these variables in their hosting providers:

- Frontend: `VITE_API_URL=https://<public-backend-url>/api`
- Backend: `CLIENT_URL=https://<frontend-domain>`

`CLIENT_URL` can contain multiple comma-separated frontend origins. After changing either variable, redeploy the corresponding app. Do not use `localhost` as the API URL for a deployed frontend; it refers to the visitor's own computer.

For Vercel, set the project root directory to `client`. The `client/vercel.json` rewrite lets React Router paths such as `/login` load directly.

## API Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Log in |
| POST | `/api/auth/logout` | Log out |
| GET | `/api/auth/me` | Get current user |
| GET | `/api/events` | Get all events |
| POST | `/api/events` | Create an event |
| GET | `/api/events/:id` | Get event details |
| PUT | `/api/events/:id` | Update an event |
| DELETE | `/api/events/:id` | Delete an event |
| `/api/password` | Password routes | Password reset |
| `/api/admin` | Admin routes | Administrative operations |

## Security

- Passwords are hashed using bcrypt.
- Authentication uses JWT.
- Authentication cookies are HTTP-only.
- Event ownership is verified on protected operations.
- Sensitive environment variables are excluded from Git.

## Available Scripts

### Backend

```bash
npm run dev
npm start
```

### Frontend

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

## Author

Campus Events Manager — Full-Stack Web Development Project.

## License

This project is currently available for educational purposes.
