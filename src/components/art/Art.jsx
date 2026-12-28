/*
 * Hand-built SVG illustrations used across the card.
 * Each component takes className / style so the page CSS can size and place it.
 * useId() keeps gradient ids unique when the same art appears more than once.
 */
import { useId } from 'react';

const uid = (id, name) => `${id.replace(/:/g, '')}-${name}`;

/* Mangal ghot (kalash) with mango leaves and a green coconut */
export function Kalash({ className = '', style }) {
  const id = useId();
  const g = (n) => uid(id, n);
  const leaves = [-62, -32, 0, 32, 62];
  return (
    <svg className={className} style={style} viewBox="0 0 120 182" aria-hidden="true">
      <defs>
        <linearGradient id={g('pot')} x1="0" x2="1">
          <stop offset="0" stopColor="#8e1b12" />
          <stop offset=".45" stopColor="#d9442c" />
          <stop offset="1" stopColor="#7a160e" />
        </linearGradient>
        <linearGradient id={g('leaf')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4c9a3c" />
          <stop offset="1" stopColor="#1d5a2c" />
        </linearGradient>
        <radialGradient id={g('dab')} cx=".38" cy=".32" r=".75">
          <stop offset="0" stopColor="#8fcf5a" />
          <stop offset=".6" stopColor="#3f8f3b" />
          <stop offset="1" stopColor="#1f5f2c" />
        </radialGradient>
        <linearGradient id={g('rim')} x1="0" x2="1">
          <stop offset="0" stopColor="#a5761f" />
          <stop offset=".5" stopColor="#f3d58f" />
          <stop offset="1" stopColor="#a5761f" />
        </linearGradient>
      </defs>
      {leaves.map((a) => (
        <g key={a} transform={`translate(60 66) rotate(${a})`}>
          <path d="M0 0 C-10 -14 -9 -36 0 -50 C9 -36 10 -14 0 0Z" fill={`url(#${g('leaf')})`} />
          <path d="M0 -2 L0 -46" stroke="#a9d98a" strokeWidth="1" opacity=".7" />
        </g>
      ))}
      <ellipse cx="60" cy="44" rx="17" ry="20" fill={`url(#${g('dab')})`} />
      <path d="M52 30 q4 -6 10 -6" stroke="#d7f3b5" strokeWidth="2" fill="none" strokeLinecap="round" opacity=".8" />
      <path d="M41 70 C40 76 38 79 36 82 L84 82 C82 79 80 76 79 70Z" fill={`url(#${g('pot')})`} />
      <ellipse cx="60" cy="69" rx="23" ry="6" fill={`url(#${g('rim')})`} />
      <path d="M36 80 C6 94 4 150 32 167 L88 167 C116 150 114 94 84 80Z" fill={`url(#${g('pot')})`} />
      <ellipse cx="60" cy="168" rx="30" ry="6" fill="#5c0f0a" />
      {/* painted bands */}
      <path d="M20 104 C40 112 80 112 100 104" stroke="#fff3d6" strokeWidth="3" fill="none" />
      <path d="M17 138 C40 147 80 147 103 138" stroke="#fff3d6" strokeWidth="3" fill="none" />
      <path d="M19 110 C40 118 80 118 101 110" stroke="#f7c844" strokeWidth="2" fill="none" strokeDasharray="2 4" />
      {/* lotus motif */}
      <g transform="translate(60 125)" fill="#fff3d6">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <ellipse key={a} cx="0" cy="-8" rx="3" ry="7" transform={`rotate(${a})`} />
        ))}
        <circle r="4.5" fill="#f7c844" />
      </g>
      {/* marigold garland on the neck */}
      {[-18, -10, -2, 6, 14].map((x, i) => (
        <circle key={x} cx={60 + x + 2} cy={84 + Math.abs(x) * 0.08} r="4.4" fill={i % 2 ? '#ffc94a' : '#ee7f00'} />
      ))}
      <ellipse cx="44" cy="120" rx="5" ry="22" fill="#fff" opacity=".14" />
    </svg>
  );
}

