
import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

@Component({
  selector: 'app-hero',
  imports: [RouterLink],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero implements AfterViewInit, OnDestroy {
  @ViewChild('networkCanvas')
  private canvasRef!: ElementRef<HTMLCanvasElement>;

  private context!: CanvasRenderingContext2D;
  private particles: Particle[] = [];
  private animationFrameId = 0;
  private resizeObserver?: ResizeObserver;

  private width = 0;
  private height = 0;
  private pixelRatio = 1;

  private readonly connectionDistance = 165;
  private readonly particleCount = 115;

  private readonly reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  );

  ngAfterViewInit(): void {
    const canvas = this.canvasRef.nativeElement;
    const context = canvas.getContext('2d');

    if (!context) return;

    this.context = context;

    this.resizeObserver = new ResizeObserver(() => {
      this.resizeCanvas();
    });

    this.resizeObserver.observe(canvas.parentElement!);

    this.resizeCanvas();

    if (this.reducedMotion.matches) {
      this.drawFrame(0);
      return;
    }

    this.animate();
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animationFrameId);
    this.resizeObserver?.disconnect();
  }

  private resizeCanvas(): void {
    const canvas = this.canvasRef.nativeElement;
    const rect = canvas.getBoundingClientRect();

    this.width = rect.width;
    this.height = rect.height;

    this.pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = this.width * this.pixelRatio;
    canvas.height = this.height * this.pixelRatio;

    this.context.setTransform(
      this.pixelRatio,
      0,
      0,
      this.pixelRatio,
      0,
      0,
    );

    this.createParticles();

    if (this.reducedMotion.matches) {
      this.drawFrame(0);
    }
  }

  private createParticles(): void {
    this.particles = [];

    for (let i = 0; i < this.particleCount; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 1.6 + 1.0,
      });
    }
  }

  private animate(): void {
    this.drawFrame(performance.now());

    this.animationFrameId = requestAnimationFrame(() => {
      this.animate();
    });
  }

  private drawFrame(time: number): void {
    const ctx = this.context;

    ctx.clearRect(0, 0, this.width, this.height);

    this.updateParticles();
    this.drawConnections(time);
    this.drawParticles();
  }

  private updateParticles(): void {
    for (const particle of this.particles) {
      particle.x += particle.vx;
      particle.y += particle.vy;

      if (particle.x < 0 || particle.x > this.width) {
        particle.vx *= -1;
      }

      if (particle.y < 0 || particle.y > this.height) {
        particle.vy *= -1;
      }

      particle.x = Math.max(0, Math.min(this.width, particle.x));
      particle.y = Math.max(0, Math.min(this.height, particle.y));
    }
  }

  private drawConnections(time: number): void {
    const ctx = this.context;

    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const a = this.particles[i];
        const b = this.particles[j];

        const dx = b.x - a.x;
        const dy = b.y - a.y;

        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > this.connectionDistance) continue;

        const opacity = 1 - distance / this.connectionDistance;

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);

        ctx.strokeStyle = `rgba(225, 6, 0, ${opacity * 0.28})`;
        ctx.lineWidth = 0.85;
        ctx.stroke();

        this.drawLightPulse(
          a,
          b,
          i * 13 + j * 7,
          time,
          opacity,
        );
      }
    }
  }

  private drawLightPulse(
    a: Particle,
    b: Particle,
    seed: number,
    time: number,
    opacity: number,
  ): void {
    const ctx = this.context;

    const progress = (time * 0.00018 + seed * 0.137) % 1;

    const x = a.x + (b.x - a.x) * progress;
    const y = a.y + (b.y - a.y) * progress;

    const pulseOpacity = opacity * 0.85;

    ctx.beginPath();
    ctx.arc(x, y, 2.5, 0, Math.PI * 2);

    ctx.fillStyle = `rgba(225, 6, 0, ${pulseOpacity})`;

    ctx.shadowBlur = 12;
    ctx.shadowColor = '#E10600';

    ctx.fill();

    ctx.shadowBlur = 0;
  }

  private drawParticles(): void {
    const ctx = this.context;

    for (const particle of this.particles) {
      ctx.beginPath();

      ctx.arc(
        particle.x,
        particle.y,
        particle.radius,
        0,
        Math.PI * 2,
      );

      ctx.fillStyle = 'rgba(255, 100, 95, 0.9)';

      ctx.shadowBlur = 8;
      ctx.shadowColor = '#E10600';

      ctx.fill();

      ctx.shadowBlur = 0;
    }
  }
}
