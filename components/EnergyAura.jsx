"use client";
import { useEffect, useRef } from 'react';

export default function EnergyAura() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let t = 0;
    let raf;
    function animate() {
      t += 0.02;
      const scale = 1 + Math.sin(t) * 0.04;
      const hue = 190 + Math.sin(t * 0.7) * 30;
      el.style.setProperty('--aura-scale', String(scale));
      el.style.setProperty('--aura-hue', String(hue));
      raf = requestAnimationFrame(animate);
    }
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="aura" ref={ref} aria-hidden>
      <div className="fighter" />
    </div>
  );
}