/* Decorated shankha (conch) */
export function Shankha({ className = '', style }) {
  const id = useId();
  const g = (n) => uid(id, n);
  return (
    <svg className={className} style={style} viewBox="0 0 170 110" aria-hidden="true">
      <defs>
        <linearGradient id={g('shell')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffdf7" />
          <stop offset=".6" stopColor="#f1e3c7" />
          <stop offset="1" stopColor="#cfb48a" />
        </linearGradient>
        <linearGradient id={g('lip')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f7b9a8" />
          <stop offset="1" stopColor="#d9786a" />
        </linearGradient>
      </defs>
      <ellipse cx="88" cy="98" rx="66" ry="7" fill="#000" opacity=".18" />
      <path
        d="M14 58 C16 30 56 12 98 16 C126 19 148 30 160 46 C150 48 142 54 137 62 C118 84 74 96 44 90 C26 86 13 74 14 58Z"
        fill={`url(#${g('shell')})`}
        stroke="#b99a66"
        strokeWidth="1.2"
      />
      <path d="M26 64 C44 80 82 84 112 70 C94 90 56 96 34 82 C28 78 26 72 26 64Z" fill={`url(#${g('lip')})`} />
      {/* spire whorls */}
      <path d="M160 46 C150 36 136 30 124 30" stroke="#b99a66" strokeWidth="1.4" fill="none" />
      <path d="M152 50 C142 42 130 38 118 39" stroke="#b99a66" strokeWidth="1.2" fill="none" />
      <path d="M144 55 C136 49 126 47 116 48" stroke="#b99a66" strokeWidth="1" fill="none" />
      {/* gold engraved band */}
      <path d="M54 18 C64 40 66 64 58 90" stroke="#d4a04a" strokeWidth="5" fill="none" />
      <path d="M54 18 C64 40 66 64 58 90" stroke="#f3d58f" strokeWidth="1.4" fill="none" strokeDasharray="1.5 3" />
      <path d="M96 16 C104 36 106 56 100 78" stroke="#d4a04a" strokeWidth="3" fill="none" />
      {[30, 44, 58, 72].map((y) => (
        <circle key={y} cx={80 + (y - 30) * 0.08} cy={y - 4} r="1.8" fill="#c1121f" />
      ))}
      <path d="M30 40 C48 26 80 22 104 26" stroke="#fff" strokeWidth="3" fill="none" opacity=".65" strokeLinecap="round" />
    </svg>
  );
}

/* Gachh kouto: the tall painted wooden sindoor box carried at a Bengali wedding */
export function GachhKouto({ className = '', style }) {
  const id = useId();
  const g = (n) => uid(id, n);
  const scallops = Array.from({ length: 8 }, (_, i) => 9 + i * 5.75);
  const zigzag = Array(7).fill('l2.6 -3.2 2.6 3.2').join(' ');
  return (
    <svg className={className} style={style} viewBox="0 0 64 170" aria-hidden="true">
      <defs>
        <linearGradient id={g('wood')} x1="0" x2="1">
          <stop offset="0" stopColor="#7e150e" />
          <stop offset=".42" stopColor="#d23a26" />
          <stop offset="1" stopColor="#6e120b" />
        </linearGradient>
        <linearGradient id={g('rim')} x1="0" x2="1">
          <stop offset="0" stopColor="#a5761f" />
          <stop offset=".5" stopColor="#f3d58f" />
          <stop offset="1" stopColor="#a5761f" />
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="164" rx="24" ry="4" fill="#000" opacity=".16" />
      {/* foot and belly */}
      <path d="M19 163 L45 163 L41 153 L23 153Z" fill="#6e0f0a" />
      <rect x="20" y="151" width="24" height="3.2" rx="1.6" fill={`url(#${g('rim')})`} />
      <path d="M23 152 C5 146 3 116 17 104 L47 104 C61 116 59 146 41 152Z" fill={`url(#${g('wood')})`} />
      <path
        d={`M${scallops[0]} 113 ${scallops.slice(1).map((x) => `Q${x - 2.9} 119 ${x} 113`).join(' ')}`}
        stroke="#fff3d6"
        strokeWidth="1.6"
        fill="none"
      />
      {scallops.slice(1).map((x) => (
        <circle key={x} cx={x - 2.9} cy="119.5" r="1" fill="#f7c844" />
      ))}
      {[-15, -7.5, 7.5, 15].map((dx, i) => (
        <ellipse key={dx} cx={32 + dx} cy="131" rx="2.2" ry="5.2" fill={i % 3 ? '#f7c844' : '#3f8f3b'} transform={`rotate(${dx > 0 ? 18 : -18} ${32 + dx} 131)`} />
      ))}
      <g transform="translate(32 131)" fill="#fff3d6">
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <ellipse key={a} cx="0" cy="-3.6" rx="1.7" ry="3.4" transform={`rotate(${a})`} />
        ))}
        <circle r="2" fill="#f7c844" />
      </g>
      <path d="M10 143 C22 149 42 149 54 143" stroke="#fff3d6" strokeWidth="1.4" fill="none" />
      {/* neck and the middle tier */}
      <path d="M22 104 L42 104 L39 96 L25 96Z" fill="#8e1b12" />
      {[26, 30, 34, 38].map((x) => (
        <circle key={x} cx={x} cy="100" r="1" fill="#f7c844" />
      ))}
      <ellipse cx="32" cy="95.5" rx="13" ry="3" fill={`url(#${g('rim')})`} />
      <path d="M21 95 C15 90 15 79 21 75 L43 75 C49 79 49 90 43 95Z" fill={`url(#${g('wood')})`} />
      <path d={`M14.6 86.6 ${zigzag}`} stroke="#fff3d6" strokeWidth="1.3" fill="none" strokeLinejoin="round" />
      <ellipse cx="32" cy="74.5" rx="12.5" ry="2.6" fill="#2f7a32" />
      <ellipse cx="32" cy="74.5" rx="12.5" ry="2.6" fill="none" stroke="#f7c844" strokeWidth=".8" strokeDasharray="1.4 2" />
      {/* stepped lid and spire */}
      <path d="M18 74 C21 66 43 66 46 74Z" fill={`url(#${g('wood')})`} />
      {[23, 28, 32, 36, 41].map((x) => (
        <circle key={x} cx={x} cy={71 - (x === 32 ? 1.4 : x === 28 || x === 36 ? 0.9 : 0)} r=".9" fill="#fff3d6" />
      ))}
      <ellipse cx="32" cy="66.5" rx="9" ry="2" fill={`url(#${g('rim')})`} />
      <path d="M23 66 C25 58 39 58 41 66Z" fill={`url(#${g('wood')})`} />
      <ellipse cx="32" cy="58.5" rx="6.5" ry="1.6" fill="#2f7a32" />
      <path d="M26 58 C27 51 37 51 38 58Z" fill={`url(#${g('wood')})`} />
      <path d="M28.5 52 C29.5 43 30.6 34 32 22 C33.4 34 34.5 43 35.5 52Z" fill={`url(#${g('wood')})`} />
      <circle cx="32" cy="45" r="2.8" fill={`url(#${g('rim')})`} />
      <circle cx="32" cy="35" r="2.1" fill="#c1121f" stroke="#f3d58f" strokeWidth=".7" />
      <circle cx="32" cy="21" r="2" fill={`url(#${g('rim')})`} />
      <path d="M31 20 L32 11 L33 20Z" fill="#a5761f" />
      <ellipse cx="21" cy="128" rx="2.6" ry="13" fill="#fff" opacity=".14" />
    </svg>
  );
}

const KULO = 'M16 126 C13 96 9 66 11 50 C15 22 36 6 60 6 C84 6 105 22 109 50 C111 66 107 96 104 126Z';
const KULO_TRAY = 'M27 117 C25 93 22 68 23 54 C26 32 41 19 60 19 C79 19 94 32 97 54 C98 68 95 93 93 117Z';

