/*
 * Kolkata at sunset: Howrah Bridge with taxis and a bus crossing, a tram on the
 * riverside road, a country boat on the Hooghly, kites, birds, and the Victoria
 * Memorial and Shaheed Minar on the skyline.
 *
 * Small looping motion uses SVG <animate*> (paused while off screen);
 * GSAP adds scroll parallax to the sun, skyline and bridge.
 */
import { useEffect, useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { card } from '../data/card';
import { Palki } from './art/Art';
import { Lettered } from './Lettering';

const DECK = 250;
const r1 = (n) => Math.round(n * 10) / 10;

// height of the bridge's top chord at x (mirrored around the centre)
const topY = (x) => {
  const m = x > 600 ? 1200 - x : x;
  if (m <= 60) return 238;
  if (m <= 380) return 238 - 146 * Math.pow((m - 60) / 320, 1.35); // anchor arm up to the tower
  if (m <= 520) return 92 + 74 * Math.sin(((m - 380) / 140) * (Math.PI / 2)); // cantilever arm down
  return 166 - 5 * Math.sin(((m - 520) / 80) * (Math.PI / 2)); // suspended span
};

const CHORD = (() => {
  let d = '';
  for (let x = 60; x <= 1140; x += 10) d += `${x === 60 ? 'M' : 'L'}${x} ${r1(topY(x))}`;
  return d;
})();

const LATTICE = (() => {
  const xs = [];
  for (let x = 60; x <= 1140; x += 40) xs.push(x);
  let d = '';
  xs.forEach((x, i) => {
    d += `M${x} ${r1(topY(x))}V${DECK}`;
    const nx = xs[i + 1];
    if (nx == null) return;
    d += i % 2 ? `M${x} ${DECK}L${nx} ${r1(topY(nx))}` : `M${x} ${r1(topY(x))}L${nx} ${DECK}`;
  });
  return d;
})();

const tower = (cx) => {
  const b = 20;
  const t = 12;
  const top = 76;
  const bot = 262;
  const half = (y) => b - (b - t) * ((bot - y) / (bot - top));
  let d = `M${cx - b} ${bot}L${cx - t} ${top}M${cx + b} ${bot}L${cx + t} ${top}`;
  const levels = [76, 116, 156, 196, 236];
  levels.forEach((y, i) => {
    const h = half(y);
    d += `M${r1(cx - h)} ${y}H${r1(cx + h)}`;
    const ny = levels[i + 1];
    if (ny) {
      const h2 = half(ny);
      d += `M${r1(cx - h)} ${y}L${r1(cx + h2)} ${ny}M${r1(cx + h)} ${y}L${r1(cx - h2)} ${ny}`;
    }
  });
  return d;
};

// distant city blocks: [x, width, height]
const BLOCKS = [
  [0, 46, 30], [40, 30, 46], [66, 52, 26], [112, 36, 52], [144, 48, 34], [186, 30, 58], [212, 54, 30],
  [262, 40, 44], [298, 34, 28], [326, 50, 38], [372, 30, 24], [398, 46, 34], [440, 34, 22],
  [740, 40, 26], [776, 30, 40], [802, 52, 30], [850, 36, 48], [882, 46, 28], [924, 40, 36],
  [1010, 44, 30], [1050, 30, 50], [1076, 50, 32], [1122, 36, 44], [1154, 46, 28],
];

function Taxi() {
  return (
    <g>
      <path
        d="M0 -6 L0 -11 Q1 -13 6 -13 L12 -13 L16 -20 Q17 -21 19 -21 L32 -21 Q34 -21 35 -20 L39 -13 L44 -12 Q47 -11 47 -8 L47 -6Z"
        fill="#f7c844"
        stroke="#a87b0c"
        strokeWidth="1"
      />
      <path d="M17.5 -19 L19.5 -14 L25.5 -14 L25.5 -19Z M27.5 -19 L27.5 -14 L36 -14 L33 -19Z" fill="#4e2a36" opacity=".75" />
      <rect x="21" y="-24" width="6" height="3" rx="1" fill="#f7c844" stroke="#a87b0c" strokeWidth=".6" />
      {[10, 37].map((x) => (
        <g key={x}>
          <circle cx={x} cy="-5" r="4" fill="#222" />
          <circle cx={x} cy="-5" r="1.5" fill="#999" />
        </g>
      ))}
    </g>
  );
}

function Bus() {
  return (
    <g>
      <rect x="0" y="-30" width="72" height="24" rx="4" fill="#2f6db5" />
      <rect x="0" y="-15" width="72" height="4" fill="#f7c844" />
      {[6, 18, 30, 42, 54].map((x) => (
        <rect key={x} x={x} y="-27" width="9" height="8" rx="1" fill="#dbe9f7" opacity=".85" />
      ))}
      <rect x="64" y="-27" width="6" height="12" rx="1" fill="#dbe9f7" opacity=".85" />
      {[14, 58].map((x) => (
        <circle key={x} cx={x} cy="-5" r="4.5" fill="#222" />
      ))}
    </g>
  );
}

function Tram() {
  return (
    <g>
      <path d="M86 -34 L66 -58" stroke="#3a2a2a" strokeWidth="1.6" />
      <rect x="0" y="-34" width="124" height="4" rx="2" fill="#cdbd9d" />
      <rect x="0" y="-31" width="124" height="26" rx="4" fill="#f6ead0" stroke="#b9a782" strokeWidth=".8" />
      <rect x="0" y="-14" width="124" height="7" fill="#2f6db5" />
      {[6, 22, 38, 54, 70, 86, 102].map((x) => (
        <rect key={x} x={x} y="-27" width="12" height="9" rx="1.5" fill="#4e2a36" opacity=".7" />
      ))}
      <text x="62" y="-8.6" textAnchor="middle" fontSize="5" fill="#fffaf0" fontFamily="'Hind Siliguri', sans-serif">
        এসপ্ল্যানেড
      </text>
      {[16, 34, 90, 108].map((x) => (
        <circle key={x} cx={x} cy="-3" r="3.2" fill="#2a1a1a" />
      ))}
    </g>
  );
}

function Boat() {
  return (
    <g>
      <ellipse cx="50" cy="8" rx="52" ry="4" fill="#4e2a36" opacity=".16" />
      <path d="M0 0 C14 14 86 14 100 0 L92 -3 C70 6 30 6 8 -3Z" fill="#5a2a1a" />
      <path d="M26 -2 C30 -24 70 -24 74 -2Z" fill="#b07c3a" />
      <path d="M34 -6 C38 -18 62 -18 66 -6" stroke="#7a4f1f" strokeWidth="1.4" fill="none" />
      <circle cx="88" cy="-22" r="3" fill="#3a1a10" />
      <path d="M88 -19 L88 -5 M84 -14 L92 -12" stroke="#3a1a10" strokeWidth="2" strokeLinecap="round" />
      <path d="M80 -32 L98 12" stroke="#3a1a10" strokeWidth="1.4" />
    </g>
  );
}

function Kite({ a, b }) {
  return (
    <g>
      <path d="M0 -20 L-15 0 L0 22Z" fill={a} />
      <path d="M0 -20 L15 0 L0 22Z" fill={b} />
      <path d="M0 -20 L0 22 M-15 0 Q0 -6 15 0" stroke="#5b3442" strokeWidth=".8" fill="none" />
      <path d="M0 22 C-4 30 4 36 0 44" stroke={a} strokeWidth="1.2" fill="none" />
      <path d="M-4 30 L4 34 M-4 40 L4 36" stroke={b} strokeWidth="2.2" strokeLinecap="round" />
    </g>
  );
}

const KITES = [
  { x: 352, y: 64, a: '#c1121f', b: '#f7c844', dur: '3.4s', line: 'C-30 120 -80 220 -140 330' },
  { x: 846, y: 58, a: '#1d5a2c', b: '#fffaf0', dur: '4.1s', line: 'C40 110 90 220 150 330' },
  { x: 668, y: 118, a: '#7b2cbf', b: '#ee7f00', dur: '3.8s', line: 'C20 90 40 160 80 230' },
];

export default function KolkataScene() {
  const root = useRef(null);
  const svg = useRef(null);
  const { kolkata } = card;

  // pause the SVG loops while the scene is off screen
  useEffect(() => {
    const s = svg.current;
    if (!s || !s.pauseAnimations) return undefined;
    s.pauseAnimations();
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? s.unpauseAnimations() : s.pauseAnimations()));
    io.observe(s);
    return () => io.disconnect();
  }, []);

  useGSAP(
    () => {
      const st = { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true };
      gsap.fromTo('.ks-sun', { y: -34 }, { y: 36, ease: 'none', scrollTrigger: st });
      gsap.fromTo('.ks-far', { y: 18 }, { y: -6, ease: 'none', scrollTrigger: { ...st } });
      gsap.fromTo('.ks-bridge', { y: 12 }, { y: 0, ease: 'none', scrollTrigger: { ...st } });
      gsap.from('.ks-caption > *', {
        autoAlpha: 0, y: 18, stagger: 0.12, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: root.current, start: 'top 75%' },
      });
    },
    { scope: root }
  );

  return (
    <section className="kolkata scallop" id="kolkata" ref={root} aria-label="কলকাতার ছবি: হাওড়া ব্রিজ">
      <div className="ks-caption">
        <p className="eyebrow">{kolkata.eyebrow}</p>
        <Lettered as="p" className="ks-title" text={kolkata.title} />
      </div>

      <svg ref={svg} className="ks-svg" viewBox="0 0 1200 360" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <defs>
          <linearGradient id="ksSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fde2b8" />
            <stop offset=".55" stopColor="#f9c48f" />
            <stop offset=".78" stopColor="#f5a283" />
          </linearGradient>
          <radialGradient id="ksSunG">
            <stop offset="0" stopColor="#fff8de" />
            <stop offset=".7" stopColor="#ffe08a" />
            <stop offset="1" stopColor="#ffc56b" />
          </radialGradient>
          <radialGradient id="ksGlow">
            <stop offset="0" stopColor="#fff1c4" stopOpacity=".8" />
            <stop offset="1" stopColor="#fff1c4" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ksRiver" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f3b48c" />
            <stop offset="1" stopColor="#8fb9c0" />
          </linearGradient>
        </defs>

        <rect width="1200" height="360" fill="url(#ksSky)" />

        {/* setting sun */}
        <g className="ks-sun">
          <circle cx="600" cy="196" r="150" fill="url(#ksGlow)" />
          <circle cx="600" cy="196" r="66" fill="url(#ksSunG)" />
        </g>

        {/* clouds */}
        {[
          [150, 70, '0 0;60 0;0 0', '46s'],
          [960, 96, '0 0;-70 0;0 0', '52s'],
          [520, 50, '0 0;40 0;0 0', '38s'],
        ].map(([x, y, values, dur]) => (
          <g key={x} transform={`translate(${x} ${y})`} opacity=".6">
            <g>
              <animateTransform attributeName="transform" type="translate" values={values} dur={dur} repeatCount="indefinite" />
              <ellipse cx="0" cy="0" rx="42" ry="11" fill="#fffaf0" />
              <ellipse cx="-14" cy="-7" rx="18" ry="11" fill="#fffaf0" />
              <ellipse cx="12" cy="-9" rx="20" ry="13" fill="#fffaf0" />
            </g>
          </g>
        ))}

        {/* skyline: Victoria Memorial against the sun, Shaheed Minar, city blocks */}
        <g className="ks-far" fill="#b56a5a" opacity=".55">
          {BLOCKS.map(([x, w, h]) => (
            <rect key={x} x={x} y={256 - h} width={w} height={h} />
          ))}
          <rect x="470" y="238" width="260" height="18" />
          <rect x="500" y="214" width="200" height="24" />
          <rect x="480" y="206" width="40" height="32" />
          <rect x="680" y="206" width="40" height="32" />
          <path d="M486 206 A14 14 0 0 1 514 206Z M686 206 A14 14 0 0 1 714 206Z" />
          <rect x="570" y="196" width="60" height="18" />
          <path d="M566 198 C564 168 586 151 600 149 C614 151 636 168 634 198Z" />
          <rect x="596" y="138" width="8" height="12" />
          <path d="M600 138 L600 126 M593 132 L607 129" stroke="#b56a5a" strokeWidth="2" />
          <rect x="986" y="118" width="10" height="138" />
          <rect x="980" y="150" width="22" height="4" />
          <rect x="982" y="124" width="18" height="4" />
          <circle cx="991" cy="116" r="6" />
          <path d="M991 110 L991 98" stroke="#b56a5a" strokeWidth="2" />
        </g>

        {/* kites */}
        {KITES.map((k) => (
          <g key={k.x} transform={`translate(${k.x} ${k.y}) scale(.85)`}>
            <path d={`M0 22 ${k.line}`} stroke="#fffaf0" strokeWidth=".9" fill="none" opacity=".75" />
            <g>
              <animateTransform attributeName="transform" type="rotate" values="-7 0 22;7 0 22;-7 0 22" dur={k.dur} repeatCount="indefinite" />
              <Kite a={k.a} b={k.b} />
            </g>
          </g>
        ))}

        {/* birds */}
        {[
          [100, '0s'],
          [140, '-9s'],
          [80, '-15s'],
        ].map(([y, begin]) => (
          <g key={y}>
            <animateTransform attributeName="transform" type="translate" values={`-60 ${y};1260 ${y - 30}`} dur="24s" begin={begin} repeatCount="indefinite" />
            {[0, 16, 9].map((dx, i) => (
              <path key={i} transform={`translate(${dx} ${i * 7})`} stroke="#5b3442" strokeWidth="1.5" fill="none" strokeLinecap="round" d="M-6 0 Q-3 -4 0 0 Q3 -4 6 0">
                <animate attributeName="d" values="M-6 0 Q-3 -4 0 0 Q3 -4 6 0;M-6 -3 Q-3 1 0 0 Q3 1 6 -3;M-6 0 Q-3 -4 0 0 Q3 -4 6 0" dur={`${0.5 + i * 0.07}s`} repeatCount="indefinite" />
              </path>
            ))}
          </g>
        ))}

        {/* river */}
        <rect x="0" y="252" width="1200" height="70" fill="url(#ksRiver)" />
        {[268, 280, 292, 304].map((y, i) => (
          <rect key={y} x={572 + i * 4} y={y} width={56 - i * 8} height="2.4" rx="1.2" fill="#fff6d8">
            <animate attributeName="opacity" values=".9;.3;.9" dur={`${1.6 + i * 0.4}s`} repeatCount="indefinite" />
          </rect>
        ))}
        {[[120, 274], [300, 296], [860, 270], [1040, 300], [470, 308], [760, 288]].map(([x, y], i) => (
          <path key={x} d={`M${x} ${y} h26 M${x + 8} ${y + 4} h18`} stroke="#fffaf0" strokeWidth="1.2" strokeLinecap="round">
            <animate attributeName="opacity" values=".1;.7;.1" dur={`${2.2 + i * 0.3}s`} repeatCount="indefinite" />
          </path>
        ))}

        {/* country boat drifting down the river */}
        <g transform="translate(0 294)">
          <g>
            <animateTransform attributeName="transform" type="translate" values="-140 0;1300 0" dur="70s" begin="-24s" repeatCount="indefinite" />
            <g>
              <animateTransform attributeName="transform" type="rotate" values="-2.5 50 0;2.5 50 0;-2.5 50 0" dur="3.2s" repeatCount="indefinite" />
              <Boat />
            </g>
          </g>
        </g>

        {/* Howrah Bridge */}
        <g className="ks-bridge">
          {[380, 820].map((cx) => (
            <g key={cx}>
              <rect x={cx - 28} y="256" width="56" height="44" fill="#4a2a33" />
              <rect x={cx - 32} y="254" width="64" height="6" fill="#6b3d4a" />
            </g>
          ))}
          <path d={LATTICE} stroke="#5b3442" strokeWidth="1.8" fill="none" />
          <path d={CHORD} stroke="#5b3442" strokeWidth="4.5" fill="none" strokeLinejoin="round" />
          {[380, 820].map((cx) => (
            <g key={cx}>
              <path d={tower(cx)} stroke="#5b3442" strokeWidth="4" fill="none" />
              <path d={`M${cx - 15} 76 L${cx} 64 L${cx + 15} 76Z`} fill="#5b3442" />
            </g>
          ))}
          <rect x="0" y="246" width="1200" height="9" fill="#5b3442" />
          <path d="M0 242 H1200" stroke="#5b3442" strokeWidth="1.2" />
          {Array.from({ length: 14 }, (_, i) => 90 + i * 80).map((x, i) => (
            <circle key={x} cx={x} cy="238" r="2.4" fill="#ffe9a8">
              <animate attributeName="opacity" values="1;.35;1" dur={`${1.8 + (i % 4) * 0.35}s`} repeatCount="indefinite" />
            </circle>
          ))}

          {/* traffic on the deck */}
          <g transform="translate(0 246)">
            <g>
              <animateTransform attributeName="transform" type="translate" values="-80 0;1280 0" dur="13s" repeatCount="indefinite" />
              <Taxi />
            </g>
            <g>
              <animateTransform attributeName="transform" type="translate" values="-90 0;1290 0" dur="17s" begin="-8s" repeatCount="indefinite" />
              <Bus />
            </g>
            <g>
              <animateTransform attributeName="transform" type="translate" values="1290 0;-80 0" dur="11s" begin="-3s" repeatCount="indefinite" />
              <g transform="scale(-1 1)">
                <Taxi />
              </g>
            </g>
          </g>
        </g>

        {/* riverside road with a tram and lamp posts */}
        <path d="M0 316 C200 310 400 318 600 314 C800 310 1000 318 1200 313 L1200 360 L0 360Z" fill="#7a3b2e" />
        <rect x="0" y="320" width="1200" height="30" fill="#5e2d24" />
        <path d="M0 342 H1200 M0 346 H1200" stroke="#c9a27a" strokeWidth="1.2" opacity=".8" />
        {[140, 470, 760, 1080].map((x, i) => (
          <g key={x}>
            <path d={`M${x} 320 V290 Q${x} 284 ${x + 8} 284`} stroke="#3a2026" strokeWidth="2.2" fill="none" />
            <circle cx={x + 9} cy="287" r="3.4" fill="#ffe9a8">
              <animate attributeName="opacity" values="1;.6;1" dur={`${2 + i * 0.3}s`} repeatCount="indefinite" />
            </circle>
          </g>
        ))}
        <g transform="translate(0 337)">
          <g>
            <animateTransform attributeName="transform" type="translate" values="-90 0;1290 0" dur="56s" begin="-20s" repeatCount="indefinite" />
            <g transform="scale(.84)">
              <g>
                <animateTransform attributeName="transform" type="translate" values="0 0;0 -1.4;0 0" dur=".45s" repeatCount="indefinite" />
                <Palki />
              </g>
            </g>
          </g>
        </g>
        <g transform="translate(0 342)">
          <g>
            <animateTransform attributeName="transform" type="translate" values="1260 0;-160 0" dur="34s" begin="-10s" repeatCount="indefinite" />
            <Tram />
          </g>
        </g>
      </svg>
    </section>
  );
}
