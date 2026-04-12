# 🧠 NeuroNotes | Smart AI Assistant

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Gemini AI](https://img.shields.io/badge/Gemini_AI-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://deepmind.google/technologies/gemini/)

NeuroNotes is a state-of-the-art AI-powered platform designed to transform the way you interact with information. Whether you need to summarize long documents, have a casual conversation with an AI tutor, or get technical explanations, NeuroNotes adapts to your needs with ease.

## ✨ Core Features

### 🚀 Smart Summarization
Turn long, complex text into concise, readable points in seconds. Choose your complexity level:
- **Simple**: For a quick "too long; didn't read" overview.
- **Medium**: Balanced summary for students and professionals.
- **Detailed**: Comprehensive breakdown with key insights and real-world examples.

### 🎭 Personality & Style Adaptation
Communicate the way you want! Our AI can switch styles instantly:
- **Casual (WhatsApp Style)**: Emojis, short phrases, and relatable analogies.
- **Formal**: Professional, academic language for work or school.
- **Humorous**: Friendly and quirky to keep learning engaging.

### 🔐 Secure & Private
- **JWT Authentication**: Industry-standard secure login system.
- **Environment Protection**: Sensitive API keys and database strings are never committed to GitHub.
- **User Privacy**: Your notes and history are protected by encrypted authentication.

### 📱 Premium User Experience
- **Micro-Animations**: Smooth transitions and floating elements for a lively feel.
- **Glassmorphism**: Modern, sleek UI with translucent cards and radial gradients.
- **Responsive Design**: Works perfectly across mobile, tablet, and desktop.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS 4, Lucide React, Axios.
- **Backend**: Node.js, Express 5, Mongoose.
- **AI Engine**: Google Gemini 1.5 Flash API.
- **Database**: MongoDB Atlas.
- **Security**: bcryptjs, JSON Web Tokens (JWT), Helmet, Express Rate Limit.

---

## 📂 Project Structure

```mermaid
graph TD
    A[Root] --> B[frontend]
    A --> C[backend]
    B --> B1[src/components]
    B --> B2[src/utils/api.js]
    C --> C1[controllers]
    C --> C2[routes]
    C --> C3[services/geminiService.js]
    C --> C4[config/db.js]
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas Account
- Google Gemini API Key ([Get it here](https://aistudio.google.com/app/apikey))

### 1. Clone & Install
```bash
git clone https://github.com/yourusername/NeuroNotes.git
cd NeuroNotes
```

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Open .env and add your MONGODB_URI, JWT_SECRET, and API_KEY
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
npm run dev
```

### 4. Direct Deployment (Render)
This project includes a `render.yaml` for unified deployment. Simply connect your repo to Render and it will auto-detect the configuration.

---

## 🛡️ Best Practices & Security
- **No Secrets in Code**: All sensitive data is handled via `process.env`.
- **Protected Routes**: Main AI features are gated behind authentication.
- **Input Sanitization**: Backend implements basic protection against common vulnerabilities.

## 📄 License
Distributed under the MIT License. See `LICENSE` for more information.

---

<p align="center">Made with ❤️ for students and curious minds</p>
