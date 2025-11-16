"use client";
import { useEffect, useState } from 'react';

export default function ImpactFlash() {
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    let timeout;
    const tick = () => {
      setFlash(true);
      setTimeout(() => setFlash(false), 60);
      const next = 2200 + Math.random() * 2200;
      timeout = setTimeout(tick, next);
    };
    timeout = setTimeout(tick, 1500);
    return () => clearTimeout(timeout);
  }, []);

  return <div className={`impact-flash ${flash ? 'show' : ''}`} aria-hidden />;
}
