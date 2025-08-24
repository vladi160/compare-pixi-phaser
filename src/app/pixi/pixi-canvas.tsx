
'use client';

import React, { useRef, useEffect } from 'react';
import * as PIXI from 'pixi.js';
import { generateGraphData } from '@/lib/graph-data';
import { PerformanceMetrics } from '@/components/performance-metrics';

const NODE_COUNT = 5000;
const NODE_RADIUS = 10;
const LINE_THICKNESS = 1;

export default function PixiCanvas() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<PIXI.Application | null>(null);
  const resizeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Synchronously create the app instance
    const app = new PIXI.Application();
    appRef.current = app;

    // Asynchronously initialize the application
    (async () => {
      await app.init({
        resizeTo: canvasRef.current || undefined,
        backgroundColor: 0xffffff,
        antialias: true,
        resolution: window.devicePixelRatio || 1,
        autoDensity: true,
      });

      if (canvasRef.current && !canvasRef.current.contains(app.canvas)) {
        canvasRef.current.appendChild(app.canvas);
      }

      const fpsEl = document.getElementById('fps');
      const frameTimeEl = document.getElementById('frameTime');
      const memoryEl = document.getElementById('memory');
      const nodeCountEl = document.getElementById('nodeCount');
      if (nodeCountEl) nodeCountEl.textContent = NODE_COUNT.toLocaleString();

      const { nodes, edges } = generateGraphData(NODE_COUNT, app.screen.width, app.screen.height, NODE_RADIUS);

      const edgeContainer = new PIXI.Container();
      app.stage.addChild(edgeContainer);
      const allEdges = new PIXI.Graphics();
      edgeContainer.addChild(allEdges);

      const nodeContainer = new PIXI.Container();
      app.stage.addChild(nodeContainer);

      const nodeObjects: PIXI.Container[] = [];

      nodes.forEach(nodeData => {
        const nodeCircle = new PIXI.Graphics()
          .circle(0, 0, NODE_RADIUS)
          .fill(0x4285F4)
          .stroke({ width: 2, color: 0x2c6fdd });

        const text = new PIXI.Text({
            text: nodeData.label,
            style: new PIXI.TextStyle({
                fontSize: 10,
                fill: 0xffffff,
                align: 'center',
            })
        });
        text.anchor.set(0.5);

        const node = new PIXI.Container();
        node.position.set(nodeData.x, nodeData.y);
        node.addChild(nodeCircle);
        node.addChild(text);
        
        node.eventMode = 'static';
        node.cursor = 'pointer';
        
        nodeContainer.addChild(node);
        nodeObjects.push(node);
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
      
      let draggedNode: PIXI.Container | null = null;
      let dragOffset = new PIXI.Point();

      const onDragStart = (event: PIXI.FederatedPointerEvent) => {
        draggedNode = event.currentTarget as PIXI.Container;
        draggedNode.alpha = 0.7;
        const localPos = app.stage.toLocal(event.global);
        dragOffset.x = localPos.x - draggedNode.x;
        dragOffset.y = localPos.y - draggedNode.y;
        app.stage.on('pointermove', onDragMove);
      };

      const onDragEnd = () => {
        if (draggedNode) {
            app.stage.off('pointermove', onDragMove);
            draggedNode.alpha = 1;
            draggedNode = null;
        }
      };

      const onDragMove = (event: PIXI.FederatedPointerEvent) => {
        if (draggedNode) {
            const newPosition = app.stage.toLocal(event.global);
            draggedNode.x = newPosition.x - dragOffset.x;
            draggedNode.y = newPosition.y - dragOffset.y;
            redrawAllEdges();
        }
      };
      
      nodeObjects.forEach(node => {
          node.on('pointerdown', onDragStart);
      });
      app.stage.eventMode = 'static';
      app.stage.hitArea = app.screen;
      app.stage.on('pointerup', onDragEnd);
      app.stage.on('pointerupoutside', onDragEnd);

      app.ticker.add(() => {
        if (fpsEl) fpsEl.textContent = app.ticker.FPS.toFixed(0);
        if (frameTimeEl) frameTimeEl.textContent = app.ticker.deltaMS.toFixed(2);
        if (performance.memory && app.ticker.frame % 30 === 0 && memoryEl) {
            memoryEl.textContent = ((performance.memory as any).usedJSHeapSize / 1024 / 1024).toFixed(1);
        }
      });

    })();
    
    // Cleanup function
    return () => {
      if (appRef.current) {
        // Destroy the app instance
        appRef.current.destroy(true, {
          children: true,
          texture: true,
          baseTexture: true,
        });
        appRef.current = null;
      }
      if (resizeTimeoutRef.current) {
        clearTimeout(resizeTimeoutRef.current);
      }
    };
  }, []);

  return (
    <>
      <PerformanceMetrics />
      <div ref={canvasRef} className="w-full h-full" />
    </>
  );
}
