import { useEffect, useId, useRef, useState } from 'react';

const COLOURS = ['#ffd86b', '#fff3c4', '#ffb347', '#ffe08a'];
const H = 58;

/**
 * টুনি বাল্ব: two strings of tiny bulbs draped across the width, twinkling,
 * like a lit-up biye bari at night. Re-lays itself when the width changes.
 */
export default function ToniLights({ className = '' }) {
  const ref = useRef(null);
  const id = useId().replace(/:/g, '');
  const [w, setW] = useState(0);

  useEffect(() => {
    const el = ref.current;
    const ro = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const width = w || 360;
  const n = Math.max(2, Math.round(width / 120));
  const span = width / n;
  const wires = [];
  const bulbs = [];
  [
    { sag: 24, off: 0, count: n },
    { sag: 38, off: span / 2, count: n + 1 },
  ].forEach(({ sag, off, count }, layer) => {
    for (let i = 0; i < count; i++) {
      const x0 = i * span - off;
      const x1 = x0 + span;
      wires.push(`M${x0.toFixed(1)} 4 Q${((x0 + x1) / 2).toFixed(1)} ${4 + sag * 2} ${x1.toFixed(1)} 4`);
      for (let k = 1; k < 8; k++) {
        const t = k / 8;
        const x = x0 + (x1 - x0) * t;
        if (x < -6 || x > width + 6) continue;
        const y = 4 + 4 * sag * t * (1 - t) + 3;
        const idx = bulbs.length;
        bulbs.push({
          x: x.toFixed(1),
          y: y.toFixed(1),
          c: COLOURS[(idx + layer) % COLOURS.length],
          delay: (-((idx * 0.53) % 2.4)).toFixed(2),
          dur: (1.6 + ((idx * 0.37) % 1.2)).toFixed(2),
        });
      }
    }
  });

  return (
    <div className={`toni ${className}`} ref={ref} aria-hidden="true">
      <svg width="100%" height={H} viewBox={`0 0 ${width} ${H}`}>
        <defs>
          <radialGradient id={`${id}-glow`}>
            <stop offset="0" stopColor="#ffe9a8" stopOpacity=".85" />
            <stop offset="1" stopColor="#ffe9a8" stopOpacity="0" />
          </radialGradient>
        </defs>
        {wires.map((d, i) => (
          <path key={i} d={d} stroke="rgba(20,4,6,.55)" strokeWidth="1.1" fill="none" />
        ))}
        {bulbs.map((b, i) => (
          <g key={i} transform={`translate(${b.x} ${b.y})`}>
            <g className="toni-bulb" style={{ animationDelay: `${b.delay}s`, animationDuration: `${b.dur}s` }}>
              <circle r="7.5" fill={`url(#${id}-glow)`} />
              <circle r="2.6" fill={b.c} />
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}
