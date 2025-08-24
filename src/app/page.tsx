import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { ArrowRight, Cpu, Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4 sm:p-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-bold font-headline text-primary tracking-tight">RenderRival</h1>
        <p className="text-muted-foreground mt-3 text-lg max-w-2xl mx-auto">
          A real-time performance showdown. Which WebGL renderer handles 5,000 nodes better?
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl w-full">
        <Link href="/pixi" className="group">
          <Card className="h-full transition-all duration-300 ease-in-out group-hover:border-primary group-hover:shadow-lg group-hover:-translate-y-1">
            <CardHeader>
              <div className="flex items-center gap-4">
                <Sparkles className="w-10 h-10 text-primary" />
                <div>
                  <CardTitle className="text-2xl font-headline">PixiJS</CardTitle>
                  <CardDescription>The Creation Engine for Digital Content.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-center text-sm font-medium text-primary">
                <span>Start PixiJS Benchmark</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link href="/phaser" className="group">
          <Card className="h-full transition-all duration-300 ease-in-out group-hover:border-primary group-hover:shadow-lg group-hover:-translate-y-1">
            <CardHeader>
              <div className="flex items-center gap-4">
                <Cpu className="w-10 h-10 text-primary" />
                <div>
                  <CardTitle className="text-2xl font-headline">Phaser</CardTitle>
                  <CardDescription>A fast, free, and fun open source HTML5 game framework.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-center text-sm font-medium text-primary">
                <span>Start Phaser Benchmark</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>
      <footer className="text-center mt-12 text-muted-foreground text-sm">
        <p>Each test renders 5,000 nodes with connections. Drag nodes to test interactive performance.</p>
      </footer>
    </main>
  );
}
