# GuideEye Architecture & Algorithm Documentation

GuideEye is an AI-powered campus navigation system built on modern web technologies and graph algorithms.

## System Architecture

```mermaid
graph TD
    User[User / Student / Visitor] --> UI[React 18 + Vite Frontend]
    UI --> Voice[Web Speech API (Speech to Text & Text to Speech)]
    UI --> Map[Canvas/SVG 2D Interactive Vector Map]
    UI --> APIClient[Axios/Fetch API Client]
    
    APIClient --> Express[Express TypeScript Backend API]
    Express --> Gemini[Google Gemini AI Engine (@google/genai)]
    Express --> AStar[A* & Dijkstra Pathfinding Engine]
    Express --> Fuzzy[Fuzzy Levenshtein Search Engine]
    Express --> DB[(SQLite Database Manager)]
```

## Core Algorithms

### 1. A* Shortest Path Pathfinder (`/backend/src/services/pathfinding.ts`)
- **Euclidean Distance Heuristic**: \(h(n) = \sqrt{(x_n - x_{goal})^2 + (y_n - y_{goal})^2}\)
- **Cost Function**: \(f(n) = g(n) + h(n)\)
- **Edge Weight Adjustments**:
  - Slope penalties for wheelchair modes
  - Stairs exclusion for wheelchair and bicycle modes
  - Speed factors: Walking (1.4 m/s), Wheelchair (1.1 m/s), Cycling (4.2 m/s), Driving (7.0 m/s)

### 2. Natural Language Intent Parsing
- Google Gemini API (`@google/genai` model `gemini-2.5-flash`) extracts structured JSON:
  `{ source, destination, travelMode, accessibilityRequired, categoryIntent }`
- Built-in smart rule engine fallback for zero-fail offline execution.

### 3. Fuzzy Location Autocomplete
- Levenshtein distance matrix matching location names, short codes, building numbers, and category tags.
