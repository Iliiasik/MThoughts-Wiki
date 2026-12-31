const SPECKS_PER_PIXEL = 1 / 16000;
const FRAME_MS = 80;
const MAX_ELAPSED_SECONDS = 0.2;
const TEXT_MARGIN = 16;

interface Speck {
  x: number;
  y: number;
  size: number;
  speed: number;
  phase: number;
}

function createSpeck(): Speck {
  return {
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    size: Math.random() < 0.25 ? 3 : 2,
    speed: 2 + Math.random() * 5,
    phase: Math.random() * Math.PI * 2,
  };
}

function covers({ left, right, top, bottom }: DOMRect, { x, y }: Speck): boolean {
  return x > left - TEXT_MARGIN && x < right + TEXT_MARGIN && y > top && y < bottom;
}

export class NightSkyRenderer {
  private readonly canvas: HTMLCanvasElement;
  private readonly context: CanvasRenderingContext2D;
  private readonly still = matchMedia('(prefers-reduced-motion: reduce)');
  private specks: Speck[] = [];
  private lastFrame = 0;
  private request = 0;

  constructor(canvas: HTMLCanvasElement) {
    const context = canvas.getContext('2d');
    if (!context) throw new Error('This browser has no 2D canvas');
    this.canvas = canvas;
    this.context = context;
  }

  start(): void {
    addEventListener('resize', this.fill);
    this.fill();
    this.request = requestAnimationFrame(this.tick);
  }

  stop(): void {
    removeEventListener('resize', this.fill);
    cancelAnimationFrame(this.request);
  }

  private readonly fill = (): void => {
    this.canvas.width = innerWidth;
    this.canvas.height = innerHeight;
    this.specks = Array.from({ length: Math.round(innerWidth * innerHeight * SPECKS_PER_PIXEL) }, createSpeck);
    this.draw(0);
  };

  private readonly tick = (now: number): void => {
    this.request = requestAnimationFrame(this.tick);
    if (now - this.lastFrame < FRAME_MS) return;
    if (this.still.matches) {
      this.draw(0);
    } else {
      this.rise(Math.min(MAX_ELAPSED_SECONDS, (now - this.lastFrame) / 1000));
      this.draw(now / 1000);
    }
    this.lastFrame = now;
  };

  private rise(seconds: number): void {
    for (const speck of this.specks) {
      speck.y -= speck.speed * seconds;
      if (speck.y < -speck.size) speck.y = this.canvas.height;
    }
  }

  private draw(seconds: number): void {
    const areas = [...document.querySelectorAll('[data-clear-sky]')].map((element) => element.getBoundingClientRect());
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.context.fillStyle = '#fff';
    for (const speck of this.specks) {
      if (!areas.some((area) => covers(area, speck))) this.drawSpeck(speck, seconds);
    }
  }

  private drawSpeck({ x, y, size, phase }: Speck, seconds: number): void {
    this.context.globalAlpha = 0.2 + 0.25 * (1 + Math.sin(phase + seconds * 0.8));
    this.context.fillRect(Math.round(x), Math.round(y), size, size);
  }
}
