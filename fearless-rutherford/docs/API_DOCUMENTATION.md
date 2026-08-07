# GuideEye API Documentation

Base URL: `http://localhost:5000/api`

## AI Endpoints

### `POST /ai/parse-query`
Parses natural language prompts into structured navigation parameters.
- **Request Body**: `{ "query": "Take me to Computer Science Dept" }`
- **Response**:
```json
{
  "source": "loc_north_gate",
  "destination": "loc_cs_dept",
  "travelMode": "walking",
  "accessibilityRequired": false,
  "confidence": 0.95
}
```

### `POST /ai/chat`
Conversational AI chatbot endpoint powered by Gemini.
- **Request Body**: `{ "message": "Where is the nearest study hall?" }`
- **Response**: `{ "response": "The Central Library has 4 floors of quiet study zones..." }`

## Navigation Endpoints

### `POST /navigation/route`
Computes shortest path between nodes/locations using A* or Dijkstra.
- **Request Body**:
```json
{
  "startId": "loc_cs_dept",
  "endId": "loc_central_library",
  "travelMode": "wheelchair",
  "algorithm": "A*"
}
```

### `GET /locations`
Fetch all campus locations or search by query string/category filter.
- **Query Params**: `?category=department&query=computer`

## Emergency Endpoints

### `GET /emergency/nearest-medical`
Fetch nearest 24/7 medical centers, security posts, and emergency gates.
