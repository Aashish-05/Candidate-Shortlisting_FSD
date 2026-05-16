# Candidate Profile Shortlisting System

A full-stack application built with the MERN stack (MongoDB, Express, React, Node.js) that helps recruiters manage candidates, list their skills, and shortlist the best fits for open job positions. It includes an AI-based matching system powered by OpenRouter API.

## Features

- **Candidate Management**: Add and view candidate profiles with skills, experience, and bio.
- **Basic Shortlisting**: Filter candidates based on required skills and minimum experience using algorithm matching.
- **AI-Powered Matching**: Use OpenRouter AI models to read candidate profiles, score them against job requirements, and generate explanations.
- **Beautiful UI**: Modern glassmorphism UI with smooth animations and dynamic dark mode design.

## Tech Stack

- **Frontend**: React (Vite), CSS3 (Glassmorphism), Lucide React Icons
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **AI Integration**: OpenRouter API

## Local Setup

1. Clone the repository
   ```bash
   git clone <your-repo-url>
   cd candidate-shortlisting
   ```

2. Setup Backend
   ```bash
   cd backend
   npm install
   ```
   Create a `.env` file in the `backend` folder and add:
   ```env
   PORT=5000
   MONGODB_URI=mongodb+srv://admin:root@cluster0.iksdsd8.mongodb.net/?appName=Cluster0
   OPENROUTER_API_KEY=your_api_key_here
   ```
   Run the backend:
   ```bash
   npm start
   ```

3. Setup Frontend
   ```bash
   cd ../frontend
   npm install
   ```
   Run the frontend:
   ```bash
   npm run dev
   ```

## Deployment Guide

### Deploying the Backend (Render or Vercel)
1. Push your code to GitHub.
2. Go to [Render](https://render.com/) or Railway and create a new Web Service.
3. Connect your GitHub repo and select the `backend` folder.
4. Add the Environment Variables (`MONGODB_URI`, `OPENROUTER_API_KEY`).
5. Deploy.

### Deploying the Frontend (Vercel or Netlify)
1. Go to [Vercel](https://vercel.com/) and create a new project.
2. Connect your GitHub repo and select the `frontend` folder.
3. Vercel will automatically detect Vite. 
4. Important: Update the `baseURL` in `frontend/src/api/axios.js` to point to your deployed backend URL.
5. Deploy!
