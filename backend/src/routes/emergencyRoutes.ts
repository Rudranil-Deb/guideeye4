import { Router } from 'express';
import { db } from '../db/database';

const router = Router();

// GET /api/emergency/contacts
router.get('/contacts', (req, res) => {
  const contacts = db.getEmergencyContacts();
  return res.json(contacts);
});

// GET /api/emergency/nearest-medical
router.get('/nearest-medical', (req, res) => {
  const locations = db.getLocations();
  const medicalLocs = locations.filter((l) => l.category === 'medical');
  const securityLocs = locations.filter((l) => l.category === 'security');
  const exits = locations.filter((l) => l.category === 'exit');

  return res.json({
    medical: medicalLocs,
    security: securityLocs,
    emergencyExits: exits,
    hotline: '+1 (555) 911-0000',
  });
});

export default router;
