
'use client';

import React, { useRef, useEffect } from 'react';
import * as Phaser from 'phaser';
import { generateGraphData } from '@/lib/graph-data';
import { PerformanceMetrics } from '@/components/performance-metrics';
import type { Node as GraphNode } from '@/lib/graph-data';

const NODE_COUNT = 5000;
const NODE_RADIUS = 10;
const LINE_THICKNESS = 1;

class NodeContainer extends Phaser.GameObjects.Container {
    public graphNode!: GraphNode;
}

export default function PhaserCanvas() {
  const gameRef = useRef<Phaser.Game | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || gameRef.current) {
      return;
    }

    const fpsEl = document.getElementById('fps');
    const frameTimeEl = document.getElementById('frameTime');
    const memoryEl = document.getElementById('memory');
    const nodeCountEl = document.getElementById('nodeCount');
    if (nodeCountEl) nodeCountEl.textContent = NODE_COUNT.toLocaleString();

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
        if (fpsEl) fpsEl.textContent = this.game.loop.actualFps.toFixed(0);
        if (frameTimeEl) frameTimeEl.textContent = this.game.loop.delta.toFixed(2);
        
        if (performance.memory && this.game.loop.frame % 30 === 0 && memoryEl) {
           memoryEl.textContent = ((performance.memory as any).usedJSHeapSize / 1024 / 1024).toFixed(1);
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

    const game = new Phaser.Game(config);
    gameRef.current = game;

    return () => {
      game.destroy(true);
      gameRef.current = null;
    };
  }, []);

  return (
    <>
      <PerformanceMetrics />
      <div id="phaser-container" className="w-full h-full" />
    </>
  );
}
