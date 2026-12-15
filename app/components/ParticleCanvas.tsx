'use client';

import { useEffect, useRef } from 'react';

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas!.getContext('2d');
    if (!ctx) return;

    let width: number, height: number;
    let particles: Array<{ x: number; y: number; vx: number; vy: number; size: number; baseX: number; baseY: number }> = [];

    function resize() {
      width = canvas!.width = canvas!.parentElement!.clientWidth;
      height = canvas!.height = canvas!.parentElement!.clientHeight;
      initParticles();
    }

    function initParticles() {
      particles = [];
      const cols = Math.floor(width / 24) + 1;
      const rows = Math.floor(height / 24) + 1;
      for (let i = 0; i < cols * rows; i++) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        particles.push({
          x: col * 24 + Math.random() * 8,
          y: row * 24 + Math.random() * 8,
          vx: 0,
          vy: 0,
          size: Math.random() * 2 + 1,
          baseX: col * 24,
          baseY: row * 24,
        });
      }
    }

    let mouseX = -1000;
    let mouseY = -1000;

    function handleMouseMove(e: MouseEvent) {
      if (canvas!.parentElement) {
        const rect = canvas!.parentElement.getBoundingClientRect();
        mouseX = e.clientX - rect.left;
        mouseY = e.clientY - rect.top;
      }
    }

    function update() {
      ctx!.clearRect(0, 0, width, height);
      ctx!.fillStyle = 'rgba(212, 163, 115, 0.15)';

      particles.forEach((p) => {
        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120) {
          const force = (120 - dist) / 120;
          const angle = Math.atan2(dy, dx);
          p.vx -= Math.cos(angle) * force * 1.5;
          p.vy -= Math.sin(angle) * force * 1.5;
        }

        p.vx *= 0.92;
        p.vy *= 0.92;

        p.x += p.vx + (p.baseX - p.x) * 0.05;
        p.y += p.vy + (p.baseY - p.y) * 0.05;

        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx!.fill();

        // Draw connections
        const dx2 = mouseX - p.x;
        const dy2 = mouseY - p.y;
        const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);
        if (dist2 < 120) {
          ctx!.beginPath();
          ctx!.moveTo(p.x, p.y);
          ctx!.lineTo(mouseX, mouseY);
          ctx!.strokeStyle = 'rgba(212, 163, 115, 0.08)';
          ctx!.lineWidth = 0.5;
          ctx!.stroke();
        }
      });

      requestAnimationFrame(update);
    }

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    resize();
    requestAnimationFrame(update);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-canvas" />;
}