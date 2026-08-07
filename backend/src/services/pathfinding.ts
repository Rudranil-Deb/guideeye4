import { PathwayNode, PathwayEdge, RouteResult, TravelMode, StepInstruction } from '../types';

interface GraphNode {
  id: string;
  x: number;
  y: number;
  node: PathwayNode;
  neighbors: { edge: PathwayEdge; targetNodeId: string }[];
}

export class PathfindingService {
  private nodesMap: Map<string, GraphNode> = new Map();
  private edges: PathwayEdge[] = [];

  constructor(nodes: PathwayNode[], edges: PathwayEdge[]) {
    this.initGraph(nodes, edges);
  }

  public updateGraph(nodes: PathwayNode[], edges: PathwayEdge[]) {
    this.initGraph(nodes, edges);
  }

  private initGraph(nodes: PathwayNode[], edges: PathwayEdge[]) {
    this.nodesMap.clear();
    this.edges = edges;

    nodes.forEach((n) => {
      this.nodesMap.set(n.id, {
        id: n.id,
        x: n.x,
        y: n.y,
        node: n,
        neighbors: [],
      });
    });

    edges.forEach((edge) => {
      const source = this.nodesMap.get(edge.sourceNodeId);
      const target = this.nodesMap.get(edge.targetNodeId);

      if (source && target) {
        source.neighbors.push({ edge, targetNodeId: edge.targetNodeId });
        target.neighbors.push({ edge, targetNodeId: edge.sourceNodeId }); // Bidirectional pathway
      }
    });
  }

