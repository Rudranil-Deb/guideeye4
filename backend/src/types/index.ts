export type TravelMode = 'walking' | 'wheelchair' | 'cycling' | 'driving';

export type LocationCategory =
  | 'department'
  | 'library'
  | 'canteen'
  | 'washroom'
  | 'atm'
  | 'parking'
  | 'medical'
  | 'security'
  | 'auditorium'
  | 'hostel'
  | 'sports'
  | 'lab'
  | 'office'
  | 'exit';

export interface Location {
  id: string;
  name: string;
  shortCode: string;
  category: LocationCategory;
  buildingCode: string;
  x: number;
  y: number;
  floorLevel: number;
  isAccessible: boolean;
  hasElevator: boolean;
  hasRamp: boolean;
  description: string;
  operatingHours: string;
  contactNumber?: string;
  imageUrl?: string;
}

export interface PathwayNode {
  id: string;
  name: string;
  x: number;
  y: number;
  isAccessible: boolean;
  nodeType: 'pathway' | 'building_entrance' | 'intersection' | 'emergency_exit';
}

export interface PathwayEdge {
  id: string;
  sourceNodeId: string;
  targetNodeId: string;
  distance: number; // in meters
  slope: number; // angle in degrees
  surfaceType: 'paved' | 'asphalt' | 'gravel' | 'stairs' | 'ramp' | 'indoor_hall';
  isWheelchairAccessible: boolean;
  allowsVehicles: boolean;
  allowsBicycles: boolean;
}

export interface StepInstruction {
  stepNumber: number;
  instruction: string;
  distanceMeters: number;
  direction: 'straight' | 'turn_left' | 'turn_right' | 'slight_left' | 'slight_right' | 'u_turn' | 'arrive';
  nodeId: string;
  x: number;
  y: number;
}

export interface RouteResult {
  path: PathwayNode[];
  edges: PathwayEdge[];
  totalDistanceMeters: number;
  estimatedTimeMinutes: number;
  travelMode: TravelMode;
  isWheelchairAccessible: boolean;
  steps: StepInstruction[];
  algorithmUsed: 'A*' | 'Dijkstra';
}

export interface ParsedQuery {
  source?: string;
  destination?: string;
  travelMode: TravelMode;
  accessibilityRequired: boolean;
  categoryIntent?: LocationCategory;
  rawQuery: string;
  confidence: number;
}

export interface EmergencyContact {
  id: string;
  name: string;
  category: 'medical' | 'security' | 'fire' | 'police';
  phone: string;
  buildingLocation: string;
  x: number;
  y: number;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'superadmin';
}

export interface SearchAnalytics {
  id: string;
  query: string;
  timestamp: string;
  destinationName?: string;
  travelMode: TravelMode;
}