/* Boron kulo: the winnowing tray used to welcome the bride, with a pleated red frill and a painted শ্রী */
export function BoronKulo({ className = '', style }) {
  const id = useId();
  const g = (n) => uid(id, n);
  return (
    <svg className={className} style={style} viewBox="0 0 120 140" aria-hidden="true">
      <defs>
        <radialGradient id={g('cane')} cx=".5" cy=".45" r=".6">
          <stop offset="0" stopColor="#ffe27a" />
          <stop offset=".6" stopColor="#f4b52c" />
          <stop offset="1" stopColor="#d8871a" />
        </radialGradient>
        <pattern id={g('weave')} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 2.5H5M2.5 0V5" stroke="#a8641a" strokeWidth=".7" />
        </pattern>
        <linearGradient id={g('band')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d0182a" />
          <stop offset="1" stopColor="#8a0d14" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="133" rx="46" ry="5" fill="#000" opacity=".16" />
      {/* pleated frill: solid edge, darker pleats, then a beaded scallop just outside */}
      <path d={KULO} fill="#b3141c" stroke="#c81d25" strokeWidth="11" strokeLinejoin="round" />
      <path d={KULO} fill="none" stroke="#7d0a12" strokeWidth="11" strokeDasharray="1.2 4.2" opacity=".55" />
      <path d={KULO} transform="translate(60 66) scale(1.075) translate(-60 -66)" fill="none" stroke="#c81d25" strokeWidth="4.6" strokeDasharray=".1 5.2" strokeLinecap="round" />
      <path d={KULO_TRAY} fill={`url(#${g('cane')})`} />
      <path d={KULO_TRAY} fill={`url(#${g('weave')})`} opacity=".38" />
      <path d={KULO_TRAY} fill="none" stroke="#e8dcc4" strokeWidth=".8" />
      <path d={KULO_TRAY} fill="none" stroke="#fff6e0" strokeWidth="2.6" strokeDasharray=".1 3.4" strokeLinecap="round" />
      <text x="60" y="82" textAnchor="middle" fontFamily="'Tiro Bangla', serif" fontSize="36" fill="#7a0d1a">
        শ্রী
      </text>
      {[46, 53, 60, 67, 74].map((x) => (
        <circle key={x} cx={x} cy="97" r="2" fill="#7a0d1a" />
      ))}
      <path d="M17 115 L103 115 L105 129 L15 129Z" fill={`url(#${g('band')})`} />
      <path d="M17 115 H103" stroke="#f3d58f" strokeWidth="1.2" />
    </svg>
  );
}

/* Red corner curl for the hero frame, drawn for the top-left corner (CSS mirrors it for the others) */
export function FrameCorner({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true" fill="none" stroke="#c1121f" strokeLinecap="round">
      <path d="M4 36 V4 H36" strokeWidth="1.2" />
      <path d="M10 25 C10 16 16 10 25 10" strokeWidth="1.1" />
      <path d="M25 10 c4.5 0 6.5 3.6 4.6 6.2 c-1.6 2.1 -4.6 1 -4.2 -1.3" strokeWidth="1.1" />
      <path d="M10 25 c0 4.5 3.6 6.5 6.2 4.6 c2.1 -1.6 1 -4.6 -1.3 -4.2" strokeWidth="1.1" />
      <g fill="#c1121f" stroke="none">
        <circle cx="4" cy="4" r="2.2" />
        <circle cx="4" cy="40" r="1.1" />
        <circle cx="40" cy="4" r="1.1" />
      </g>
    </svg>
  );
}

/* Clay pradip (diya) with a flickering flame */
export function Diya({ className = '', style }) {
  const id = useId();
  const g = (n) => uid(id, n);
  return (
    <svg className={className} style={style} viewBox="0 0 120 110" aria-hidden="true">
      <defs>
        <radialGradient id={g('glow')}>
          <stop offset="0" stopColor="#ffd447" stopOpacity=".75" />
          <stop offset="1" stopColor="#ffd447" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={g('clay')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9692c" />
          <stop offset="1" stopColor="#7d2a10" />
        </linearGradient>
        <linearGradient id={g('flame')} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ee7f00" />
          <stop offset=".55" stopColor="#ffc94a" />
          <stop offset="1" stopColor="#fff6cf" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="40" r="36" fill={`url(#${g('glow')})`} className="diya-glow" />
      <g className="diya-flame">
        <path d="M60 14 C70 30 72 44 60 54 C48 44 50 30 60 14Z" fill={`url(#${g('flame')})`} />
        <path d="M60 32 C64 40 64 46 60 51 C56 46 56 40 60 32Z" fill="#fff9e6" />
      </g>
      <path d="M8 60 C14 62 30 64 60 64 C86 64 100 62 114 54 C108 64 104 70 98 74 C86 90 34 92 20 76 C14 70 10 66 8 60Z" fill={`url(#${g('clay')})`} />
      <path d="M18 68 C40 76 84 76 102 66" stroke="#f7c844" strokeWidth="2" fill="none" strokeDasharray="2 4" />
      <ellipse cx="58" cy="62" rx="40" ry="5" fill="#5a1d08" opacity=".55" />
      <ellipse cx="60" cy="100" rx="38" ry="5" fill="#000" opacity=".15" />
    </svg>
  );
}

/* Paan (betel) leaf with a gold dotted border */
export function PaanLeaf({ className = '', style }) {
  const id = useId();
  const g = (n) => uid(id, n);
  const leaf = 'M50 16 C40 2 6 0 4 40 C2 72 32 96 50 120 C68 96 98 72 96 40 C94 0 60 2 50 16Z';
  return (
    <svg className={className} style={style} viewBox="0 -10 100 132" aria-hidden="true">
      <defs>
        <radialGradient id={g('g')} cx=".4" cy=".35" r=".8">
          <stop offset="0" stopColor="#4c9a3c" />
          <stop offset=".6" stopColor="#1f5f2c" />
          <stop offset="1" stopColor="#0f3818" />
        </radialGradient>
      </defs>
      <path d="M50 16 C50 8 53 0 60 -8" stroke="#2f6d28" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d={leaf} fill={`url(#${g('g')})`} />
      <path d="M50 18 Q53 66 50 116" stroke="#bfe896" strokeWidth="1.6" fill="none" opacity=".55" />
      {[30, 48, 66, 84].map((y, i) => (
        <g key={y} stroke="#bfe896" strokeWidth="1" fill="none" opacity=".45">
          <path d={`M51 ${y} Q${70 - i * 2} ${y - 6} ${88 - i * 9} ${y + 4}`} />
          <path d={`M51 ${y} Q${32 + i * 2} ${y - 6} ${12 + i * 9} ${y + 4}`} />
        </g>
      ))}
      <path d={leaf} fill="none" stroke="#e9c66c" strokeWidth="1.4" strokeDasharray="2 3.5" transform="translate(6 7) scale(.88)" />
    </svg>
  );
}


/* Gaatchhora: the knotted cloth that ties bride and groom */
export function Knot({ className = '' }) {
  const d = 'M60 0 C60 34 28 42 32 70 C36 98 84 98 88 70 C92 42 60 44 54 70 C48 96 60 124 60 170';
  return (
    <svg className={className} viewBox="0 0 120 170" aria-hidden="true">
      <path d={d} pathLength="1" stroke="#c1121f" strokeWidth="9" fill="none" strokeLinecap="round" strokeDasharray="1" />
      <path d={d} pathLength="1" stroke="#f3d58f" strokeWidth="2" fill="none" strokeLinecap="round" strokeDasharray="1" />
    </svg>
  );
}

/* Small gold flourish placed under section titles */
export function Flourish({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 200 24" aria-hidden="true">
      <path d="M4 12 C30 2 56 22 84 12" stroke="currentColor" strokeWidth="1.4" fill="none" />
      <path d="M196 12 C170 2 144 22 116 12" stroke="currentColor" strokeWidth="1.4" fill="none" />
      <path d="M100 3 L108 12 L100 21 L92 12Z" fill="currentColor" />
      <circle cx="86" cy="12" r="2" fill="currentColor" />
      <circle cx="114" cy="12" r="2" fill="currentColor" />
    </svg>
  );
}

/* Yajna fire in a brass kunda: icon for the wedding */
export function AgniIcon({ className = '' }) {
  const id = useId();
  const g = (n) => uid(id, n);
  return (
    <svg className={className} viewBox="0 0 160 140" aria-hidden="true">
      <defs>
        <linearGradient id={g('brass')} x1="0" x2="1">
          <stop offset="0" stopColor="#8a5a14" />
          <stop offset=".5" stopColor="#f3d58f" />
          <stop offset="1" stopColor="#8a5a14" />
        </linearGradient>
        <radialGradient id={g('glow')} cy=".7">
          <stop offset="0" stopColor="#ffd447" stopOpacity=".7" />
          <stop offset="1" stopColor="#ffd447" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="80" cy="70" rx="70" ry="56" fill={`url(#${g('glow')})`} />
      <g className="flame f1">
        <path d="M80 10 C102 42 108 66 80 92 C52 66 58 42 80 10Z" fill="#e0242f" />
      </g>
      <g className="flame f2">
        <path d="M80 30 C96 52 98 70 80 90 C62 70 64 52 80 30Z" fill="#ee7f00" />
      </g>
      <g className="flame f3">
        <path d="M80 50 C90 64 90 76 80 90 C70 76 70 64 80 50Z" fill="#ffd447" />
      </g>
      <path d="M58 88 L102 88" stroke="#5c2a0a" strokeWidth="6" strokeLinecap="round" />
      <path d="M62 82 L98 94" stroke="#7a3a12" strokeWidth="5" strokeLinecap="round" />
      <path d="M30 92 L130 92 L122 108 L38 108Z" fill={`url(#${g('brass')})`} />
      <path d="M40 108 L120 108 L112 124 L48 124Z" fill={`url(#${g('brass')})`} />
      <path d="M30 92 L130 92" stroke="#fff3d6" strokeWidth="1.5" opacity=".7" />
      {[48, 64, 80, 96, 112].map((x) => (
        <circle key={x} cx={x} cy="100" r="2" fill="#c1121f" />
      ))}
    </svg>
  );
}

/* Bengali feast on a banana leaf: icon for the bou-bhat */
export function ThaliIcon({ className = '' }) {
  const id = useId();
  const g = (n) => uid(id, n);
  const bowls = [
    [38, 62, '#f7c844'],
    [56, 40, '#ee7f00'],
    [104, 40, '#c1121f'],
    [122, 62, '#fffaf0'],
  ];
  return (
    <svg className={className} viewBox="0 0 160 140" aria-hidden="true">
      <defs>
        <linearGradient id={g('leaf')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5fae43" />
          <stop offset="1" stopColor="#1d5a2c" />
        </linearGradient>
        <radialGradient id={g('plate')} cx=".45" cy=".4" r=".7">
          <stop offset="0" stopColor="#fbe7b0" />
          <stop offset=".7" stopColor="#d4a04a" />
          <stop offset="1" stopColor="#8a5a14" />
        </radialGradient>
      </defs>
      <path d="M6 96 C20 50 120 34 156 64 C144 112 40 130 6 96Z" fill={`url(#${g('leaf')})`} />
      <path d="M10 94 C60 80 110 70 152 66" stroke="#b9e59a" strokeWidth="1.5" fill="none" opacity=".7" />
      <ellipse cx="80" cy="76" rx="56" ry="34" fill={`url(#${g('plate')})`} />
      <ellipse cx="80" cy="76" rx="48" ry="28" fill="none" stroke="#fff3d6" strokeWidth="1" opacity=".6" />
      <ellipse cx="80" cy="80" rx="20" ry="13" fill="#fffdf7" />
      <path d="M66 76 q14 -12 28 0" stroke="#efe6d2" strokeWidth="2" fill="none" />
      {bowls.map(([x, y, c]) => (
        <g key={x}>
          <ellipse cx={x} cy={y} rx="11" ry="7" fill="#b07c25" />
          <ellipse cx={x} cy={y - 1.5} rx="9" ry="5" fill={c} />
        </g>
      ))}
      {/* fish */}
      <path d="M96 92 C104 84 118 84 124 92 C118 100 104 100 96 92Z M124 92 L132 86 L132 98Z" fill="#c9741f" />
      <circle cx="102" cy="91" r="1.4" fill="#3a0a10" />
      {/* lemon wedge */}
      <path d="M44 92 A10 10 0 0 0 62 92Z" fill="#cbe66a" stroke="#6f9a1f" strokeWidth="1" />
    </svg>
  );
}

export function TrainIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="5" y="3" width="14" height="14" rx="3" />
      <path d="M5 11h14M9 3v8M15 3v8" />
      <circle cx="9" cy="14" r=".6" fill="currentColor" />
      <circle cx="15" cy="14" r=".6" fill="currentColor" />
      <path d="M8 17l-2 4M16 17l2 4" />
    </svg>
  );
}

export function BusIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="3" width="16" height="15" rx="2.5" />
      <path d="M4 10h16M4 14h16" />
      <circle cx="8" cy="16" r=".6" fill="currentColor" />
      <circle cx="16" cy="16" r=".6" fill="currentColor" />
      <path d="M7 18v2M17 18v2" />
    </svg>
  );
}

