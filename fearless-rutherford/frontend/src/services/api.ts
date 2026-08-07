import { Location, RouteResult, ParsedQuery, TravelMode } from '../types/navigation';

const API_BASE = '/api';

export async function fetchLocations(category?: string, query?: string): Promise<Location[]> {
  try {
    const params = new URLSearchParams();
    if (category && category !== 'all') params.append('category', category);
    if (query) params.append('query', query);

    const res = await fetch(`${API_BASE}/locations?${params.toString()}`);
    if (!res.ok) throw new Error('Failed to fetch locations');
    return await res.json();
  } catch (err) {
    console.warn('API error, using local fallback:', err);
    return [];
  }
}

export async function parseNaturalQuery(query: string): Promise<ParsedQuery> {
  try {
    const res = await fetch(`${API_BASE}/ai/parse-query`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query }),
    });
    if (!res.ok) throw new Error('Query parse failed');
    return await res.json();
  } catch (err) {
    console.warn('AI query API error:', err);
    return {
      travelMode: 'walking',
      accessibilityRequired: false,
      rawQuery: query,
      confidence: 0.5,
    };
  }
}

export async function calculateRoute(
  startId: string,
  endId: string,
  travelMode: TravelMode = 'walking',
  accessibilityRequired: boolean = false,
  algorithm: 'A*' | 'Dijkstra' = 'A*'
): Promise<{ startLocation: Location | null; destinationLocation: Location | null; route: RouteResult }> {
  const res = await fetch(`${API_BASE}/navigation/route`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ startId, endId, travelMode, accessibilityRequired, algorithm }),
  });
  if (!res.ok) {
    const errData = await res.json();
    throw new Error(errData.error || 'Failed to calculate route');
  }
  return await res.json();
}

export async function sendAIChat(message: string): Promise<string> {
  try {
    const res = await fetch(`${API_BASE}/ai/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    });
    if (!res.ok) throw new Error('Chat request failed');
    const data = await res.json();
    return data.response;
  } catch (err) {
    return 'I am currently operating in offline mode. How can I assist you with campus locations?';
  }
}

export async function fetchEmergencyData() {
  try {
    const res = await fetch(`${API_BASE}/emergency/nearest-medical`);
    if (!res.ok) throw new Error('Failed to fetch emergency data');
    return await res.json();
  } catch (err) {
    return null;
  }
}

export async function adminLogin(email: string, password: string) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Login failed');
  }
  return await res.json();
}

export async function fetchAdminAnalytics(token: string) {
  const res = await fetch(`${API_BASE}/admin/analytics`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error('Failed to fetch analytics');
  return await res.json();
}
