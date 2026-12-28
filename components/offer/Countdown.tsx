'use client';

import { useEffect, useState } from 'react';

/** Sale runs through January 1, 2027 (US Central time). */
const DEADLINE = Date.parse('2027-01-02T00:00:00-06:00');

function useTimeLeft() {
  const [left, setLeft] = useState<number | null>(null); // null until mounted, so server and client markup match
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, DEADLINE - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return left;
}

export default function Countdown() {
  const left = useTimeLeft();
  const s = left === null ? null : Math.floor(left / 1000);
  const units: [string, number | null][] = [
    ['Days', s === null ? null : Math.floor(s / 86400)],
    ['Hours', s === null ? null : Math.floor(s / 3600) % 24],
    ['Minutes', s === null ? null : Math.floor(s / 60) % 60],
    ['Seconds', s === null ? null : s % 60],
  ];
  return (
    <div className="sale-timer" role="timer" aria-label="Time left in the sale">
      {units.map(([label, v]) => <div key={label}><strong>{v === null ? '--' : String(v).padStart(2, '0')}</strong><span>{label}</span></div>)}
    </div>
  );
}

/** Shows the offer until the deadline, then the fallback. */
export function UntilDeadline({ children, ended }: { children: React.ReactNode; ended: React.ReactNode }) {
  return <>{useTimeLeft() === 0 ? ended : children}</>;
}