export function WalkIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="13" cy="4" r="1.8" />
      <path d="M9 21l2.5-6 2.5 2.5V21M8 12l2-4 4 1 2 3M11.5 15l1-5" />
    </svg>
  );
}

export function MapPinIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

export function CopyIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V6a2 2 0 0 1 2-2h8" />
    </svg>
  );
}

export function PhoneIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
    </svg>
  );
}


/* ---------------------------------------------------------------------------
   Bengali motifs: kalka (paisley), prajapati (butterfly), alpona border,
   sola topor (groom's crown) and mukut (bride's crown)
   ------------------------------------------------------------------------- */

const KALKA = 'M28 86 C10 84 2 66 6 50 C10 32 28 26 36 14 C40 8 40 4 38 1 C46 4 54 16 54 32 C56 56 48 82 28 86Z';

/* Kalka (paisley) as used in kantha and Baluchari borders */
export function Kalka({ className = '', fill = '#c1121f', line = '#f3d58f', style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 60 90" aria-hidden="true">
      <path d={KALKA} fill={fill} />
      <path d={KALKA} fill="none" stroke={line} strokeWidth="2.2" strokeDasharray="3 3.5" transform="translate(8.4 13) scale(.7)" />
      <g transform="translate(29 62)" fill={line}>
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <ellipse key={a} cx="0" cy="-6" rx="2.6" ry="5" transform={`rotate(${a})`} />
        ))}
        <circle r="2.6" fill={fill} />
      </g>
      <circle cx="40" cy="30" r="2.2" fill={line} />
      <circle cx="33" cy="40" r="1.6" fill={line} />
    </svg>
  );
}

/* Two kalkas facing a small lotus: the divider under every section title */
export function KalkaFlourish({ className = '' }) {
  const k = 'translate(58 20) rotate(-90) scale(.36) translate(-29 -44)';
  const half = (
    <g>
      <g transform={k}>
        <path d={KALKA} fill="currentColor" />
        <path d={KALKA} fill="none" stroke="var(--flourish-line, #fffaf0)" strokeWidth="3.4" strokeDasharray="4 5" transform="translate(8.4 13) scale(.7)" opacity=".85" />
      </g>
      <path d="M6 20 H38" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="3" cy="20" r="2" fill="currentColor" />
      <path d="M78 20 H96" stroke="currentColor" strokeWidth="1.3" />
    </g>
  );
  return (
    <svg className={className} viewBox="0 0 220 40" aria-hidden="true">
      {half}
      <g transform="translate(220 0) scale(-1 1)">{half}</g>
      {/* lotus */}
      <g transform="translate(110 22)" fill="currentColor">
        <path d="M0 -12 C5 -6 5 2 0 6 C-5 2 -5 -6 0 -12Z" />
        <path d="M0 6 C-3 -2 -9 -6 -14 -4 C-12 2 -6 6 0 6Z" />
        <path d="M0 6 C3 -2 9 -6 14 -4 C12 2 6 6 0 6Z" />
      </g>
    </svg>
  );
}

