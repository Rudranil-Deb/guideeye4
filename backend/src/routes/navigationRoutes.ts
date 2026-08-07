import { Router } from 'express';
import { PathfindingService } from '../services/pathfinding';
import { db } from '../db/database';
import { TravelMode } from '../types';

const router = Router();

// Location ID → Graph Node ID mapping (must match SEED_NODES)
const LOCATION_TO_NODE_MAP: Record<string, string> = {
  'loc_cs_dept':         'node_cs_entrance',
  'loc_central_library': 'node_lib_entrance',
  'loc_main_cafeteria':  'node_caf_entrance',
  'loc_admin_block':     'node_adm_entrance',
  'loc_health_center':   'node_med_entrance',
  'loc_security_hq':     'node_sec_entrance',
  'loc_ee_dept':         'node_ee_entrance',
  'loc_mech_eng':        'node_mech_entrance',
  'loc_auditorium':      'node_aud_entrance',
  'loc_sports_complex':  'node_sports_entrance',
  'loc_parking_north':   'node_pkg_a',
  'loc_parking_south':   'node_pkg_b',
  'loc_parking_east':    'node_pkg_c',
  'loc_parking_west':    'node_pkg_d',
  'loc_washroom_north':  'node_n_crossway',
  'loc_washroom_center': 'node_lib_entrance',
  'loc_washroom_south':  'node_adm_entrance',
  'loc_atm_campus_hub':  'node_caf_entrance',
  'loc_atm_south':       'node_s_gate',
  'loc_hostel_alpha':    'node_hostel_a',
  'loc_hostel_beta':     'node_hostel_b',
  'loc_north_gate':      'node_n_gate',
  'loc_south_gate':      'node_s_gate',
  'loc_west_gate':       'node_w_gate',
  'loc_east_gate':       'node_e_gate',
  'loc_science_quad':    'node_sci_entrance',
  'loc_biotech_center':  'node_bio_entrance',
  'loc_innovation_hub':  'node_inn_entrance',
  'loc_student_union':   'node_sub_entrance',
  'loc_open_amphitheater': 'node_amp_entrance',
  'loc_canteen_green':   'node_n_crossway',
  'loc_first_aid_post':  'node_sports_entrance',
  'loc_guest_house':     'node_guest_house',
  'loc_post_office':     'node_mid_w_hub',
  'loc_botanical_garden': 'node_botanical',
};

// Calculate route between locations/nodes
router.post('/route', (req, res) => {
  try {
    const { startId, endId, travelMode = 'walking', accessibilityRequired = false, algorithm = 'A*' } = req.body;

    if (!startId || !endId) {
      return res.status(400).json({ error: 'startId and endId parameters are required' });
    }

    const nodes = db.getNodes();
    const edges = db.getEdges();

    // Map location ID → node ID using explicit map; fall back to closest-node search
    const resolveNodeId = (id: string): string => {
      // Direct node ID (already a node)
      if (nodes.find(n => n.id === id)) return id;

      // Location-to-node explicit map
      if (LOCATION_TO_NODE_MAP[id]) return LOCATION_TO_NODE_MAP[id];

      // Fallback: closest node by coordinates
      const loc = db.getLocationById(id);
      if (loc) return findClosestNodeId(loc.x, loc.y, nodes);

      return nodes[0]?.id || '';
    };

    const startNodeId = resolveNodeId(startId);
    const endNodeId   = resolveNodeId(endId);

    const startLoc = db.getLocationById(startId);
    const endLoc   = db.getLocationById(endId);

    const pathfinder = new PathfindingService(nodes, edges);
    const mode = (travelMode as TravelMode) || 'walking';
    const isWheelchair = accessibilityRequired || mode === 'wheelchair';
    const useDijkstra = algorithm === 'Dijkstra';

    const route = pathfinder.findRoute(startNodeId, endNodeId, mode, isWheelchair, useDijkstra);

    if (!route) {
      return res.status(404).json({
        error: 'No valid route found between the specified points for this mode of travel. Try a different travel mode.',
      });
    }

    db.logAnalytics(
      `Route from ${startLoc?.name || startId} to ${endLoc?.name || endId}`,
      mode,
      endLoc?.name
    );

    return res.json({
      startLocation: startLoc || null,
      destinationLocation: endLoc || null,
      route,
    });
  } catch (err: any) {
    console.error('Error calculating route:', err);
    return res.status(500).json({ error: 'Internal server error while calculating route' });
  }
});

// GET nearest location of specific category
router.get('/nearest', (req, res) => {
  try {
    const { category, x, y } = req.query;
    if (!category || !x || !y) {
      return res.status(400).json({ error: 'category, x, and y parameters are required' });
    }

    const userX = parseFloat(x as string);
    const userY = parseFloat(y as string);
    const locations = db.getLocations().filter((l) => l.category === (category as string));

    if (locations.length === 0) {
      return res.status(404).json({ error: `No locations found in category ${category}` });
    }

    let nearest = locations[0];
    let minDist = Infinity;

    locations.forEach((loc) => {
      const dist = Math.hypot(loc.x - userX, loc.y - userY);
      if (dist < minDist) { minDist = dist; nearest = loc; }
    });

    return res.json({ nearest, distanceMeters: Math.round(minDist) });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to find nearest location' });
  }
});

function findClosestNodeId(x: number, y: number, nodes: any[]): string {
  let closestId = nodes[0]?.id || '';
  let minDist = Infinity;

  nodes.forEach((n) => {
    const dist = Math.hypot(n.x - x, n.y - y);
    if (dist < minDist) { minDist = dist; closestId = n.id; }
  });

  return closestId;
}

export default router;
