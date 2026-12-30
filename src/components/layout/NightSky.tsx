import { useEffect, useRef } from 'react';
import { NightSkyRenderer } from '@/lib/night-sky';

export function NightSky() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvas.current) return;
    const sky = new NightSkyRenderer(canvas.current);
    sky.start();
    return () => sky.stop();
  }, []);

  return (
    <canvas ref={canvas} className="pointer-events-none fixed inset-0 -z-1 size-full bg-linear-to-b from-sky to-deep" />
  );
}