/* Prajapati (butterfly): the traditional emblem at the top of a Bengali wedding card */
export function Prajapati({ className = '' }) {
  const id = useId();
  const g = (n) => uid(id, n);
  const wing = (
    <g className="pj-wing">
      {/* upper wing */}
      <path
        d="M-3 -5 C-8 -30 -36 -46 -52 -36 C-62 -29 -60 -14 -50 -7 C-38 -1 -18 -1 -3 -2Z"
        fill={`url(#${g('up')})`}
        stroke="#d4a04a"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M-8 -8 C-12 -26 -34 -38 -46 -31 C-53 -26 -52 -16 -45 -11 C-35 -6 -20 -5 -8 -5Z"
        fill="none"
        stroke="#f3d58f"
        strokeWidth="1"
        strokeDasharray="1.6 2.4"
        opacity=".9"
      />
      <path d={KALKA} transform="translate(-30 -31) rotate(-25) scale(.2)" fill="#f3d58f" />
      <circle cx="-44" cy="-25" r="3.6" fill="#f7c844" />
      <circle cx="-44" cy="-25" r="1.5" fill="#8a0b16" />
      {[[-51, -35.5], [-57, -29], [-58.5, -20.5], [-55, -12]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="1.3" fill="#fffaf0" />
      ))}
      {/* lower wing */}
      <path
        d="M-3 1 C-14 3 -32 8 -38 20 C-42 30 -33 38 -24 33 C-15 28 -8 16 -3 5Z"
        fill={`url(#${g('low')})`}
        stroke="#d4a04a"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M-9 7 C-17 11 -26 17 -28 25" stroke="#a10d1b" strokeWidth="1.2" fill="none" opacity=".55" />
      <circle cx="-27" cy="28" r="2" fill="#fffaf0" />
      <circle cx="-19" cy="19" r="1.3" fill="#fffaf0" />
    </g>
  );
  return (
    <svg className={className} viewBox="-62 -46 124 88" aria-hidden="true">
      <defs>
        <radialGradient id={g('up')} cx="85%" cy="80%" r="95%">
          <stop offset="0" stopColor="#f0444f" />
          <stop offset=".55" stopColor="#c1121f" />
          <stop offset="1" stopColor="#860a15" />
        </radialGradient>
        <linearGradient id={g('low')} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffc94a" />
          <stop offset="1" stopColor="#ee7f00" />
        </linearGradient>
        <linearGradient id={g('body')} x1="0" x2="1">
          <stop offset="0" stopColor="#3a0a10" />
          <stop offset=".5" stopColor="#7a2a18" />
          <stop offset="1" stopColor="#3a0a10" />
        </linearGradient>
      </defs>
      {wing}
      <g transform="scale(-1 1)">{wing}</g>
      <path
        d="M0 -12 C3.4 -12 3.6 -4 3.2 6 C2.8 16 1.6 22 0 24 C-1.6 22 -2.8 16 -3.2 6 C-3.6 -4 -3.4 -12 0 -12Z"
        fill={`url(#${g('body')})`}
      />
      <path d="M-3.1 -2 H3.1 M-3 4 H3 M-2.8 10 H2.8 M-2.2 16 H2.2" stroke="#d4a04a" strokeWidth=".8" opacity=".85" />
      <circle cx="0" cy="-15" r="4" fill="#3a0a10" />
      <circle cx="-1.6" cy="-15.6" r=".9" fill="#f3d58f" />
      <circle cx="1.6" cy="-15.6" r=".9" fill="#f3d58f" />
      <path
        d="M-1.5 -18 C-4 -28 -10 -36 -16 -37 C-20 -37.6 -21 -33.6 -18 -33 M1.5 -18 C4 -28 10 -36 16 -37 C20 -37.6 21 -33.6 18 -33"
        stroke="#3a0a10"
        strokeWidth="1.3"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* Alpona border: white rice-paste creeper with buds and dots, tiled across any width */
export function AlponaBand({ className = '', color = '#fffaf0' }) {
  const id = useId();
  const pid = uid(id, 'alpona');
  return (
    <svg className={className} width="100%" height="36" aria-hidden="true">
      <defs>
        <pattern id={pid} width="60" height="36" patternUnits="userSpaceOnUse">
          <g stroke={color} fill="none" strokeWidth="1.4" strokeLinecap="round">
            <path d="M0 3 H60 M0 33 H60" />
            <path d="M0 18 C15 6 15 6 30 18 C45 30 45 30 60 18" />
            <path d="M15 9.5 C13 7.5 13.6 5.5 15 4.5 C16.4 5.5 17 7.5 15 9.5Z" />
            <path d="M45 26.5 C43 28.5 43.6 30.5 45 31.5 C46.4 30.5 47 28.5 45 26.5Z" />
            <circle cx="30" cy="18" r="3.2" />
          </g>
          <g fill={color}>
            {[5, 25, 35, 55].map((x) => (
              <circle key={`t${x}`} cx={x} cy="8" r="1.2" />
            ))}
            {[5, 25, 35, 55].map((x) => (
              <circle key={`b${x}`} cx={x} cy="28" r="1.2" />
            ))}
            <circle cx="30" cy="18" r="1.1" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="36" fill={`url(#${pid})`} />
    </svg>
  );
}

/* Sola topor: the groom's tall white pith crown */
export function Topor({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 64 72" aria-hidden="true">
      <path d="M22 16 Q13 2 24 4 Q26 -2 32 2 Q38 -2 40 4 Q51 2 42 16Z" fill="#fffdf7" stroke="#d4a04a" strokeWidth="1.4" />
      <path d="M13 56 Q32 62 51 56 L42 16 Q32 12 22 16Z" fill="#fffdf7" stroke="#d4a04a" strokeWidth="1.4" />
      {[24, 32, 40].map((x) => (
        <path key={x} d={`M${x} 15 L${x + (x - 32) * 0.55} 57`} stroke="#e3cfa2" strokeWidth="1.2" />
      ))}
      <path d="M16 44 Q32 49 48 44" stroke="#c1121f" strokeWidth="1.6" fill="none" strokeDasharray="1.5 3" />
      <path d="M19 30 Q32 34 45 30" stroke="#d4a04a" strokeWidth="1.4" fill="none" />
      <path d="M11 56 Q32 64 53 56 L52 64 Q32 71 12 64Z" fill="#fffdf7" stroke="#d4a04a" strokeWidth="1.4" />
      <path d="M14 61 Q32 67 50 61" stroke="#c1121f" strokeWidth="1.5" fill="none" strokeDasharray="1.5 3" />
      <circle cx="32" cy="8" r="2.4" fill="#c1121f" />
      <circle cx="32" cy="38" r="2.6" fill="#c1121f" />
    </svg>
  );
}

/* Sola mukut: the bride's white pith crown */
export function Mukut({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 76 54" aria-hidden="true">
      <path
        d="M8 42 Q9 22 20 19 Q23 9 30 10 Q34 0 38 0 Q42 0 46 10 Q53 9 56 19 Q67 22 68 42 Q38 47 8 42Z"
        fill="#fffdf7"
        stroke="#d4a04a"
        strokeWidth="1.4"
      />
      <path d="M16 40 Q17 27 25 25 Q28 17 33 17 Q36 10 38 10 Q40 10 43 17 Q48 17 51 25 Q59 27 60 40" fill="none" stroke="#e3cfa2" strokeWidth="1.2" />
      {[[22, 32], [30, 24], [38, 18], [46, 24], [54, 32]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="2.2" fill="none" stroke="#d4a04a" strokeWidth="1.1" />
      ))}
      <path d="M6 42 Q38 48 70 42 L69 50 Q38 56 7 50Z" fill="#fffdf7" stroke="#d4a04a" strokeWidth="1.4" />
      <path d="M10 47 Q38 52 66 47" stroke="#c1121f" strokeWidth="1.5" fill="none" strokeDasharray="1.5 3" />
      <circle cx="38" cy="5" r="2.4" fill="#c1121f" />
      <circle cx="38" cy="34" r="3" fill="#c1121f" />
    </svg>
  );
}

