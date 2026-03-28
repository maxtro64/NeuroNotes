# Deployment Guide

This guide will help you deploy the **Note Summarizer** application. The project has been updated to support production deployments seamlessly.

## Quick Start (Local Setup)

1.  **Install all dependencies:**
    From the root directory, run:
    ```bash
    npm run install-all
    ```
2.  **Run in development mode:**
    ```bash
    npm run dev
    ```

## Step 1: Prepare Environment Variables

### Backend (`backend/.env`)
Create a `.env` file in the `backend` folder with these keys:
-   `MONGODB_URI`: Your MongoDB connection string.
-   `JWT_SECRET`: A secure string for JWT tokens.
-   `API_KEY`: Your Gemini API key.
-   `PORT`: Defaults to 3000 if not set.
-   `FRONTEND_URL`: Set this to your frontend URL in production (e.g., `https://my-app.vercel.app`).
-   `NODE_ENV`: Set to `production` for deployment.

### Frontend (`frontend/.env`)
Create a `.env` file in the `frontend` folder:
-   `VITE_API_KEY`: Your Gemini API key (if used in the frontend).

## Step 2: Deployment Options

### Strategy A: The "Render Professional" Path (Recommended)
The project now includes a **`render.yaml`** file. This is the fastest way to deploy.

1.  **Connect to GitHub**: Link your repository to Render.
2.  **Blueprints**: Select **"Blueprints"** in the Render Navbar.
3.  **Automatic Provisioning**: Render will see your `render.yaml` and set up everything (Build/Start commands and Environment Variable placeholders) automatically.

---

## Strategy B: The Render Dashboard Path (Manual)
If you prefer setting it up manually in the Render dashboard:

1.  **New Web Service**: Select your repo.
2.  **Environment Settings**:
    -   **Runtime**: `Node`
    -   **Build Command**: `npm run install-all && npm run build`
    -   **Start Command**: `npm start`
3.  **Environment Variables**:
    -   `NODE_ENV`: `production`
    -   `MONGODB_URI`: *[Your connection string]*
    -   `JWT_SECRET`: *[Random secure string]*
    -   `API_KEY`: *[Your Gemini API Key]*
    -   `FRONTEND_URL`: *[Leave blank initially, then set to your Render URL after deploy]*

---

## Improvements Made for Deployment:
-   **Root package.json:** Allows managing both folders from one place.
-   **Dynamic Port & CORS:** Backend now uses environment variables for flexibility.
-   **Static File Serving:** The backend now serves the frontend build automatically in production mode.
-   **Scripts Setup:** Added missing `start` and `dev` scripts to the backend.
