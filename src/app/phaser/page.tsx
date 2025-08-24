'use client';

import { BenchmarkHeader } from '@/components/benchmark-header';
import dynamic from 'next/dynamic';

const PhaserCanvas = dynamic(() => import('./phaser-canvas'), {
  ssr: false,
  loading: () => <div className="w-screen h-screen bg-white flex items-center justify-center"><p>Loading Benchmark...</p></div>
});


export default function PhaserPage() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-white">
      <BenchmarkHeader />
      <PhaserCanvas />
    </div>
  );
}