const BANANA_LEAF = 'M0 0 C26 -44 118 -66 182 -16 C150 2 70 18 0 0Z';
const BANANA_RIB = 'M0 0 C52 -30 130 -42 182 -16';

/* ---------------------------------------------------------------------------
   শাঁখা-পলা and সিঁদুর কৌটো (closing photo), alta footprint (venue)
   ------------------------------------------------------------------------- */


/* শাঁখা-পলা: white conch-shell bangle and red coral bangle */
export function ShankhaPolaIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 120 100" aria-hidden="true">
      <ellipse cx="60" cy="90" rx="44" ry="5" fill="#000" opacity=".15" />
      {/* pola (red) */}
      <circle cx="74" cy="50" r="27" fill="none" stroke="#a10d1b" strokeWidth="12" />
      <circle cx="74" cy="50" r="27" fill="none" stroke="#d61a2c" strokeWidth="8" />
      <circle cx="74" cy="50" r="27" fill="none" stroke="#f3d58f" strokeWidth="1.2" strokeDasharray="1 5" />
      {/* shankha (white, carved) */}
      <circle cx="46" cy="50" r="27" fill="none" stroke="#d9c8a6" strokeWidth="13" />
      <circle cx="46" cy="50" r="27" fill="none" stroke="#fffaf0" strokeWidth="10" />
      <circle cx="46" cy="50" r="27" fill="none" stroke="#c9b28a" strokeWidth="1.4" strokeDasharray="3 3" />
      {/* the pola passes over the shankha at the top: interlocked */}
      <path d="M58 26 A27 27 0 0 1 70 23" fill="none" stroke="#d61a2c" strokeWidth="8" />
      <circle cx="46" cy="23" r="2.4" fill="#d4a04a" />
      <circle cx="74" cy="77" r="2.4" fill="#d4a04a" />
    </svg>
  );
}




/* সিঁদুরদান: carved wooden sindoor kouto, open, with its lid beside it */
export function SindoorIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 120 100" aria-hidden="true">
      <ellipse cx="56" cy="88" rx="44" ry="5" fill="#000" opacity=".15" />
      <path d="M26 56 L26 74 C26 86 82 86 82 74 L82 56Z" fill="#8a4a1a" />
      <path d="M26 64 C26 72 82 72 82 64" stroke="#d4a04a" strokeWidth="2" fill="none" />
      <path d="M28 76 C34 82 74 82 80 76" stroke="#d4a04a" strokeWidth="1.4" fill="none" strokeDasharray="2 3" />
      <ellipse cx="54" cy="56" rx="28" ry="8" fill="#5a2a10" />
      <ellipse cx="54" cy="56" rx="24" ry="6" fill="#d61a2c" />
      <path d="M36 56 C44 46 64 46 72 56Z" fill="#e8343f" />
      {/* the lid, tipped to the side */}
      <g transform="translate(96 66) rotate(28)">
        <path d="M-14 0 C-14 -14 14 -14 14 0Z" fill="#8a4a1a" />
        <ellipse cx="0" cy="0" rx="14" ry="3.6" fill="#5a2a10" />
        <path d="M-11 -6 C-4 -9 4 -9 11 -6" stroke="#d4a04a" strokeWidth="1.4" fill="none" />
        <circle cx="0" cy="-12" r="3" fill="#d4a04a" />
      </g>
      {[[18, 44], [90, 40], [100, 48]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="2" fill="#d61a2c" />
      ))}
    </svg>
  );
}

/* আলতার পায়ের ছাপ: a red alta footprint (right foot, pointing up) */
export function AltaFoot({ className = '' }) {
  return (
    <svg className={className} viewBox="-12 -24 24 46" aria-hidden="true">
      <path d="M-1 20 C-8 19 -9 10 -8 2 C-7 -6 -9 -12 -6 -16 C-2 -20 6 -18 7 -10 C8 -2 4 6 5 12 C6 18 3 21 -1 20Z" fill="#c1121f" />
      {[[-6, -20, 2.4], [-1.5, -22, 2.1], [2.5, -21, 1.9], [5.6, -18.4, 1.6], [7.8, -15, 1.4]].map(([x, y, r]) => (
        <circle key={x} cx={x} cy={y} r={r} fill="#c1121f" />
      ))}
      <path d="M-4 4 C-3 -2 -4 -8 -2 -12" stroke="#e8455a" strokeWidth="1.4" fill="none" opacity=".6" />
    </svg>
  );
}

/* ---------------------------------------------------------------------------
   Kalka saree border, marigold swag garland, quick-nav icons
   ------------------------------------------------------------------------- */

/* "পাড়": a row of linked kalkas like a Bengali saree border, tiled across any width */
export function KalkaBand({ className = '', color = '#d4a04a', dot = '#fffaf0' }) {
  const id = useId();
  const pid = uid(id, 'kband');
  return (
    <svg className={className} width="100%" height="30" aria-hidden="true">
      <defs>
        <pattern id={pid} width="56" height="30" patternUnits="userSpaceOnUse">
          <path d="M0 2.5 H56 M0 27.5 H56" stroke={color} strokeWidth="1.3" />
          <path d="M0 5.5 H56 M0 24.5 H56" stroke={color} strokeWidth=".7" strokeDasharray="1.5 2.5" />
          <path d={KALKA} fill={color} transform="translate(17 15) rotate(90) scale(.2) translate(-29 -44)" />
          <path d={KALKA} fill={color} transform="translate(45 15) scale(1 -1) rotate(90) scale(.2) translate(-29 -44)" />
          <circle cx="12" cy="15" r="1.6" fill={dot} />
          <circle cx="40" cy="15" r="1.6" fill={dot} />
          <circle cx="3" cy="15" r="1.3" fill={color} />
          <circle cx="31" cy="15" r="1.3" fill={color} />
        </pattern>
      </defs>
      <rect width="100%" height="30" fill={`url(#${pid})`} />
    </svg>
  );
}

// marigold beads along one drooping swag (0 → 120 wide)
const SWAG_BEADS = Array.from({ length: 11 }, (_, i) => {
  const t = (i + 0.5) / 11;
  const x = 120 * t;
  const y = 6 + 34 * 4 * t * (1 - t); // parabola, deepest in the middle
  return { x: +x.toFixed(1), y: +y.toFixed(1), r: 4.6 - Math.abs(t - 0.5) * 2.2, y2: i % 2 };
});

