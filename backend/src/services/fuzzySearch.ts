import { Location } from '../types';

// Compute Levenshtein distance between two strings
export function levenshteinDistance(a: string, b: string): number {
  const str1 = a.toLowerCase();
  const str2 = b.toLowerCase();
  const matrix: number[][] = [];

  for (let i = 0; i <= str1.length; i++) {
    matrix[i] = [i];
  }
  for (let j = 0; j <= str2.length; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= str1.length; i++) {
    for (let j = 1; j <= str2.length; j++) {
      if (str1[i - 1] === str2[j - 1]) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j] + 1, // deletion
          matrix[i][j - 1] + 1, // insertion
          matrix[i - 1][j - 1] + 1 // substitution
        );
      }
    }
  }
  return matrix[str1.length][str2.length];
}

// Fuzzy search algorithm matching query against location name, category, code, and description
export function fuzzySearchLocations(locations: Location[], query: string, category?: string): Location[] {
  if (!query || query.trim() === '') {
    if (category && category !== 'all') {
      return locations.filter((loc) => loc.category === category);
    }
    return locations;
  }

  const q = query.trim().toLowerCase();

  const scored = locations
    .filter((loc) => !category || category === 'all' || loc.category === category)
    .map((loc) => {
      const name = loc.name.toLowerCase();
      const code = loc.shortCode.toLowerCase();
      const bldg = loc.buildingCode.toLowerCase();
      const cat = loc.category.toLowerCase();
      const desc = loc.description.toLowerCase();

      let score = 0;

      // Exact or prefix matches get top priority
      if (name === q || code === q) score += 100;
      else if (name.startsWith(q) || code.startsWith(q)) score += 80;
      else if (name.includes(q)) score += 60;
      else if (cat.includes(q) || bldg.includes(q)) score += 40;
      else if (desc.includes(q)) score += 20;
      else {
        // Fuzzy distance matching
        const words = name.split(' ');
        let minLev = 999;
        for (const w of words) {
          const dist = levenshteinDistance(w, q);
          if (dist < minLev) minLev = dist;
        }
        if (minLev <= 2) score += 30 - minLev * 10;
      }

      return { location: loc, score };
    });

  return scored
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.location);
}
