'use client';

import React, { useRef, useEffect, useState } from 'react';
import * as PIXI from 'pixi.js';
import { generateGraphData, NODE_COUNT, NODE_RADIUS, LINE_THICKNESS } from '@/lib/graph-data';
import { PerformanceMetrics } from '@/components/performance-metrics';
import type { Node as GraphNode } from '@/lib/graph-data';

// Extend PIXI.Graphics to store graph node info
class NodeCircle extends PIXI.Graphics {
  public graphNode!: GraphNode;
  public edges: EdgeLine[] = [];
}

class EdgeLine extends PIXI.Graphics {
  public sourceNode!: NodeCircle;
  public targetNode!: NodeCircle;
}

export default function PixiCanvas() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<PIXI.Application | null>(null);

  const [fps, setFps] = useState(0);
  const [frameTime, setFrameTime] = useState(0);
  const [memory, setMemory] = useState<number | null>(null);

  useEffect(() => {
    if (!canvasRef.current || appRef.current) return;

    // Create Pixi application
    const app = new PIXI.Application();
    appRef.current = app;

    async function init() {
      await app.init({
        width: window.innerWidth,
        height: window.innerHeight,
        backgroundColor: 0xffffff,
        antialias: true,
        resolution: window.devicePixelRatio || 1,
        autoDensity: true,
      });
      canvasRef.current?.appendChild(app.view as unknown as Node);

      const { nodes, edges } = generateGraphData(NODE_COUNT, app.screen.width, app.screen.height);

      const edgeContainer = new PIXI.Container();
      app.stage.addChild(edgeContainer);
      const allEdges = new PIXI.Graphics();
      edgeContainer.addChild(allEdges);

      const nodeContainer = new PIXI.Container();
      app.stage.addChild(nodeContainer);

      const nodeObjects: NodeCircle[] = [];

      nodes.forEach(nodeData => {
        const node = new NodeCircle();
        node.graphNode = nodeData;
        node.position.set(nodeData.x, nodeData.y);
        node.circle(0, 0, NODE_RADIUS);
        node.fill(0x4285F4);
        node.stroke({ width: 2, color: 0x2c6fdd });
        
        node.eventMode = 'static';
        node.cursor = 'pointer';
        nodeObjects.push(node);
        nodeContainer.addChild(node);

        const text = new PIXI.Text({
          text: nodeData.label,
          style: new PIXI.TextStyle({
            fontSize: 10,
            fill: 0xffffff,
          })
        });
        text.anchor.set(0.5);
        node.addChild(text);
      });
      
      const redrawAllEdges = () => {
          allEdges.clear();
          allEdges.stroke({ width: LINE_THICKNESS, color: 0xcccccc });
          edges.forEach(edge => {
            const sourceNode = nodeObjects[edge.source];
            const targetNode = nodeObjects[edge.target];
            if (sourceNode && targetNode) {
              allEdges.moveTo(sourceNode.x, sourceNode.y);
              allEdges.lineTo(targetNode.x, targetNode.y);
            }
          });
      };
      
      redrawAllEdges();
      
      let draggedNode: NodeCircle | null = null;
      let dragOffset = new PIXI.Point();

      const onDragStart = (event: PIXI.FederatedPointerEvent) => {
        draggedNode = event.currentTarget as NodeCircle;
        app.stage.toLocal(event.global, undefined, dragOffset);
        dragOffset.x -= draggedNode.x;
        dragOffset.y -= draggedNode.y;
        draggedNode.alpha = 0.7;
      };

      const onDragEnd = () => {
        if (draggedNode) {
            draggedNode.alpha = 1;
            draggedNode = null;
        }
      };

      const onDragMove = (event: PIXI.FederatedPointerEvent) => {
        if (draggedNode) {
            const newPosition = event.global.clone();
            app.stage.toLocal(newPosition, undefined, newPosition);
            draggedNode.x = newPosition.x - dragOffset.x;
            draggedNode.y = newPosition.y - dragOffset.y;
            redrawAllEdges();
        }
      };
      
      nodeObjects.forEach(node => {
          node.on('pointerdown', onDragStart)
      });
      app.stage.on('pointerup', onDragEnd);
      app.stage.on('pointerupoutside', onDragEnd);
      app.stage.on('pointermove', onDragMove);

      // Performance monitoring
      let lastTime = performance.now();
      let frameCount = 0;
      app.ticker.add(() => {
        const now = performance.now();
        const delta = now - lastTime;
        
        frameCount++;
        if (delta >= 1000) {
          setFps(frameCount);
          frameCount = 0;
          lastTime = now;
          if (performance.memory) {
            setMemory((performance.memory as any).usedJSHeapSize / 1024 / 1024);
          }
        }
        setFrameTime(app.ticker.deltaMS);
      });
    }

    init();

    const handleResize = () => {
      if (appRef.current) {
        appRef.current.renderer.resize(window.innerWidth, window.innerHeight);
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (appRef.current) {
        appRef.current.destroy(true, { children: true, texture: true, baseTexture: true });
        appRef.current = null;
      }
      if (canvasRef.current) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        while (canvasRef.current.firstChild) {
          // eslint-disable-next-line react-hooks/exhaustive-deps
          canvasRef.current.removeChild(canvasRef.current.firstChild);
        }
      }
    };
  }, []);

  return (
    <>
      <PerformanceMetrics fps={fps} frameTime={frameTime} nodeCount={NODE_COUNT} memory={memory} />
      <div ref={canvasRef} className="w-full h-full" />
    </>
  );
}