  // Euclidean Distance Heuristic for A*
  private heuristic(a: GraphNode, b: GraphNode): number {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  // Find shortest path using A* Algorithm
  public findRoute(
    startNodeId: string,
    targetNodeId: string,
    mode: TravelMode = 'walking',
    isWheelchairRequired: boolean = false,
    useDijkstra: boolean = false
  ): RouteResult | null {
    const startGraphNode = this.nodesMap.get(startNodeId);
    const targetGraphNode = this.nodesMap.get(targetNodeId);

    if (!startGraphNode || !targetGraphNode) {
      return null;
    }

    const openSet: Set<string> = new Set([startNodeId]);
    const gScore: Map<string, number> = new Map();
    const fScore: Map<string, number> = new Map();
    const cameFrom: Map<string, { nodeId: string; edge: PathwayEdge }> = new Map();

    this.nodesMap.forEach((_, id) => {
      gScore.set(id, Infinity);
      fScore.set(id, Infinity);
    });

    gScore.set(startNodeId, 0);
    fScore.set(startNodeId, useDijkstra ? 0 : this.heuristic(startGraphNode, targetGraphNode));

    while (openSet.size > 0) {
      // Get node in openSet with lowest fScore
      let currentId: string | null = null;
      let lowestF = Infinity;

      openSet.forEach((id) => {
        const score = fScore.get(id) ?? Infinity;
        if (score < lowestF) {
          lowestF = score;
          currentId = id;
        }
      });

      if (!currentId) break;

      if (currentId === targetNodeId) {
        // Path reconstructed
        return this.reconstructPath(cameFrom, currentId, mode, isWheelchairRequired, useDijkstra ? 'Dijkstra' : 'A*');
      }

      openSet.delete(currentId);
      const currentNode = this.nodesMap.get(currentId)!;

      for (const neighbor of currentNode.neighbors) {
        const { edge, targetNodeId: neighborId } = neighbor;

        // Filter based on travel mode constraints
        if (isWheelchairRequired || mode === 'wheelchair') {
          if (!edge.isWheelchairAccessible || edge.surfaceType === 'stairs' || edge.slope > 8) {
            continue; // Skip inaccessible edges
          }
        }

        if (mode === 'cycling' && !edge.allowsBicycles) {
          continue;
        }

        if (mode === 'driving' && !edge.allowsVehicles) {
          continue;
        }

        // Calculate edge cost with slope penalty
        let weightMultiplier = 1.0;
        if (edge.slope > 0) {
          weightMultiplier += (edge.slope / 10) * (mode === 'wheelchair' ? 1.5 : 0.5);
        }

        const tentativeGScore = (gScore.get(currentId) ?? Infinity) + edge.distance * weightMultiplier;

        if (tentativeGScore < (gScore.get(neighborId) ?? Infinity)) {
          cameFrom.set(neighborId, { nodeId: currentId, edge });
          gScore.set(neighborId, tentativeGScore);

          const neighborGraphNode = this.nodesMap.get(neighborId)!;
          const hVal = useDijkstra ? 0 : this.heuristic(neighborGraphNode, targetGraphNode);
          fScore.set(neighborId, tentativeGScore + hVal);

          if (!openSet.has(neighborId)) {
            openSet.add(neighborId);
          }
        }
      }
    }

    return null; // Route not found
  }

  private reconstructPath(
    cameFrom: Map<string, { nodeId: string; edge: PathwayEdge }>,
    currentId: string,
    mode: TravelMode,
    isWheelchairRequired: boolean,
    algorithmUsed: 'A*' | 'Dijkstra'
  ): RouteResult {
    const pathNodes: PathwayNode[] = [this.nodesMap.get(currentId)!.node];
    const pathEdges: PathwayEdge[] = [];
    let curr = currentId;

    while (cameFrom.has(curr)) {
      const parent = cameFrom.get(curr)!;
      pathEdges.unshift(parent.edge);
      curr = parent.nodeId;
      pathNodes.unshift(this.nodesMap.get(curr)!.node);
    }

    let totalDistanceMeters = 0;
    pathEdges.forEach((e) => (totalDistanceMeters += e.distance));

    // Calculate speed factors
    let speedMps = 1.4; // Walking default
    if (mode === 'wheelchair') speedMps = 1.1;
    else if (mode === 'cycling') speedMps = 4.2;
    else if (mode === 'driving') speedMps = 7.0;

    const estimatedTimeMinutes = Math.max(1, Math.round((totalDistanceMeters / speedMps) / 60));

    const steps = this.generateStepInstructions(pathNodes);

    return {
      path: pathNodes,
      edges: pathEdges,
      totalDistanceMeters: Math.round(totalDistanceMeters),
      estimatedTimeMinutes,
      travelMode: mode,
      isWheelchairAccessible: pathEdges.every((e) => e.isWheelchairAccessible),
      steps,
      algorithmUsed,
    };
  }

  private generateStepInstructions(nodes: PathwayNode[]): StepInstruction[] {
    const steps: StepInstruction[] = [];
    if (nodes.length === 0) return steps;

    steps.push({
      stepNumber: 1,
      instruction: `Start at ${nodes[0].name}`,
      distanceMeters: 0,
      direction: 'straight',
      nodeId: nodes[0].id,
      x: nodes[0].x,
      y: nodes[0].y,
    });

    for (let i = 1; i < nodes.length; i++) {
      const prev = nodes[i - 1];
      const curr = nodes[i];
      const next = nodes[i + 1];

      const dx = curr.x - prev.x;
      const dy = curr.y - prev.y;
      const dist = Math.round(Math.sqrt(dx * dx + dy * dy));

      let direction: StepInstruction['direction'] = 'straight';
      let turnText = 'Head towards';

      if (next) {
        // Compute angle change
        const v1x = curr.x - prev.x;
        const v1y = curr.y - prev.y;
        const v2x = next.x - curr.x;
        const v2y = next.y - curr.y;

        const crossProduct = v1x * v2y - v1y * v2x;
        const dotProduct = v1x * v2x + v1y * v2y;
        const angle = Math.atan2(crossProduct, dotProduct) * (180 / Math.PI);

        if (angle > 45) {
          direction = 'turn_right';
          turnText = 'Turn right towards';
        } else if (angle > 15) {
          direction = 'slight_right';
          turnText = 'Slight right towards';
        } else if (angle < -45) {
          direction = 'turn_left';
          turnText = 'Turn left towards';
        } else if (angle < -15) {
          direction = 'slight_left';
          turnText = 'Slight left towards';
        } else {
          direction = 'straight';
          turnText = 'Continue straight to';
        }
      } else {
        direction = 'arrive';
        turnText = 'Arrive at';
      }

      steps.push({
        stepNumber: i + 1,
        instruction: `${turnText} ${curr.name}`,
        distanceMeters: dist,
        direction,
        nodeId: curr.id,
        x: curr.x,
        y: curr.y,
      });
    }

    return steps;
  }
}
