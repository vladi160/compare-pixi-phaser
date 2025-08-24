import { BenchmarkHeader } from '@/components/benchmark-header';
import PixiCanvas from './pixi-canvas';

export default function PixiPage() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-white">
      <BenchmarkHeader />
      <PixiCanvas />
    </div>
  );
}
