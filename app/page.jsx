"use client";
import dynamic from 'next/dynamic';
import FilmGrain from '../components/FilmGrain';
import EnergyAura from '../components/EnergyAura';
const SpeedLinesCanvas = dynamic(() => import('../components/SpeedLinesCanvas'), { ssr: false });
import ImpactFlash from '../components/ImpactFlash';

export default function Page() {
  return (
    <main className="container">
      <FilmGrain />
      <SpeedLinesCanvas />
      <ImpactFlash />
      <div className="centerpiece">
        <EnergyAura />
        <h1 className="title">POWER LEVEL RISING</h1>
        <p className="subtitle">Unleash the 90s battle energy</p>
      </div>
      <footer className="footer">Built for Vercel</footer>
    </main>
  );
}
