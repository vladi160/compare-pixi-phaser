export interface Node {
  id: number;
  x: number;
  y: number;
  label: string;
}

export interface Edge {
  source: number;
  target: number;
}

export const NODE_COUNT = 5000;
export const NODE_RADIUS = 10;
export const LINE_THICKNESS = 1;

export const generateGraphData = (nodeCount: number, width: number, height: number): { nodes: Node[], edges: Edge[] } => {
  const nodes: Node[] = [];
  const edges: Edge[] = [];

  for (let i = 0; i < nodeCount; i++) {
    nodes.push({
      id: i,
      x: Math.random() * (width - NODE_RADIUS * 2) + NODE_RADIUS,
      y: Math.random() * (height - NODE_RADIUS * 2) + NODE_RADIUS,
      label: `${i}`,
    });
  }

  // Connect each node to the next few nodes to create a clustered look
  for (let i = 0; i < nodeCount; i++) {
    const connections = Math.floor(Math.random() * 2) + 1; // 1 to 2 connections
    for (let j = 1; j <= connections; j++) {
      const targetIndex = (i + j) % nodeCount;
      if (i !== targetIndex) {
          edges.push({ source: i, target: targetIndex });
      }
    }
  }

  return { nodes, edges };
};
