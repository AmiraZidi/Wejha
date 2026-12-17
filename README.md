# Wejha 🧭

**Wejha** is a collaborative travel planning web app. Travellers suggest trip ideas and vote, travel agencies answer with offers, and the community picks the agency that runs the trip.

🌐 **Live demo:** [wejha.vercel.app](https://wejha.vercel.app/)

## ✨ Features

**Travellers**
- Create an account and sign in (JWT)
- Suggest trips and join trip challenges
- Vote for the best agency proposal
- Edit their profile

**Agencies**
- Submit programmes for community trip ideas
- Follow the status of their offers

**Admin**
- Dashboard to manage trips, suggestions and statuses

## 🛠 Tech stack

| Part | Tech |
|---|---|
| Frontend | React 19, Redux Toolkit, React Router, React Bootstrap, Chart.js |
| Backend | Node.js, Express, Passport JWT, bcrypt, express-validator, Nodemailer |
| Database | MongoDB with Mongoose |
| Deploy | Vercel |

## 📁 Structure

```
wejha/
├── api/      Express REST API (routes: auth, user, suggestion, challenge, participant, vote)
└── client/   React app (Redux slices, pages, private routes)
```

## 🚀 Run it locally

Requirements: Node.js 18+ and a MongoDB database (local or Atlas).

```bash
git clone https://github.com/AmiraZidi/Wejha.git
cd Wejha

# API
cd api
cp .env.example .env   # then fill in DB_URI and SK
npm install
npm run back           # starts the API on PORT (5000 by default)

# Frontend, in a second terminal
cd client
npm install
npm start              # http://localhost:3000
```

## 👩‍💻 Author

Built by **Amira Zidi**, full stack JavaScript developer.
[Portfolio](https://portfolio-amira-zidi.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/amira-zidi/)
