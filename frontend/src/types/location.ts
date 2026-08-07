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
  nodeId?: string;          // Graph node ID for A* pathfinding
  floorLevel: number;
  isAccessible: boolean;
  hasElevator: boolean;
  hasRamp: boolean;
  description: string;
  operatingHours: string;
  contactNumber?: string;
  imageUrl?: string;
}

export interface CategoryInfo {
  id: string;
  label: string;
  icon: string;
}
