## Tech Stack
- Backend: NestJS
- Frontend: React (Vite)
- Database: MySQL 8 (Docker)

## Features Implemented
- User authentication (JWT)
- Timeline with pagination (10 murmurs/page)
- Post murmur
- Delete own murmur
- Like murmur
- User profile (own & other)
- Follow system

## How to Run
### Database
cd db
docker compose up -d

### Backend
cd server
npm install
npm run start:dev

### Frontend
cd src
yarn install
yarn dev

Access: http://localhost:3000
