'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Home, Sparkles, Cpu } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

export function BenchmarkHeader() {
  const pathname = usePathname();

  const isPixi = pathname === '/pixi';
  const isPhaser = pathname === '/phaser';

  return (
    <TooltipProvider>
      <header className="absolute top-4 left-4 z-10 flex items-center gap-2">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button asChild variant="outline" size="icon" className="bg-background/80 backdrop-blur-sm shadow-md">
              <Link href="/">
                <Home className="h-4 w-4" />
                <span className="sr-only">Home</span>
              </Link>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Back to Home</p>
          </TooltipContent>
        </Tooltip>
        
        <div className="flex items-center gap-1 rounded-lg border bg-background/80 p-1 backdrop-blur-sm shadow-md">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button asChild variant={isPixi ? 'secondary' : 'ghost'} size="sm" className={cn("gap-2", isPixi && 'text-primary font-semibold')}>
                <Link href="/pixi">
                  <Sparkles className="h-4 w-4" />
                  PixiJS
                </Link>
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Switch to PixiJS Benchmark</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button asChild variant={isPhaser ? 'secondary' : 'ghost'} size="sm" className={cn("gap-2", isPhaser && 'text-primary font-semibold')}>
                <Link href="/phaser">
                  <Cpu className="h-4 w-4" />
                  Phaser
                </Link>
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Switch to Phaser Benchmark</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </header>
    </TooltipProvider>
  );
}
