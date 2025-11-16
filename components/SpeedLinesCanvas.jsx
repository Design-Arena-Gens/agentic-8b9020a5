"use client";
import { useEffect, useRef } from 'react';

export default function SpeedLinesCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const dpi = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
    function resize() {
      canvas.width = Math.floor(window.innerWidth * dpi);
      canvas.height = Math.floor(window.innerHeight * dpi);
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
    }
    resize();
    window.addEventListener('resize', resize);

    const lines = [];
    const count = 140;
    function init() {
      lines.length = 0;
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI / 3 + (Math.random() - 0.5) * 0.25;
        lines.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          speed: (2 + Math.random() * 7) * dpi,
          length: (120 + Math.random() * 500) * dpi,
          width: (0.8 + Math.random() * 3.2) * dpi,
          angle,
          alpha: 0.05 + Math.random() * 0.25,
          color: Math.random() < 0.18 ? '#7df9ff' : '#ffffff',
        });
      }
    }
    init();

    let last = performance.now();
    let rafId;
    function loop(now) {
      const dt = Math.min(34, now - last);
      last = now;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = 'screen';

      for (const l of lines) {
        ctx.save();
        ctx.translate(l.x, l.y);
        ctx.rotate(l.angle);
        const grad = ctx.createLinearGradient(0, 0, l.length, 0);
        grad.addColorStop(0, 'rgba(255,255,255,0)');
        grad.addColorStop(0.12, hexToRgba(l.color, l.alpha));
        grad.addColorStop(0.9, 'rgba(255,255,255,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, -l.width / 2, l.length, l.width);
        ctx.restore();

        l.x += Math.cos(l.angle) * l.speed * dt * 0.06;
        l.y += Math.sin(l.angle) * l.speed * dt * 0.06;

        if (l.x > canvas.width + l.length || l.y > canvas.height + l.length) {
          l.x = -Math.random() * 300 * dpi;
          l.y = Math.random() * canvas.height;
          l.speed = (2 + Math.random() * 7) * dpi;
          l.length = (120 + Math.random() * 500) * dpi;
          l.width = (0.8 + Math.random() * 3.2) * dpi;
          l.alpha = 0.05 + Math.random() * 0.25;
          l.color = Math.random() < 0.18 ? '#7df9ff' : '#ffffff';
        }
      }

      rafId = requestAnimationFrame(loop);
    }
    rafId = requestAnimationFrame(loop);

    const shake = () => {
      const strength = 6;
      const duration = 120;
      const start = performance.now();
      function doShake(t) {
        const elapsed = t - start;
        const p = 1 - Math.min(1, elapsed / duration);
        const dx = (Math.random() - 0.5) * strength * p;
        const dy = (Math.random() - 0.5) * strength * p;
        canvas.style.transform = `translate(${dx}px, ${dy}px)`;
        if (elapsed < duration) requestAnimationFrame(doShake);
        else canvas.style.transform = '';
      }
      requestAnimationFrame(doShake);
    };
    const interval = setInterval(shake, 1600);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      clearInterval(interval);
    };
  }, []);

  return <canvas ref={canvasRef} className="speed-lines" aria-hidden />;
}

function hexToRgba(hex, alpha) {
  const v = hex.replace('#', '');
  const bigint = parseInt(v, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r},${g},${b},${alpha})`;
}
