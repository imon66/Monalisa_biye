import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, K, T } from '../lib/gsap';
import { usePetals } from '../lib/petals';
import { card } from '../data/card';
import { Kalash, Shankha, KalkaFlourish, Kalka, Prajapati, AlponaBand, ChandanArc, KolaGachh, KolaPataSpray } from './art/Art';
import { drawAlpona } from '../lib/alpona';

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

export default function Hero({ started }) {
  const root = useRef(null);
  const petals = useRef(null);
  const intro = useRef(null);
  const mandala = useRef(null);
  const { hero, couple, mantra } = card;
  usePetals(petals, 26);

  // faint sindoor alpona behind the title
  useEffect(() => {
    const c = mandala.current;
    const paint = () => drawAlpona(c, 'rgba(193,18,31,.09)');
    paint();
    const ro = new ResizeObserver(paint);
    ro.observe(c);
    return () => ro.disconnect();
  }, []);

  useGSAP(
    () => {
      gsap.set('.title-wrap', { '--reveal': 0 });
      // built paused: the from() tweens park everything in its start state
      // behind the envelope, and play() runs once the envelope is gone
      intro.current = gsap
        .timeline({ paused: true, defaults: { ease: 'power3.out' } })
        .from('.toran', { yPercent: -100, autoAlpha: 0, duration: 0.9 * T })
        .from('.frame', { autoAlpha: 0, scale: 1.04, duration: 0.9 * T }, '<')
        .from('.hero-alpona', { clipPath: 'inset(0 50% 0 50%)', duration: 1.2 * T, ease: 'power2.inOut' }, '<')
        .from('.hero-mandala', { autoAlpha: 0, scale: 0.7, duration: 1.8 * T, ease: 'power2.out' }, '<')
        .from('.hero-kola svg', { scaleY: 0.15, autoAlpha: 0, transformOrigin: '50% 100%', duration: 1.2 * T, ease: 'back.out(1.4)' }, '<0.2')
        .from('.hero-chandan circle', { scale: 0, transformOrigin: '50% 50%', stagger: 0.025, duration: 0.4, ease: 'back.out(3)' }, '-=0.6')
        .from('.hero-praja', { autoAlpha: 0, scale: 0.3, rotation: -20, duration: 0.8, ease: 'back.out(2.2)' }, '-=0.5')
        .from('.mantra', { autoAlpha: 0, y: -12, duration: 0.6 }, '-=0.5')
        .to('.title-wrap', { '--reveal': 1, duration: 1.9 * T, ease: 'power1.inOut' }, '<')
        .from('.title-flourish', { autoAlpha: 0, scaleX: 0.2, duration: 0.9 }, '-=1')
        .from('.hero-names > *', { autoAlpha: 0, y: 34 * K, scale: 0.9, stagger: 0.14, duration: 0.9 * T }, '-=0.9')
        .from('.hero-sub, .hero-date-wrap', { autoAlpha: 0, y: 10, stagger: 0.12, duration: 0.6 }, '-=0.4')
        .from('.hero-prop.l svg', { xPercent: -160, rotation: -12, duration: 1.1 * T }, '-=1.1')
        .from('.hero-prop.r svg', { xPercent: 160, rotation: 12, duration: 1.1 * T }, '<')
        .from('.kola-spray.hs-l svg', { xPercent: -60, autoAlpha: 0, duration: 1.3 * T }, '<0.1')
        .from('.kola-spray.hs-r svg', { xPercent: 60, autoAlpha: 0, duration: 1.3 * T }, '<')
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
            <Kalka />
          </i>
        ))}
      </div>

      <canvas className="hero-mandala" ref={mandala} aria-hidden="true" />
      <span className="hero-kola l" aria-hidden="true">
        <KolaGachh />
      </span>
      <span className="hero-kola r" aria-hidden="true">
        <KolaGachh flip />
      </span>

      <div className="hero-inner">
        <div className="hero-crest">
          <ChandanArc className="hero-chandan" />
          <Prajapati className="hero-praja" />
        </div>
        <p className="mantra">{mantra}</p>
        <h1 className="title-wrap">
          <span className="title">{hero.title}</span>
        </h1>
        <KalkaFlourish className="title-flourish" />
        <p className="hero-names">
          <span>{couple.groom}</span>
          <span className="amp">ও</span>
          <span>{couple.bride}</span>
        </p>
        <p className="hero-sub">{hero.sub}</p>
        <span className="hero-date-wrap">
          <p className="hero-date">
            <span className="hd-bn">{hero.dateBn}</span>
            <span className="hd-en">{hero.dateEn}</span>
          </p>
        </span>
      </div>

      <div className="hero-alpona" aria-hidden="true">
        <AlponaBand />
      </div>

      {/* banana leaves peeking in behind the kalash and shankha (phones and tablets) */}
      <span className="kola-spray hs-l" aria-hidden="true">
        <KolaPataSpray />
      </span>
      <span className="kola-spray hs-r" aria-hidden="true">
        <KolaPataSpray />
      </span>

      <span className="hero-prop l" aria-hidden="true">
        <Kalash />
      </span>
      <span className="hero-prop r" aria-hidden="true">
        <Shankha />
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
