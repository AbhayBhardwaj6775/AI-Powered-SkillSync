# SkillSync - Final Full Stack (Local Ready)

## Overview
This project includes:
- Frontend: React (dark mode style)
- Backend: Node.js + Express + MongoDB (JWT Auth)
- AI microservice: Flask
- Ports: frontend 3000, backend 5000, ai-service 7000

## Quickstart

### Prerequisites
- Node.js, npm
- Python 3.8+
- MongoDB (local or Atlas)

### Backend
cd server
npm install
# copy .env.example to .env and fill values
node server.js

### AI Service (optional)
cd ai-service
python -m venv venv
# activate venv
pip install -r requirements.txt
python app.py

### Frontend
cd client
npm install
npm start

Visit http://localhost:3000
