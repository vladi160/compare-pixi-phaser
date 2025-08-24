'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Gauge, Timer, MemoryStick, Database } from 'lucide-react';

interface PerformanceMetricsProps {
  fps: number;
  frameTime: number;
  nodeCount: number;
  memory: number | null;
}

const MetricItem = ({ icon, label, value, unit }: { icon: React.ReactNode, label: string, value: string, unit: string }) => (
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-2">
      {icon}
      <span className="text-sm">{label}</span>
    </div>
    <div className="font-mono text-sm">
      <span className="font-semibold">{value}</span>
      <span className="text-xs text-muted-foreground ml-1">{unit}</span>
    </div>
  </div>
);

export function PerformanceMetrics({ fps, frameTime, nodeCount, memory }: PerformanceMetricsProps) {
  return (
    <Card className="absolute top-4 right-4 z-10 w-60 bg-background/80 backdrop-blur-sm shadow-lg border-primary/20">
      <CardHeader className="p-3">
        <CardTitle className="text-base">Performance Metrics</CardTitle>
      </CardHeader>
      <Separator className="mx-3 w-auto" />
      <CardContent className="p-3 space-y-2">
        <MetricItem
          icon={<Gauge className="h-4 w-4 text-accent" />}
          label="FPS"
          value={fps.toFixed(0)}
          unit=""
        />
        <MetricItem
          icon={<Timer className="h-4 w-4 text-accent" />}
          label="Frame Time"
          value={frameTime.toFixed(2)}
          unit="ms"
        />
        <MetricItem
          icon={<Database className="h-4 w-4 text-accent" />}
          label="Nodes"
          value={nodeCount.toLocaleString()}
          unit=""
        />
        {memory !== null && (
          <MetricItem
            icon={<MemoryStick className="h-4 w-4 text-accent" />}
            label="Heap"
            value={memory.toFixed(1)}
            unit="MB"
          />
        )}
      </CardContent>
    </Card>
  );
}
