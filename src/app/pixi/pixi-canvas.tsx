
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

  useEffect(() => {
    if (!canvasRef.current || appRef.current) return;

    const fpsEl = document.getElementById('fps');
    const frameTimeEl = document.getElementById('frameTime');
    const memoryEl = document.getElementById('memory');
    const nodeCountEl = document.getElementById('nodeCount');
    if (nodeCountEl) nodeCountEl.textContent = NODE_COUNT.toLocaleString();

    let app: PIXI.Application;

    const init = async () => {
      app = new PIXI.Application();
      appRef.current = app;

      await app.init({
        width: window.innerWidth,
        height: window.innerHeight,
        backgroundColor: 0xffffff,
        antialias: true,
        resolution: window.devicePixelRatio || 1,
        autoDensity: true,
      });
      canvasRef.current?.appendChild(app.view as unknown as Node);

      const { nodes, edges } = generateGraphData(NODE_COUNT, app.screen.width, app.screen.height, NODE_RADIUS);

      const edgeContainer = new PIXI.Container();
      app.stage.addChild(edgeContainer);
      const allEdges = new PIXI.Graphics();
      edgeContainer.addChild(allEdges);

      const nodeContainer = new PIXI.Container();
      app.stage.addChild(nodeContainer);

      const nodeObjects: PIXI.Graphics[] = [];

      nodes.forEach(nodeData => {
        const node = new PIXI.Graphics();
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
      
      let draggedNode: PIXI.Graphics | null = null;
      let dragOffset = new PIXI.Point();

      const onDragStart = (event: PIXI.FederatedPointerEvent) => {
        draggedNode = event.currentTarget as PIXI.Graphics;
        app.stage.toLocal(event.global, undefined, dragOffset);
        dragOffset.x -= draggedNode.x;
        dragOffset.y -= draggedNode.y;
        draggedNode.alpha = 0.7;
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
            const newPosition = event.global.clone();
            app.stage.toLocal(newPosition, undefined, newPosition);
            draggedNode.x = newPosition.x - dragOffset.x;
            draggedNode.y = newPosition.y - dragOffset.y;
            redrawAllEdges();
        }
      };
      
      nodeObjects.forEach(node => {
          node.on('pointerdown', onDragStart);
      });
      app.stage.on('pointerup', onDragEnd);
      app.stage.on('pointerupoutside', onDragEnd);

      app.ticker.add(() => {
        if (fpsEl) fpsEl.textContent = app.ticker.FPS.toFixed(0);
        if (frameTimeEl) frameTimeEl.textContent = app.ticker.deltaMS.toFixed(2);
        if (performance.memory && app.ticker.frame % 30 === 0 && memoryEl) {
            memoryEl.textContent = ((performance.memory as any).usedJSHeapSize / 1024 / 1024).toFixed(1);
        }
      });
    }

    init();

    const handleResize = () => {
      if (appRef.current?.renderer) {
        appRef.current.renderer.resize(window.innerWidth, window.innerHeight);
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (appRef.current) {
        appRef.current.destroy(true, true);
        appRef.current = null;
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
