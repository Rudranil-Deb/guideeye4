import { GoogleGenAI } from '@google/genai';
import { config } from '../config/env';
import { ParsedQuery, TravelMode, LocationCategory, Location } from '../types';
import { fuzzySearchLocations } from './fuzzySearch';

let aiInstance: GoogleGenAI | null = null;
if (config.geminiApiKey) {
  try {
    aiInstance = new GoogleGenAI({ apiKey: config.geminiApiKey });
  } catch (err) {
    console.warn('Gemini API initialization warning:', err);
  }
}

export class AIService {
  // Parse user natural language prompt into structured navigation intent
  public static async parseNavigationQuery(query: string, locations: Location[]): Promise<ParsedQuery> {
    const qLower = query.toLowerCase();

    // Determine travel mode
    let travelMode: TravelMode = 'walking';
    if (qLower.includes('wheelchair') || qLower.includes('accessible') || qLower.includes('ramp') || qLower.includes('elevator')) {
      travelMode = 'wheelchair';
    } else if (qLower.includes('cycle') || qLower.includes('bike') || qLower.includes('bicycles')) {
      travelMode = 'cycling';
    } else if (qLower.includes('drive') || qLower.includes('car') || qLower.includes('parking')) {
      travelMode = 'driving';
    }

    const accessibilityRequired = travelMode === 'wheelchair' || qLower.includes('wheelchair');

    // Check for category intent (washroom, atm, medical, canteen, parking, library, exit, hostel, etc.)
    let categoryIntent: LocationCategory | undefined;
    if (qLower.includes('washroom') || qLower.includes('restroom') || qLower.includes('toilet') || qLower.includes('bathroom')) {
      categoryIntent = 'washroom';
    } else if (qLower.includes('atm') || qLower.includes('cash') || qLower.includes('bank')) {
      categoryIntent = 'atm';
    } else if (qLower.includes('medical') || qLower.includes('doctor') || qLower.includes('hospital') || qLower.includes('clinic') || qLower.includes('first aid')) {
      categoryIntent = 'medical';
    } else if (qLower.includes('cafeteria') || qLower.includes('canteen') || qLower.includes('food') || qLower.includes('coffee') || qLower.includes('juice')) {
      categoryIntent = 'canteen';
    } else if (qLower.includes('parking') || qLower.includes('lot') || qLower.includes('park car')) {
      categoryIntent = 'parking';
    } else if (qLower.includes('library') || qLower.includes('books') || qLower.includes('study')) {
      categoryIntent = 'library';
    } else if (qLower.includes('security') || qLower.includes('guard') || qLower.includes('police') || qLower.includes('lost and found')) {
      categoryIntent = 'security';
    } else if (qLower.includes('gate') || qLower.includes('exit') || qLower.includes('entrance')) {
      categoryIntent = 'exit';
    }

    // Try parsing with Gemini API if key is available
    if (aiInstance) {
      try {
        const locationNames = locations.map((l) => `${l.name} (${l.shortCode}, ${l.category})`).join(', ');
        const prompt = `You are a campus navigation assistant AI. Given the user query: "${query}"
Campus locations available: [${locationNames}]

Extract structured JSON with keys:
- source (string or null)
- destination (string or null - match closely with one of the available locations)
- travelMode ("walking" | "wheelchair" | "cycling" | "driving")
- accessibilityRequired (boolean)
- categoryIntent (string or null: "washroom" | "atm" | "medical" | "canteen" | "parking" | "library" | "security" | "department" | "hostel")

Respond ONLY with valid JSON, no markdown formatting.`;

        const response = await aiInstance.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt,
        });

        const text = response.text || '';
        const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
        const parsed = JSON.parse(cleanJson);

        if (parsed.destination || parsed.source) {
          return {
            source: parsed.source || undefined,
            destination: parsed.destination || undefined,
            travelMode: parsed.travelMode || travelMode,
            accessibilityRequired: parsed.accessibilityRequired ?? accessibilityRequired,
            categoryIntent: parsed.categoryIntent || categoryIntent,
            rawQuery: query,
            confidence: 0.95,
          };
        }
      } catch (err) {
        console.warn('Gemini API call failed, using intelligent rule parser:', err);
      }
    }

    // Fallback Intelligent Location Extraction
    let sourceLoc: string | undefined;
    let destLoc: string | undefined;

    // Check "from X to Y" or "to Y from X" patterns
    const fromToMatch = qLower.match(/from\s+([^to]+)\s+to\s+(.+)/i);
    const toFromMatch = qLower.match(/(?:take me to|how do i reach|show route to|find|where is)\s+([^from]+)(?:\s+from\s+(.+))?/i);

    if (fromToMatch) {
      const srcQuery = fromToMatch[1].trim();
      const destQuery = fromToMatch[2].trim();
      const srcMatches = fuzzySearchLocations(locations, srcQuery);
      const destMatches = fuzzySearchLocations(locations, destQuery);
      if (srcMatches.length > 0) sourceLoc = srcMatches[0].id;
      if (destMatches.length > 0) destLoc = destMatches[0].id;
    } else if (toFromMatch) {
      const destQuery = toFromMatch[1].trim();
      const srcQuery = toFromMatch[2]?.trim();
      const destMatches = fuzzySearchLocations(locations, destQuery);
      if (destMatches.length > 0) destLoc = destMatches[0].id;
      if (srcQuery) {
        const srcMatches = fuzzySearchLocations(locations, srcQuery);
        if (srcMatches.length > 0) sourceLoc = srcMatches[0].id;
      }
    }

    // If destination not yet matched, try fuzzy matching entire query string
    if (!destLoc) {
      const matches = fuzzySearchLocations(locations, query, categoryIntent);
      if (matches.length > 0) {
        destLoc = matches[0].id;
      }
    }

    return {
      source: sourceLoc,
      destination: destLoc,
      travelMode,
      accessibilityRequired,
      categoryIntent,
      rawQuery: query,
      confidence: 0.85,
    };
  }

  // Answer campus questions / chatbot interaction
  public static async answerCampusQuestion(userMessage: string, contextData: { locations: Location[]; activeRoute?: any }): Promise<string> {
    if (aiInstance) {
      try {
        const locationsSummary = contextData.locations.map((l) => `- ${l.name} (${l.category}): ${l.description}`).join('\n');
        const systemPrompt = `You are GuideEye AI, an intelligent university campus guide.
Be friendly, helpful, concise, and clear.
Campus locations list:
${locationsSummary}

User question: "${userMessage}"

If asked about routes, washrooms, ATMs, food, or security, provide helpful steps and highlight accessible facilities.`;

        const response = await aiInstance.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: systemPrompt,
        });

        if (response.text) return response.text;
      } catch (err) {
        console.warn('Gemini chat failed, using fallback responses:', err);
      }
    }

    // Fallback Conversational Response
    const msg = userMessage.toLowerCase();
    if (msg.includes('library') || msg.includes('study')) {
      return 'The Central Library & Knowledge Hub (LIB) is located near the North Central Walkway. It features 4 floors of quiet study rooms and digital archives, open 07:00 AM - 11:00 PM with full wheelchair accessibility.';
    }
    if (msg.includes('food') || msg.includes('canteen') || msg.includes('cafeteria') || msg.includes('eat')) {
      return 'The Main Student Cafeteria (CAF) is located at the center of campus. You can also visit the Student Union (SUB) or the Green Lawn Juice Kiosk near the central library quad.';
    }
    if (msg.includes('medical') || msg.includes('doctor') || msg.includes('emergency')) {
      return 'The 24/7 University Health & Medical Center is located on the East Campus Avenue near the Security HQ. In case of immediate emergency, click the red SOS button on top!';
    }
    if (msg.includes('wheelchair') || msg.includes('accessible')) {
      return 'GuideEye prioritizes step-free routes! When starting navigation, select the Wheelchair mode icon to automatically compute step-free ramps, elevators, and smooth paved pathways.';
    }
    if (msg.includes('computer science') || msg.includes('cs')) {
      return 'The Computer Science Department (Bldg-101) is located in the Northwest Quad. It includes AI labs, robotics suites, and computer classrooms on floors 1-3 with elevator access.';
    }

    return `GuideEye is here to help! You can ask me to find campus departments, classrooms, libraries, cafeterias, ATMs, restrooms, parking, or calculate wheelchair-accessible routes anywhere on campus.`;
  }
}
