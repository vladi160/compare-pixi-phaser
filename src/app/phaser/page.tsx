import { BenchmarkHeader } from '@/components/benchmark-header';
import PhaserCanvas from './phaser-canvas';

export default function PhaserPage() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-white">
      <BenchmarkHeader />
      <PhaserCanvas />
    </div>
  );
}
