import { useEffect, useRef } from 'react';

/**
 * Lightweight, non-intrusive full-viewport light snowfall overlay.
 * Uses a single pre-rendered snowflake sprite and pointer-events: none for 60fps smoothness.
 */
export default function SnowfallOverlay() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (motionQuery?.matches) return undefined;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    // Pre-render one soft radial snowflake sprite once (zero per-frame gradient allocations)
    const sprite = document.createElement('canvas');
    sprite.width = 24;
    sprite.height = 24;
    const sCtx = sprite.getContext('2d');
    const grad = sCtx.createRadialGradient(12, 12, 0, 12, 12, 12);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.6, 'rgba(240, 246, 255, 0.65)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    sCtx.fillStyle = grad;
    sCtx.fillRect(0, 0, 24, 24);

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const FLAKE_COUNT = 42;
    const flakes = Array.from({ length: FLAKE_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 4 + Math.random() * 6,
      speedY: 26 + Math.random() * 38,
      driftPhase: Math.random() * Math.PI * 2,
      driftAmp: 14 + Math.random() * 20,
      alpha: 0.34 + Math.random() * 0.42,
    }));

    let animId = 0;
    let prev = performance.now();

    const render = (now) => {
      animId = requestAnimationFrame(render);
      if (document.hidden) {
        prev = now;
        return;
      }

      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        f.y += f.speedY * dt;
        f.driftPhase += 0.85 * dt;
        f.x += Math.sin(f.driftPhase) * f.driftAmp * dt;

        if (f.y > height + 10) {
          f.y = -10;
          f.x = Math.random() * width;
        }
        if (f.x > width + 10) f.x = -10;
        if (f.x < -10) f.x = width + 10;

        ctx.globalAlpha = f.alpha;
        ctx.drawImage(sprite, f.x - f.size * 0.5, f.y - f.size * 0.5, f.size, f.size);
      }
      ctx.globalAlpha = 1;
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="snowfall-canvas" aria-hidden="true" />;
}
