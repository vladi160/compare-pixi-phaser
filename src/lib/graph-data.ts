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

export const generateGraphData = (nodeCount: number, width: number, height: number, nodeRadius: number): { nodes: Node[], edges: Edge[] } => {
  const nodes: Node[] = [];
  const edges: Edge[] = [];

  for (let i = 0; i < nodeCount; i++) {
    nodes.push({
      id: i,
      x: Math.random() * (width - nodeRadius * 2) + nodeRadius,
      y: Math.random() * (height - nodeRadius * 2) + nodeRadius,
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