/* গাঁদা ফুলের মালা: marigold swags draped across the top of a section */
export function MarigoldSwag({ className = '' }) {
  const id = useId();
  const pid = uid(id, 'swag');
  return (
    <svg className={className} width="100%" height="64" aria-hidden="true">
      <defs>
        <pattern id={pid} width="120" height="64" patternUnits="userSpaceOnUse">
          <path d="M0 6 Q60 74 120 6" stroke="#2f6d28" strokeWidth="1.2" fill="none" opacity=".6" />
          {SWAG_BEADS.map((b, i) => (
            <circle key={i} cx={b.x} cy={b.y} r={b.r.toFixed(2)} fill={b.y2 ? '#ffc94a' : '#ee7f00'} />
          ))}
          {SWAG_BEADS.map((b, i) => (
            <circle key={`h${i}`} cx={b.x - 1.2} cy={b.y - 1.2} r={(b.r * 0.35).toFixed(2)} fill="#fff3c4" opacity=".55" />
          ))}
          {/* knot with mango leaves and a little bell where two swags meet */}
          <path d="M0 6 C-8 10 -12 16 -10 22 C-4 18 -1 12 0 6Z M0 6 C8 10 12 16 10 22 C4 18 1 12 0 6Z" fill="#3f8f3b" />
          <path d="M120 6 C112 10 108 16 110 22 C116 18 119 12 120 6Z M120 6 C128 10 132 16 130 22 C124 18 121 12 120 6Z" fill="#3f8f3b" />
          <circle cx="0" cy="6" r="5.4" fill="#c1121f" />
          <circle cx="120" cy="6" r="5.4" fill="#c1121f" />
          <path d="M0 11 V24 M120 11 V24" stroke="#d4a04a" strokeWidth="1.2" />
          <path d="M-4 30 Q0 22 4 30Z M116 30 Q120 22 124 30Z" fill="#d4a04a" />
        </pattern>
      </defs>
      <rect width="100%" height="64" fill={`url(#${pid})`} />
    </svg>
  );
}

const navIcon = (d) =>
  function NavIcon({ className = '' }) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={d} />
      </svg>
    );
  };
export const NavDateIcon = navIcon('M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM4 10h16M8 3v4M16 3v4M8 14h3M8 17h6');
export const NavEventIcon = navIcon('M12 3c3 4 4 6.5 4 8.5a4 4 0 0 1-8 0C8 9.5 9 7 12 3zM6 20h12M8 20l1-4h6l1 4');
export const NavPhotoIcon = navIcon('M4 6h16v13H4zM4 15l4.5-4.5 4 4 2.5-2.5L20 17M15 9.5h.01');
export const NavPinIcon = navIcon('M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 7.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z');

/* ---------------------------------------------------------------------------
   Kola pata spray: soft banana leaves with a hanging jasmine garland,
   drawn to sit against the RIGHT edge of the screen (mirror it for the left)
   ------------------------------------------------------------------------- */
const SPRAY_LEAVES = [
  { r: -112, s: 0.92, c: 0 },
  { r: -138, s: 1.05, c: 1 },
  { r: -162, s: 0.98, c: 2 },
  { r: -186, s: 0.82, c: 1 },
  { r: -95, s: 0.7, c: 2 },
];
const SPRAY_GREENS = [
  ['#a9d18a', '#6fa552'],
  ['#9cc77c', '#5f9a48'],
  ['#b8dc9c', '#7cb25d'],
];
// jasmine buds strung down the garland
const JASMINE = Array.from({ length: 22 }, (_, i) => ({ y: 18 + i * 13.5, x: 158 + (i % 2 ? 2.4 : -2.4), rot: i * 37 }));

export function KolaPataSpray({ className = '' }) {
  const id = useId();
  const g = (n) => uid(id, n);
  return (
    <svg className={className} viewBox="0 0 180 340" aria-hidden="true">
      <defs>
        {SPRAY_GREENS.map(([a, b], i) => (
          <linearGradient key={i} id={g(`leaf${i}`)} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={b} />
            <stop offset="1" stopColor={a} />
          </linearGradient>
        ))}
      </defs>

      {/* leaves, anchored low on the edge, fanning up and in */}
      <g opacity=".88">
        <animateTransform attributeName="transform" type="rotate" values="0 176 300;-2.2 176 300;0 176 300" dur="7s" repeatCount="indefinite" />
        {SPRAY_LEAVES.map((l, i) => (
          <g key={i} transform={`translate(176 300) rotate(${l.r}) scale(${l.s})`}>
            <path d={BANANA_LEAF} fill={`url(#${g(`leaf${l.c}`)})`} />
            <path d={BANANA_RIB} stroke="#e3f3d2" strokeWidth="2.2" fill="none" opacity=".9" />
            {[40, 64, 88, 112, 136].map((x) => (
              <path
                key={x}
                d={`M${x} ${-24 - (x - 40) * 0.12} Q${x + 10} ${-34 - (x - 40) * 0.1} ${x + 16} ${-44 - (x - 40) * 0.05}`}
                stroke="#e3f3d2"
                strokeWidth=".9"
                fill="none"
                opacity=".55"
              />
            ))}
            {[58, 104].map((x) => (
              <path key={`t${x}`} d={`M${x + 4} ${-46 - (x - 58) * 0.02} L${x + 10} ${-33 - (x - 58) * 0.05}`} stroke="#fbf4e6" strokeWidth="2" opacity=".8" />
            ))}
          </g>
        ))}
      </g>

      {/* jasmine (beli) garland hanging down the edge, in front of the leaves */}
      <g>
        <animateTransform attributeName="transform" type="rotate" values="0 158 8;1.6 158 8;0 158 8" dur="5.5s" repeatCount="indefinite" />
        <path d="M158 8 V316" stroke="#b9c99a" strokeWidth="1.2" />
        {JASMINE.map((f, i) => (
          <g key={i} transform={`translate(${f.x} ${f.y}) rotate(${f.rot})`}>
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse key={a} cx="0" cy="-3.6" rx="2.4" ry="3.9" fill="#fffdf6" stroke="#e6dcc4" strokeWidth=".5" transform={`rotate(${a})`} />
            ))}
            <circle r="1.5" fill="#f2c94c" />
          </g>
        ))}
        {/* a few pink flowers and leaves at the tail of the garland */}
        {[[150, 312, 0], [166, 326, 30]].map(([x, y, r]) => (
          <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse key={a} cx="0" cy="-5" rx="3.6" ry="5.4" fill="#ee8fa3" transform={`rotate(${a})`} />
            ))}
            <circle r="2.2" fill="#f7c844" />
          </g>
        ))}
        <path d="M140 300 C130 296 126 288 128 282 C136 286 140 292 140 300Z M174 314 C182 306 186 298 184 292 C176 298 172 306 174 314Z" fill="#6fa552" />
      </g>
    </svg>
  );
}

/* ---------------------------------------------------------------------------
   রজনীগন্ধার মালা, জোড়া মাছ, পালকি
   ------------------------------------------------------------------------- */

// tuberose florets along one hanging strand
const MALA = Array.from({ length: 13 }, (_, i) => ({ y: 26 + i * 19, side: i % 2 ? 1 : -1 }));

/* রজনীগন্ধার মালা: a long white tuberose strand with a marigold at the top and a rose at the end */
export function RajanigandhaMala({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 28 300" aria-hidden="true">
      <g>
        <animateTransform attributeName="transform" type="rotate" values="-1.8 14 6;1.8 14 6;-1.8 14 6" dur="4.8s" repeatCount="indefinite" />
        <path d="M14 6 V284" stroke="#8fae6a" strokeWidth="1.1" />
        {MALA.map((f, i) => (
          <g key={i} transform={`translate(14 ${f.y})`}>
            {[f.side, -f.side].map((s, k) => (
              <g key={k} transform={`rotate(${s * (34 + k * 10)}) translate(0 ${k ? 5 : 0})`}>
                <path d="M0 0 C-1.8 3 -2.2 8 -1 11 L1 11 C2.2 8 1.8 3 0 0Z" fill="#fffdf6" stroke="#e3d8bd" strokeWidth=".5" />
                <path d="M0 0 C-.8 1.5 -.9 3 0 4 C.9 3 .8 1.5 0 0Z" fill="#a9c98a" />
                {[0, 72, 144, 216, 288].map((a) => (
                  <ellipse key={a} cx="0" cy="13" rx="1.3" ry="2.1" fill="#fffdf6" transform={`rotate(${a} 0 12)`} />
                ))}
              </g>
            ))}
          </g>
        ))}
        {/* marigold at the top, rose and tassel at the bottom */}
        <circle cx="14" cy="9" r="7.5" fill="#ee7f00" />
        <circle cx="14" cy="9" r="5" fill="#ffa62b" />
        <circle cx="14" cy="9" r="2.4" fill="#ffc94a" />
        <g transform="translate(14 278)">
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="0" cy="-4.6" rx="3.8" ry="5" fill="#d61a2c" transform={`rotate(${a})`} />
          ))}
          <circle r="2.4" fill="#a10d1b" />
        </g>
        <path d="M14 284 V296 M11 288 L14 298 L17 288" stroke="#d4a04a" strokeWidth="1.2" fill="none" />
      </g>
    </svg>
  );
}

