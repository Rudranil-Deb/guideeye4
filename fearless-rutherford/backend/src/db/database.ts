import { Location, PathwayNode, PathwayEdge, EmergencyContact, SearchAnalytics } from '../types';
import { SEED_LOCATIONS, SEED_NODES, SEED_EDGES, SEED_EMERGENCY_CONTACTS } from './seedData';
import fs from 'fs';
import path from 'path';

// Memory/File DB manager providing fast, reliable data access
class DatabaseManager {
  private locations: Location[] = [];
  private nodes: PathwayNode[] = [];
  private edges: PathwayEdge[] = [];
  private emergencyContacts: EmergencyContact[] = [];
  private analyticsLogs: SearchAnalytics[] = [];

  constructor() {
    this.init();
  }

  private init() {
    // Load seeds into memory
    this.locations = [...SEED_LOCATIONS];
    this.nodes = [...SEED_NODES];
    this.edges = [...SEED_EDGES];
    this.emergencyContacts = [...SEED_EMERGENCY_CONTACTS];
  }

  public getLocations(): Location[] {
    return this.locations;
  }

  public getLocationById(id: string): Location | undefined {
    return this.locations.find((l) => l.id.toLowerCase() === id.toLowerCase() || l.shortCode.toLowerCase() === id.toLowerCase());
  }

  public addLocation(location: Location): Location {
    this.locations.push(location);
    return location;
  }

  public updateLocation(id: string, updatedData: Partial<Location>): Location | null {
    const index = this.locations.findIndex((l) => l.id === id);
    if (index === -1) return null;
    this.locations[index] = { ...this.locations[index], ...updatedData };
    return this.locations[index];
  }

  public deleteLocation(id: string): boolean {
    const initialLen = this.locations.length;
    this.locations = this.locations.filter((l) => l.id !== id);
    return this.locations.length < initialLen;
  }

  public getNodes(): PathwayNode[] {
    return this.nodes;
  }

  public addNode(node: PathwayNode): PathwayNode {
    this.nodes.push(node);
    return node;
  }

  public getEdges(): PathwayEdge[] {
    return this.edges;
  }

  public addEdge(edge: PathwayEdge): PathwayEdge {
    this.edges.push(edge);
    return edge;
  }

  public getEmergencyContacts(): EmergencyContact[] {
    return this.emergencyContacts;
  }

  public logAnalytics(query: string, travelMode: any, destinationName?: string) {
    const log: SearchAnalytics = {
      id: 'log_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
      query,
      timestamp: new Date().toISOString(),
      destinationName,
      travelMode,
    };
    this.analyticsLogs.push(log);
  }

  public getAnalytics(): SearchAnalytics[] {
    return this.analyticsLogs;
  }
}

export const db = new DatabaseManager();
