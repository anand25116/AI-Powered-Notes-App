# AI-Powered Notes App

An AI-powered note-taking application that allows users to **summarize** and **rephrase** their notes using OpenAI GPT-3.5-turbo.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Setup](#setup)
- [API Endpoints](#api-endpoints)
- [Docker & CI/CD Workflow](#docker--cicd-workflow)
- [Learning Resources](#learning-resources)

---

## Project Overview

This project is a full-stack AI-powered notes application:

- **Frontend:** React  
- **Backend:** Node.js + Express  
- **Database:** MongoDB  
- **AI:** OpenAI GPT-3.5-turbo

Users can:

- Summarize notes
- Rephrase notes in a professional tone

The project also demonstrates **Docker containerization** and a **GitHub Actions CI/CD workflow** for deployment, without requiring a paid AWS account.

---

## Features

- Create, update, and delete notes
- Summarize notes using AI
- Rephrase notes using AI
- MongoDB integration for persistent storage
- Dockerized backend
- GitHub Actions workflow for CI/CD (reference)

---

## Tech Stack

- **Frontend:** React, Tailwind CSS (optional)
- **Backend:** Node.js, Express
- **Database:** MongoDB
- **AI:** OpenAI GPT-3.5-turbo
- **Containerization:** Docker
- **CI/CD:** GitHub Actions

---

## Setup

1. **Clone the repository**

```bash
git clone https://github.com/<your-username>/ai-powered-notes-app.git
cd ai-powered-notes-app/backend

```
2. **Install dependencies**

```bash
npm install

```
3. **Create a .env file**
```bash
PORT=5000
MONGO_URI=<your_mongodb_connection_string>
OPENAI_API_KEY=<your_openai_api_key>
```
4. **Run the backend**
```bash
node app.js
```
5. **You should see:** 
```bash
Connected to MongoDB
Server running on port 5000
```
⚠️ Note: Without a valid OpenAI API key, AI features will not work.
---
## API Endpoints

1. **POST /api/ai/summarize**
Body:

{
  "text": "Your note text here",
  "action": "summarize" | "rephrase"
}

Response:

{
  "result": "Summarized or rephrased text from AI"
}

2. **Notes CRUD**

/api/notes → standard REST endpoints for managing notes.
---

## Docker & CI/CD Workflow

This project includes a reference GitHub Actions workflow for Docker containerization and deployment.

- Docker: Packages the backend into a container

- GitHub Actions: Automates build and deployment
- Workflow file location
```bash
.github/workflows/docker-deploy.yml
```
## Workflow steps

- Checkout repo
- Log in to GitHub Container Registry (GHCR)
- Build Docker image
- Push Docker image to GHCR
- SSH & Deploy to AWS EC2
### GitHub Secrets required

| Secret Name   | Description                                  |
|---------------|----------------------------------------------|
| GITHUB_TOKEN  | Automatically provided by GitHub Actions    |
| EC2_HOST      | Your EC2 public IP (if using AWS)           |
| EC2_USER      | Your EC2 username                            |
| EC2_KEY       | Your private key for SSH                     |

### Learning Resources

- [Docker Official Docs](https://docs.docker.com/)
- [GitHub Actions Docs](https://docs.github.com/en/actions)
- [OpenAI API Docs](https://platform.openai.com/docs/)

### Notes

- **Do not commit your `.env` or API keys.**
- The workflow file is a reference for learning **CI/CD with Docker and GitHub Actions**.
- Users can fork this repo and experiment with containerization **without needing a paid AWS account**.
