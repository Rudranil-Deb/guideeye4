import { Router } from 'express';
import { db } from '../db/database';
import { fuzzySearchLocations } from '../services/fuzzySearch';

const router = Router();

// GET /api/locations
router.get('/', (req, res) => {
  try {
    const { category, query } = req.query;
    const locations = db.getLocations();

    if (query || category) {
      const results = fuzzySearchLocations(locations, (query as string) || '', category as string);
      return res.json(results);
    }

    return res.json(locations);
  } catch (err) {
    return res.status(500).json({ error: 'Failed to fetch locations' });
  }
});

// GET /api/locations/categories
router.get('/categories', (req, res) => {
  const categories = [
    { id: 'all', label: 'All Places', icon: 'map-pin' },
    { id: 'department', label: 'Departments', icon: 'book-open' },
    { id: 'library', label: 'Library', icon: 'library' },
    { id: 'canteen', label: 'Cafeterias', icon: 'coffee' },
    { id: 'washroom', label: 'Restrooms', icon: 'bath' },
    { id: 'atm', label: 'ATMs', icon: 'credit-card' },
    { id: 'parking', label: 'Parking Lots', icon: 'car' },
    { id: 'medical', label: 'Health Center', icon: 'heart-pulse' },
    { id: 'security', label: 'Security HQ', icon: 'shield-alert' },
    { id: 'auditorium', label: 'Auditoriums', icon: 'mic' },
    { id: 'hostel', label: 'Hostels', icon: 'home' },
    { id: 'sports', label: 'Sports Complex', icon: 'trophy' },
    { id: 'lab', label: 'Research Labs', icon: 'flask-conical' },
    { id: 'office', label: 'Admin Offices', icon: 'building' },
    { id: 'exit', label: 'Gates & Exits', icon: 'log-out' },
  ];
  return res.json(categories);
});

// GET /api/locations/:id
router.get('/:id', (req, res) => {
  const { id } = req.params;
  const location = db.getLocationById(id);
  if (!location) {
    return res.status(404).json({ error: 'Location not found' });
  }
  return res.json(location);
});

export default router;
