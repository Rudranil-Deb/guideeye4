# 👁️ GuideEye — AI-Powered University Campus Navigation System

GuideEye is a production-ready, full-stack campus navigation web application designed for students, faculty, and visitors. Powered by **Google Gemini AI**, **A* Shortest Path Algorithms**, and **Web Speech API**, GuideEye turns natural language queries into step-free, multi-modal campus routes on an interactive map.

---

## 🌟 Key Features

1. **AI Natural Language Understanding (Google Gemini)**
   - Accepts conversational prompts: *"Take me to the Computer Science Department"*, *"Show the fastest wheelchair accessible route to the administration building"*, *"Find the nearest washroom"*.
   - Uses `@google/genai` to extract source, destination, travel mode, accessibility requirements, and intent.
   - Intelligent local fallback parser for offline operation.

2. **Smart Pathfinder Engine**
   - Implements **A\*** and **Dijkstra** shortest path graph algorithms.
   - Multi-modal support: **Walking**, **Wheelchair**, **Cycling**, and **Driving**.
   - Calculates distance in meters/feet, travel time in minutes, and slope penalties.

3. **Interactive Vector Campus Map**
   - 2D Canvas/SVG interactive map with smooth zoom and pan controls.
   - 35+ realistic campus locations (Departments, Libraries, Cafeterias, Restrooms, ATMs, Parking, Health Center, Hostels, Sports Complex, Security HQ).
   - Animated route polyline, waypoint turn markers, and user location pulse animation.
   - Interactive building detail popups.

4. **Web Speech Voice Assistant**
   - Voice search via Web Speech API speech-to-text.
   - Spoken turn-by-turn navigation instructions text-to-speech.

5. **Live Navigation Mode**
   - Step-by-step guidance banner with direction arrows.
   - Replay voice turn instructions and track progress along nodes.

6. **Accessibility Suite**
   - High Contrast Mode, Large Text Mode, Reduced Motion Option.
   - 100% Step-free wheelchair route optimization.

7. **1-Click Emergency SOS**
   - Locates 24/7 medical clinic, campus security HQ, emergency exit gates, and hotlines (`911`).

8. **Admin Command Center**
   - Manage campus locations (CRUD buildings, coordinates, floor levels, accessibility flags).
   - Graph network pathway node editor.
   - View navigation analytics and route metrics.

---

## 🚀 Technology Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Lucide Icons, Framer Motion, Web Speech API
- **Backend**: Node.js, Express, TypeScript, JWT Auth
- **AI**: Google Gemini API (`@google/genai`)
- **Algorithms**: A* Shortest Path, Dijkstra, Levenshtein Fuzzy Search

---

## 🛠️ Quick Installation & Local Execution

Run the application locally with a single command from the root directory:

```bash
# 1. Install dependencies for root, backend, and frontend
npm run install:all

# 2. Run backend & frontend concurrently
npm run dev
```

App URLs:
- **Frontend App**: `http://localhost:3000`
- **Backend Server**: `http://localhost:5000`

---

## 🔐 Sample Admin Login Credentials

- **Email**: `admin@guideeye.edu`
- **Password**: `admin123`

---

## 📁 Project Structure

```
├── backend/
│   ├── src/
│   │   ├── config/       # Env configuration
│   │   ├── db/           # Seed data (35+ locations, nodes, edges)
│   │   ├── routes/       # AI, Navigation, Locations, Emergency, Admin, Auth
│   │   ├── services/     # A* Pathfinder, Gemini AI, Fuzzy Search
│   │   └── server.ts     # Express server
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/   # Map, Navigation, AI Assistant, Emergency, Admin
│   │   ├── context/      # Navigation, Accessibility, Auth, Theme
│   │   ├── pages/        # HomePage, ExplorePage, EmergencyPage, AdminPage, LoginPage
│   │   ├── services/     # API Client, Speech Service
│   │   └── App.tsx
│   └── package.json
├── database/             # SQL schema & seed scripts
├── docs/                 # Architecture, API docs, Installation guide
└── package.json          # Monorepo root scripts
```

---

Built with ❤️ for accessible, intelligent university campus navigation.