/* one fish pointing right, centred on the origin */
function Fish({ grad, bride = false }) {
  return (
    <g>
      <path d="M-24 0 L-37 -11 Q-32 0 -37 11Z" fill={`url(#${grad})`} />
      <path d="M-4 -11 Q2 -19 9 -12Z M-2 11 Q4 17 9 11Z" fill={`url(#${grad})`} opacity=".9" />
      <path d="M-26 0 C-16 -13 12 -15 26 0 C12 15 -16 13 -26 0Z" fill={`url(#${grad})`} />
      <g stroke="#fffaf0" strokeWidth=".9" fill="none" opacity=".75">
        <path d="M-14 -5 q3 5 0 10 M-8 -7 q3.5 7 0 14 M-2 -8 q4 8 0 16 M4 -7 q3.5 7 0 14" />
        <path d="M12 -8 q-3.5 8 0 16" strokeWidth="1.2" />
      </g>
      {[-10, -4, 2].map((x) => (
        <circle key={x} cx={x} cy="0" r="1.2" fill="#fff3c4" />
      ))}
      <circle cx="17" cy="-3" r="2.4" fill="#fffaf0" />
      <circle cx="17.5" cy="-3" r="1.2" fill="#3a0a10" />
      {bride ? (
        <>
          {/* sindoor on the forehead and a little gold nath */}
          <circle cx="21" cy="-7" r="1.5" fill="#f7c844" />
          <circle cx="25" cy="2.6" r="2.6" fill="none" stroke="#f3d58f" strokeWidth="1.1" />
        </>
      ) : (
        <circle cx="21" cy="-7" r="1.5" fill="#c1121f" />
      )}
    </g>
  );
}

/* জোড়া মাছ: the decorated pair of fish of a Bengali wedding, in a round medallion */
export function JodaMach({ className = '' }) {
  const id = useId();
  const g = (n) => uid(id, n);
  return (
    <svg className={className} viewBox="-50 -50 100 100" aria-hidden="true">
      <defs>
        <linearGradient id={g('red')} x1="0" x2="1">
          <stop offset="0" stopColor="#a10d1b" />
          <stop offset="1" stopColor="#ec5266" />
        </linearGradient>
        <linearGradient id={g('gold')} x1="0" x2="1">
          <stop offset="0" stopColor="#d9692c" />
          <stop offset="1" stopColor="#f7c844" />
        </linearGradient>
      </defs>
      <circle r="47" fill="#fbf4e6" stroke="#d4a04a" strokeWidth="3" />
      <circle r="41" fill="none" stroke="#c1121f" strokeWidth="1" strokeDasharray="2 3" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <circle key={a} r="1.8" cx="0" cy="-44" fill="#c1121f" transform={`rotate(${a + 30})`} />
      ))}
      <g transform="translate(1 -12) rotate(-10) scale(.92)">
        <Fish grad={g('red')} bride />
      </g>
      <g transform="translate(-1 13) scale(-1 1) rotate(-10) scale(.92)">
        <Fish grad={g('gold')} />
      </g>
      <path d="M-30 1 q4 -3 8 0 M22 -1 q4 3 8 0" stroke="#3f8f3b" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/* one palki bearer in white dhoti and red gamchha; legs step */
function Bearer({ x, phase }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M0 -16 L-5 0" stroke="#3a1a10" strokeWidth="2.6" strokeLinecap="round" fill="none">
        <animate attributeName="d" values="M0 -16 L-5 0;M0 -16 L5 0;M0 -16 L-5 0" dur=".9s" begin={phase} repeatCount="indefinite" />
      </path>
      <path d="M0 -16 L5 0" stroke="#3a1a10" strokeWidth="2.6" strokeLinecap="round" fill="none">
        <animate attributeName="d" values="M0 -16 L5 0;M0 -16 L-5 0;M0 -16 L5 0" dur=".9s" begin={phase} repeatCount="indefinite" />
      </path>
      <path d="M-5.5 -31 L5.5 -31 L6.5 -14 L-6.5 -14Z" fill="#fffaf0" />
      <path d="M-4.8 -47 L4.8 -47 L5.4 -31 L-5.4 -31Z" fill="#5a2a1a" />
      <path d="M-4.8 -46 L4.8 -40" stroke="#c1121f" strokeWidth="2.6" />
      <path d="M2 -45 L6 -51" stroke="#5a2a1a" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="0" cy="-52" r="4.3" fill="#5a2a1a" />
      <path d="M-4.8 -54 Q0 -60.5 4.8 -54Z" fill="#fffaf0" />
    </g>
  );
}

/* পালকি: a red-and-gold palanquin on a pole, carried by two bearers */
export function Palki() {
  return (
    <g>
      <Bearer x={-50} phase="0s" />
      <path d="M-62 -48 L62 -48" stroke="#7a4518" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M62 -48 q7 -2 7 -9 M-62 -48 q-7 -2 -7 -9" stroke="#7a4518" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M-27 -46 Q0 -65 27 -46Z" fill="#a10d1b" stroke="#d4a04a" strokeWidth="1.4" />
      <circle cx="0" cy="-58" r="2.6" fill="#d4a04a" />
      <path d="M-27 -46 v5 M27 -46 v5" stroke="#d4a04a" strokeWidth="1.4" />
      <rect x="-24" y="-46" width="48" height="28" rx="2" fill="#c1121f" stroke="#d4a04a" strokeWidth="1.4" />
      <rect x="-10" y="-41" width="20" height="17" fill="#4e0912" />
      <path d="M-10 -41 C-4 -36 -4 -30 -10 -24Z M10 -41 C4 -36 4 -30 10 -24Z" fill="#f7c844" />
      <path d="M-10 -41 h20" stroke="#d4a04a" strokeWidth="1.2" />
      {[-18, 18].map((x) => (
        <g key={x}>
          <circle cx={x} cy="-38" r="1.6" fill="#f3d58f" />
          <circle cx={x} cy="-31" r="1.6" fill="#f3d58f" />
          <circle cx={x} cy="-24" r="1.6" fill="#f3d58f" />
        </g>
      ))}
      <path d="M-20 -18 v4 M20 -18 v4" stroke="#7a4518" strokeWidth="2.4" strokeLinecap="round" />
      <Bearer x={50} phase="-.45s" />
    </g>
  );
}
