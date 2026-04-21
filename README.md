# Gym Nutrition Full-Stack App

This project is now structured as a full-stack application with:

- `client/`: React + Vite + Tailwind CSS frontend
- `server/`: Node.js + Express + MongoDB backend
- `legacy-static/`: archived version of the original standalone HTML prototype

## Environment variables

Copy `.env.example` values into the root or server/client env files as needed.

Frontend:

- `VITE_API_URL=http://localhost:5000/api`

Backend:

- `PORT=5000`
- `CLIENT_URL=http://localhost:5173`
- `MONGODB_URI=mongodb://127.0.0.1:27017/gym-nutrition`

## Scripts

From the project root:

- `npm install`
- `npm run dev`
- `npm run build`
- `npm run start`

The server seeds product data automatically when the database is empty.
