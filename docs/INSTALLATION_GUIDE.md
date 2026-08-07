# GuideEye Installation & Local Execution Guide

Follow these steps to run GuideEye on your local computer.

## Prerequisites
- Node.js (v18.0.0 or higher)
- NPM (v9.0.0 or higher)

## Quick Start (Single Command)

From the project root directory:

```bash
# 1. Install all dependencies for root, backend, and frontend
npm run install:all

# 2. Start both backend server (port 5000) and frontend (port 3000) concurrently
npm run dev
```

The application will be accessible at:
- **Frontend App**: `http://localhost:3000`
- **Backend API**: `http://localhost:5000/api/health`

## Environment Configuration

Copy `.env.example` to `.env` in both root and `backend/` directory:

```env
PORT=5000
NODE_ENV=development
GEMINI_API_KEY=your_gemini_api_key_here
JWT_SECRET=guideeye_super_secret_jwt_key_2026
```

> **Note**: If `GEMINI_API_KEY` is left blank, GuideEye automatically runs using its intelligent built-in natural language engine!

## Sample Admin Credentials
- **Email**: `admin@guideeye.edu`
- **Password**: `admin123`
