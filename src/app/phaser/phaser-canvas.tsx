'use client';

import React, { useRef, useEffect, useState } from 'react';
import Phaser from 'phaser';
import { generateGraphData } from '@/lib/graph-data';
import { PerformanceMetrics } from '@/components/performance-metrics';
import type { Node as GraphNode } from '@/lib/graph-data';

const NODE_COUNT = 5000;
const NODE_RADIUS = 10;
const LINE_THICKNESS = 1;

// Extend Phaser.GameObjects.Container to store graph node info
class NodeContainer extends Phaser.GameObjects.Container {
    public graphNode!: GraphNode;
}

export default function PhaserCanvas() {
  const gameRef = useRef<Phaser.Game | null>(null);
  const [fps, setFps] = useState(0);
  const [frameTime, setFrameTime] = useState(0);
  const [memory, setMemory] = useState<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || gameRef.current) {
      return;
    }

    class BenchmarkScene extends Phaser.Scene {
      private allEdges!: Phaser.GameObjects.Graphics;
      private nodeObjects: NodeContainer[] = [];
      private edgesData: { source: number; target: number }[] = [];

      constructor() {
        super({ key: 'BenchmarkScene' });
      }

      create() {
        const { nodes, edges } = generateGraphData(NODE_COUNT, this.scale.width, this.scale.height, NODE_RADIUS);
        this.edgesData = edges;

        this.allEdges = this.add.graphics();
        
        nodes.forEach(nodeData => {
          const circle = this.add.circle(0, 0, NODE_RADIUS, 0x4285F4).setStrokeStyle(2, 0x2c6fdd);
          const text = this.add.text(0, 0, nodeData.label, { fontSize: '10px', color: '#ffffff' }).setOrigin(0.5);
          
          const nodeContainer = this.add.container(nodeData.x, nodeData.y, [circle, text]) as NodeContainer;
          nodeContainer.setSize(NODE_RADIUS * 2, NODE_RADIUS * 2);
          nodeContainer.setInteractive();
          nodeContainer.graphNode = nodeData;

          this.input.setDraggable(nodeContainer);
          this.nodeObjects.push(nodeContainer);
        });

        this.redrawAllEdges();

        this.input.on('drag', (_pointer: Phaser.Input.Pointer, gameObject: Phaser.GameObjects.Container, dragX: number, dragY: number) => {
            gameObject.x = dragX;
            gameObject.y = dragY;
            this.redrawAllEdges();
        });
      }
      
      redrawAllEdges() {
        this.allEdges.clear();
        this.allEdges.lineStyle(LINE_THICKNESS, 0xcccccc, 1);
        
        this.edgesData.forEach(edge => {
            const sourceNode = this.nodeObjects[edge.source];
            const targetNode = this.nodeObjects[edge.target];
            if (sourceNode && targetNode) {
                this.allEdges.lineBetween(sourceNode.x, sourceNode.y, targetNode.x, targetNode.y);
            }
        });
      }

      update() {
        setFps(this.game.loop.actualFps);
        setFrameTime(this.game.loop.delta);

        if (performance.memory && this.game.loop.frame % 30 === 0) { // Update memory every 30 frames
           setMemory((performance.memory as any).usedJSHeapSize / 1024 / 1024);
        }
      }
    }

    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      width: window.innerWidth,
      height: window.innerHeight,
      parent: 'phaser-container',
      backgroundColor: '#ffffff',
      scene: [BenchmarkScene],
      scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.CENTER_BOTH
      }
    };

    gameRef.current = new Phaser.Game(config);

    return () => {
      if (gameRef.current) {
        gameRef.current.destroy(true);
        gameRef.current = null;
      }
    };
  }, []);

  return (
    <>
      <PerformanceMetrics fps={fps} frameTime={frameTime} nodeCount={NODE_COUNT} memory={memory} />
      <div id="phaser-container" className="w-full h-full" />
    </>
  );
}
