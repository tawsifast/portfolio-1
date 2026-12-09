'use client';

import type { CSSProperties } from 'react';
import { useReducedMotion } from 'framer-motion';

interface FireflySpec {
  top: string;
  left: string;
  size: number;
  dx1: string;
  dy1: string;
  dx2: string;
  dy2: string;
  driftDuration: string;
  pulseDuration: string;
  delay: string;
}

const FIREFLIES: FireflySpec[] = [
  { top: '8%', left: '12%', size: 8, dx1: '36px', dy1: '-42px', dx2: '-24px', dy2: '28px', driftDuration: '22s', pulseDuration: '5.5s', delay: '-2s' },
  { top: '14%', left: '78%', size: 10, dx1: '-44px', dy1: '32px', dx2: '28px', dy2: '-36px', driftDuration: '26s', pulseDuration: '6.2s', delay: '-5s' },
  { top: '22%', left: '34%', size: 6, dx1: '28px', dy1: '38px', dx2: '-32px', dy2: '-22px', driftDuration: '19s', pulseDuration: '4.8s', delay: '-1s' },
  { top: '28%', left: '62%', size: 12, dx1: '-30px', dy1: '-48px', dx2: '38px', dy2: '20px', driftDuration: '28s', pulseDuration: '7s', delay: '-8s' },
  { top: '35%', left: '8%', size: 7, dx1: '42px', dy1: '-26px', dx2: '-18px', dy2: '40px', driftDuration: '24s', pulseDuration: '5.2s', delay: '-3s' },
  { top: '42%', left: '88%', size: 9, dx1: '-38px', dy1: '-34px', dx2: '22px', dy2: '30px', driftDuration: '21s', pulseDuration: '6s', delay: '-6s' },
  { top: '48%', left: '24%', size: 11, dx1: '34px', dy1: '44px', dx2: '-40px', dy2: '-18px', driftDuration: '27s', pulseDuration: '6.8s', delay: '-11s' },
  { top: '54%', left: '52%', size: 6, dx1: '-26px', dy1: '34px', dx2: '30px', dy2: '-28px', driftDuration: '18s', pulseDuration: '4.5s', delay: '-4s' },
  { top: '61%', left: '72%', size: 9, dx1: '32px', dy1: '-38px', dx2: '-28px', dy2: '32px', driftDuration: '23s', pulseDuration: '5.8s', delay: '-9s' },
  { top: '67%', left: '15%', size: 10, dx1: '40px', dy1: '24px', dx2: '-22px', dy2: '-42px', driftDuration: '25s', pulseDuration: '6.4s', delay: '-7s' },
  { top: '74%', left: '42%', size: 7, dx1: '-34px', dy1: '-28px', dx2: '26px', dy2: '36px', driftDuration: '20s', pulseDuration: '5s', delay: '-12s' },
  { top: '79%', left: '84%', size: 12, dx1: '-42px', dy1: '26px', dx2: '24px', dy2: '-38px', driftDuration: '29s', pulseDuration: '7.4s', delay: '-3.5s' },
  { top: '86%', left: '28%', size: 8, dx1: '26px', dy1: '-36px', dx2: '-34px', dy2: '22px', driftDuration: '22s', pulseDuration: '5.6s', delay: '-10s' },
  { top: '91%', left: '64%', size: 9, dx1: '-28px', dy1: '-40px', dx2: '36px', dy2: '18px', driftDuration: '24s', pulseDuration: '6.1s', delay: '-14s' },
  { top: '18%', left: '49%', size: 7, dx1: '22px', dy1: '32px', dx2: '-28px', dy2: '-24px', driftDuration: '19s', pulseDuration: '4.9s', delay: '-6.5s' },
  { top: '38%', left: '44%', size: 10, dx1: '-36px', dy1: '28px', dx2: '32px', dy2: '-30px', driftDuration: '26s', pulseDuration: '6.5s', delay: '-13s' },
  { top: '58%', left: '92%', size: 7, dx1: '-30px', dy1: '-24px', dx2: '18px', dy2: '34px', driftDuration: '21s', pulseDuration: '5.3s', delay: '-4.5s' },
  { top: '83%', left: '7%', size: 11, dx1: '38px', dy1: '-32px', dx2: '-20px', dy2: '26px', driftDuration: '27s', pulseDuration: '6.9s', delay: '-15s' },
];

const ParticlesBackground = () => {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {FIREFLIES.map((firefly, index) => {
        const style = {
          top: firefly.top,
          left: firefly.left,
          width: `${firefly.size}px`,
          height: `${firefly.size}px`,
          '--dx1': firefly.dx1,
          '--dy1': firefly.dy1,
          '--dx2': firefly.dx2,
          '--dy2': firefly.dy2,
          '--drift-duration': firefly.driftDuration,
          '--pulse-duration': firefly.pulseDuration,
          '--delay': firefly.delay,
        } as CSSProperties;

        return <span key={index} className="firefly" style={style} />;
      })}
    </div>
  );
};

export default ParticlesBackground;
