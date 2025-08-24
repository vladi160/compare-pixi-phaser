
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Gauge, Timer, MemoryStick, Database } from 'lucide-react';
import { useEffect, useState } from 'react';

const MetricItem = ({ icon, label, id, unit, defaultValue }: { icon: React.ReactNode, label: string, id: string, unit: string, defaultValue: string }) => (
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-2">
      {icon}
      <span className="text-sm">{label}</span>
    </div>
    <div className="font-mono text-sm">
      <span id={id} className="font-semibold">{defaultValue}</span>
      <span className="text-xs text-muted-foreground ml-1">{unit}</span>
    </div>
  </div>
);

export function PerformanceMetrics() {
  const [showMemory, setShowMemory] = useState(false);

  useEffect(() => {
    // performance.memory is not available in all browsers, so we check for it.
    if ((performance as any).memory) {
      setShowMemory(true);
    }
  }, []);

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
          id="fps"
          unit=""
          defaultValue="0"
        />
        <MetricItem
          icon={<Timer className="h-4 w-4 text-accent" />}
          label="Frame Time"
          id="frameTime"
          unit="ms"
          defaultValue="0.00"
        />
        <MetricItem
          icon={<Database className="h-4 w-4 text-accent" />}
          label="Nodes"
          id="nodeCount"
          unit=""
          defaultValue="0"
        />
        {showMemory && (
          <MetricItem
            icon={<MemoryStick className="h-4 w-4 text-accent" />}
            label="Heap"
            id="memory"
            unit="MB"
            defaultValue="0.0"
          />
        )}
      </CardContent>
    </Card>
  );
}
