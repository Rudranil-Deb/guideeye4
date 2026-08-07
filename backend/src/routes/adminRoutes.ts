import { Router } from 'express';
import { db } from '../db/database';
import { Location, PathwayNode, PathwayEdge } from '../types';

const router = Router();

// GET /api/admin/analytics
router.get('/analytics', (req, res) => {
  const logs = db.getAnalytics();
  const locations = db.getLocations();
  const nodes = db.getNodes();
  const edges = db.getEdges();

  // Top searched destinations breakdown
  const destCounts: Record<string, number> = {};
  const modeCounts: Record<string, number> = { walking: 0, wheelchair: 0, cycling: 0, driving: 0 };

  logs.forEach((log) => {
    if (log.destinationName) {
      destCounts[log.destinationName] = (destCounts[log.destinationName] || 0) + 1;
    }
    if (log.travelMode) {
      modeCounts[log.travelMode] = (modeCounts[log.travelMode] || 0) + 1;
    }
  });

  const popularDestinations = Object.entries(destCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  return res.json({
    totalLocations: locations.length,
    totalNodes: nodes.length,
    totalEdges: edges.length,
    totalSearches: logs.length,
    modeBreakdown: modeCounts,
    popularDestinations,
    recentSearches: logs.slice(-10).reverse(),
  });
});

// POST /api/admin/locations (Create new building/location)
router.post('/locations', (req, res) => {
  try {
    const locData: Location = {
      id: 'loc_' + Date.now(),
      name: req.body.name || 'New Campus Building',
      shortCode: req.body.shortCode || 'NEW',
      category: req.body.category || 'department',
      buildingCode: req.body.buildingCode || 'Bldg-999',
      x: Number(req.body.x) || 400,
      y: Number(req.body.y) || 400,
      floorLevel: Number(req.body.floorLevel) || 1,
      isAccessible: req.body.isAccessible ?? true,
      hasElevator: req.body.hasElevator ?? false,
      hasRamp: req.body.hasRamp ?? true,
      description: req.body.description || 'Newly added campus location.',
      operatingHours: req.body.operatingHours || '08:00 AM - 08:00 PM',
      contactNumber: req.body.contactNumber,
      imageUrl: req.body.imageUrl,
    };

    const newLoc = db.addLocation(locData);
    return res.status(201).json(newLoc);
  } catch (err) {
    return res.status(500).json({ error: 'Failed to create location' });
  }
});

// PUT /api/admin/locations/:id (Update location)
router.put('/locations/:id', (req, res) => {
  const { id } = req.params;
  const updated = db.updateLocation(id, req.body);
  if (!updated) {
    return res.status(404).json({ error: 'Location not found' });
  }
  return res.json(updated);
});

// DELETE /api/admin/locations/:id
router.delete('/locations/:id', (req, res) => {
  const { id } = req.params;
  const success = db.deleteLocation(id);
  if (!success) {
    return res.status(404).json({ error: 'Location not found' });
  }
  return res.json({ message: 'Location deleted successfully' });
});

// POST /api/admin/nodes (Add pathway node)
router.post('/nodes', (req, res) => {
  const node: PathwayNode = {
    id: 'node_' + Date.now(),
    name: req.body.name || 'New Node',
    x: Number(req.body.x) || 500,
    y: Number(req.body.y) || 500,
    isAccessible: req.body.isAccessible ?? true,
    nodeType: req.body.nodeType || 'pathway',
  };
  const added = db.addNode(node);
  return res.status(201).json(added);
});

// POST /api/admin/edges (Add pathway edge)
router.post('/edges', (req, res) => {
  const edge: PathwayEdge = {
    id: 'edge_' + Date.now(),
    sourceNodeId: req.body.sourceNodeId,
    targetNodeId: req.body.targetNodeId,
    distance: Number(req.body.distance) || 100,
    slope: Number(req.body.slope) || 0,
    surfaceType: req.body.surfaceType || 'paved',
    isWheelchairAccessible: req.body.isWheelchairAccessible ?? true,
    allowsVehicles: req.body.allowsVehicles ?? false,
    allowsBicycles: req.body.allowsBicycles ?? true,
  };
  const added = db.addEdge(edge);
  return res.status(201).json(added);
});

export default router;
