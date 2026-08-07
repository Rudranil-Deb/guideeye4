import { Location } from './location';

export type TravelMode = 'walking' | 'wheelchair' | 'cycling' | 'driving';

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
  distance: number;
  slope: number;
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
  categoryIntent?: string;
  rawQuery: string;
  confidence: number;
}
