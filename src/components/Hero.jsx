import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, K, T } from '../lib/gsap';
import { usePetals } from '../lib/petals';
import { card } from '../data/card';
import { GachhKouto, BoronKulo, FrameCorner } from './art/Art';
import { Word, Swash } from './Lettering';

/** Marigold toran hanging across the top, with mango leaves. */
function Toran() {
  const ref = useRef(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = ref.current;
    const ro = new ResizeObserver(([e]) => setWidth(Math.round(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const n = Math.max(7, Math.round((width || 400) / 42));
  const strands = Array.from({ length: n }, (_, i) => {
    const t = n > 1 ? i / (n - 1) : 0;
    const len = 3 + Math.round(2 * (1 + Math.cos(t * Math.PI * 4))); // long at edges and centre
    return { len, delay: -((i * 0.37) % 3).toFixed(2) };
  });
  const leaves = Math.round((width || 400) / 30);

  return (
    <div className="toran" ref={ref} aria-hidden="true">
      <div className="leaves">
        {Array.from({ length: leaves }, (_, i) => (
          <span key={i} className="mango" />
        ))}
      </div>
      <div className="strands">
        {strands.map((s, i) => (
          <span key={i} className="strand" style={{ animationDelay: `${s.delay}s` }}>
            {Array.from({ length: s.len }, (_, k) => (
              <span key={k} className={`mg ${(k + i) % 2 ? 'y' : ''}`} />
            ))}
            <span className="bell" />
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * The heading set like hand-lettering: a small red line, a large red word and a gold
 * word, with swashes running off the matra (headline) of each line. Units: 400 × 256.
 */
function Lettering({ lines }) {
  const [top, main, gold] = lines;
  const red = 'url(#lt-red)';
  const gilt = 'url(#lt-gold)';
  return (
    <svg className="lettering" viewBox="0 0 400 256" role="img" aria-label={lines.join(' ')}>
      <g filter="url(#lt-lift)">
        {/* আমাদের একমাত্র */}
        <Swash
          body="M82 37.2 C66 35 53 37.5 45 45 C54 40.5 67 39.6 82 40Z"
          curl="M45.3 44.8 C39.5 50.5 42 58 48.5 55.8 C52.5 54.3 51 49.2 46.8 50"
          width={1.5}
          fill={red}
          edgeColor="#e3ad4f"
        />
        <Swash
          body="M330 37.2 C343 36.5 351 33.5 356 27 C352 34.5 343 39.5 330 40Z"
          curl="M355.8 27.3 C359.5 21.5 355.5 16.5 351 19"
          width={1.4}
          fill={red}
          edgeColor="#e3ad4f"
        />
        <Word x={206} y={62} size={40} bold={0.9} edge={1.6} fill={red} edgeColor="#e3ad4f" filter="url(#lt-brush)">
          {top}
        </Word>

        {/* মেয়ের */}
        <Swash
          body="M58 72.6 C40 70 24 72 14 84 C25 77 40 76.5 58 81.5Z"
          curl="M14.5 83.5 C7 92 10 103 19 101 C26 99.5 25 91 18.5 92.5"
          width={2.6}
          fill={red}
          edgeColor="#e3ad4f"
        />
        <Swash
          body="M344 72.6 C366 72 382 68 392 57 C384 70 368 79 344 81.5Z"
          curl="M391.5 57.5 C396 51 393 45 388 47"
          width={2}
          fill={red}
          edgeColor="#e3ad4f"
        />
        <Swash
          body="M336 151 C356 158 372 154 382 140 C376 158 356 165 333 157Z"
          curl="M382 140.5 C388 131 383 122 376 125.5 C371 128 373 135 378.5 133.5"
          width={2.2}
          fill={red}
          edgeColor="#e3ad4f"
        />
        <Word x={200} y={152} size={128} bold={3.2} edge={2.6} fill={red} edgeColor="#e3ad4f" filter="url(#lt-brush)">
          {main}
        </Word>

        {/* বিয়ে */}
        <Swash
          body="M151 161.5 C122 161 101 172 87 198 C102 176 124 168.5 151 168.5Z"
          curl="M87.3 197.5 C79 211 86.5 223.5 97.5 219 C105.5 215.5 103 205.5 95 207.3"
          width={2.2}
          fill={gilt}
          edgeColor="#9a5f14"
        />
        <Swash
          body="M326 161.5 C345 161.5 361 159 371 150 C362 163 346 168.5 326 168.5Z"
          curl="M370.6 150.4 C375.5 144 372 137.5 366.5 139.5"
          width={1.8}
          fill={gilt}
          edgeColor="#9a5f14"
        />
        <Swash
          body="M196 236 C250 244 318 246 357 235 C320 251 250 251 196 236Z"
          curl="M356.6 235.2 C367 229 366 218.5 358 219 C352.5 219.5 352 226 357.5 226.5"
          width={2}
          fill={gilt}
          edgeColor="#9a5f14"
        />
        <Word x={238} y={226} size={104} bold={2.6} edge={2} fill={gilt} edgeColor="#9a5f14">
          {gold}
        </Word>
      </g>
    </svg>
  );
}

export default function Hero({ started }) {
  const root = useRef(null);
  const petals = useRef(null);
  const intro = useRef(null);
  const { hero, couple, mantra } = card;
  usePetals(petals, 26);

  useGSAP(
    () => {
      gsap.set('.title-wrap', { '--reveal': 0 });
      // built paused: the from() tweens park everything in its start state
      // behind the envelope, and play() runs once the envelope is gone
      intro.current = gsap
        .timeline({ paused: true, defaults: { ease: 'power3.out' } })
        .from('.toran', { yPercent: -100, autoAlpha: 0, duration: 0.9 * T })
        .from('.frame', { autoAlpha: 0, scale: 1.04, duration: 0.9 * T }, '<')
        .from('.mantra', { autoAlpha: 0, y: -12, duration: 0.6 }, '-=0.3')
        .to('.title-wrap', { '--reveal': 1, duration: 1.9 * T, ease: 'power1.inOut' }, '<')
        .from('.hero-names > *', { autoAlpha: 0, y: 34 * K, scale: 0.9, stagger: 0.14, duration: 0.9 * T }, '-=0.9')
        .from('.hero-sub', { autoAlpha: 0, y: 10, duration: 0.6 }, '-=0.4')
        .from('.hero-prop.l svg', { xPercent: -160, rotation: -12, duration: 1.1 * T }, '-=1.1')
        .from('.hero-prop.r svg', { xPercent: 160, rotation: 12, duration: 1.1 * T }, '<')
        .from('.scroll-cue', { autoAlpha: 0, y: 12, duration: 0.6 }, '-=0.4');

      // gentle parallax as the hero scrolls away
      const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
      gsap.to('.hero-inner', { yPercent: -16 * K, opacity: 0.25, ease: 'none', scrollTrigger: st });
      gsap.to('.hero-prop.l', { yPercent: -40 * K, ease: 'none', scrollTrigger: { ...st } });
      gsap.to('.hero-prop.r', { yPercent: -22 * K, rotation: 6 * K, ease: 'none', scrollTrigger: { ...st } });
    },
    { scope: root }
  );

  useEffect(() => {
    if (started) intro.current?.play();
  }, [started]);

  return (
    <section className="hero paper" id="top" ref={root}>
      <Toran />
      <canvas className="petals" ref={petals} aria-hidden="true" />
      <div className="frame" aria-hidden="true">
        {['tl', 'tr', 'bl', 'br'].map((c) => (
          <i key={c} className={`c ${c}`}>
            <FrameCorner />
          </i>
        ))}
      </div>

      <div className="hero-inner">
        <p className="mantra">{mantra}</p>
        <h1 className="title-wrap">
          <Lettering lines={hero.lettering} />
        </h1>
        <p className="hero-names">
          <span>{couple.groom}</span>
          <span className="amp">ও</span>
          <span>{couple.bride}</span>
        </p>
        <p className="hero-sub">{hero.sub}</p>
      </div>

      <span className="hero-prop l" aria-hidden="true">
        <GachhKouto />
      </span>
      <span className="hero-prop r" aria-hidden="true">
        <BoronKulo />
      </span>

      <a
        className="scroll-cue"
        href="#families"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('families')?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <span>নিচে নামুন</span>
        <i aria-hidden="true" />
      </a>
    </section>
  );
}
