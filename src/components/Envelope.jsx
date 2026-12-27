import { useEffect, useRef } from 'react';
import { gsap, useGSAP, K, T } from '../lib/gsap';
import { card } from '../data/card';
import { PaanLeaf, Kalash, Shankha, Prajapati } from './art/Art';
import { drawAlpona } from '../lib/alpona';

const Heart = () => (
  <svg viewBox="0 0 24 22" aria-hidden="true">
    <path d="M12 21C5 15.5 1 11.6 1 7.1 1 3.7 3.6 1 6.9 1c2 0 3.9 1 5.1 2.7C13.2 2 15.1 1 17.1 1 20.4 1 23 3.7 23 7.1c0 4.5-4 8.4-11 13.9z" fill="currentColor" />
  </svg>
);

/**
 * Full-screen envelope. Tapping it breaks the seal, opens the flap, slides the
 * letter out and zooms it to fill the screen, revealing the card underneath.
 */
export default function Envelope({ onOpenStart, onOpened }) {
  const root = useRef(null);
  const btn = useRef(null);
  const alpona = useRef(null);
  const idle = useRef(null);
  const opened = useRef(false);
  const { groom, bride, groomInitial, brideInitial } = card.couple;

  // faint alpona behind the envelope
  useEffect(() => {
    const c = alpona.current;
    const paint = () => drawAlpona(c, 'rgba(243,213,143,.13)');
    paint();
    const ro = new ResizeObserver(paint);
    ro.observe(c);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add('locked');
    btn.current?.focus({ preventScroll: true });
    return () => html.classList.remove('locked');
  }, []);

  const { contextSafe } = useGSAP(
    () => {
      idle.current = gsap
        .timeline({ repeat: -1, yoyo: true })
        .to(btn.current, { y: -8 * K, rotation: -0.6 * K, duration: 2.2, ease: 'sine.inOut' });
      gsap.to('.env-seal', { scale: 1.06, duration: 0.9, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      gsap.from('.env-alpona', { autoAlpha: 0, scale: 0.8, duration: 1.6 * T, ease: 'power2.out' });
      gsap.from(['.env-praja', '.env-top', '.env-stage', '.env-to', '.env-hint'], {
        autoAlpha: 0,
        y: 24 * K,
        stagger: 0.12,
        duration: 0.9 * T,
        ease: 'power3.out',
      });
      gsap.from('.env-prop.l', { xPercent: -140, duration: 1.1 * T, ease: 'power3.out', delay: 0.3 });
      gsap.from('.env-prop.r', { xPercent: 140, duration: 1.1 * T, ease: 'power3.out', delay: 0.3 });
    },
    { scope: root }
  );

  const open = contextSafe(() => {
    if (opened.current) return;
    opened.current = true;
    onOpenStart?.(); // music must start inside the tap, or browsers block it
    idle.current?.kill();
    gsap.killTweensOf(root.current.querySelector('.env-seal'));

    const letter = root.current.querySelector('.env-letter');
    const rect = () => letter.getBoundingClientRect();

    gsap
      .timeline({ defaults: { ease: 'power2.inOut' }, onComplete: onOpened })
      .to(['.env-praja', '.env-top', '.env-to', '.env-hint', '.env-prop', '.env-alpona'], { autoAlpha: 0, y: 12, duration: 0.4 * T })
      .to(btn.current, { y: 0, rotation: 0, duration: 0.3 }, '<')
      .to('.env-seal', { scale: 1.2, duration: 0.18 })
      .to('.env-seal', { scale: 0, rotation: -140, autoAlpha: 0, duration: 0.45 * T, ease: 'back.in(2)' })
      .to('.env-paan.l svg', { x: -40, y: -30, rotation: -25, autoAlpha: 0, duration: 0.5 * T }, '<')
      .to('.env-paan.r svg', { x: 40, y: -30, rotation: 25, autoAlpha: 0, duration: 0.5 * T }, '<')
      .to('.env-flap', { rotateX: 180, duration: 0.9 * T }, '-=0.1')
      .set('.env-flap', { zIndex: 1 }, '-=0.45')
      .to(letter, { yPercent: -58, duration: 0.9 * T, ease: 'power3.out' })
      .set(letter, { zIndex: 9 })
      .to(
        ['.env-back', '.env-front', '.env-flap'],
        { y: () => window.innerHeight, rotation: 5, autoAlpha: 0, duration: 0.9 * T, ease: 'power2.in' },
        '+=0.15'
      )
      .to(
        letter,
        {
          x: () => window.innerWidth / 2 - (rect().left + rect().width / 2),
          y: () => window.innerHeight / 2 - (rect().top + rect().height / 2),
          scale: () => Math.max(window.innerWidth / rect().width, window.innerHeight / rect().height) * 1.08,
          duration: 1.1 * T,
          ease: 'power3.inOut',
        },
        '<'
      )
      .to('.env-letter-in', { autoAlpha: 0, duration: 0.35 }, '<0.15')
      .to('.env-bg', { autoAlpha: 0, duration: 0.5 }, '<0.4')
      .to(letter, { autoAlpha: 0, duration: 0.5 });
  });

  return (
    <div className="env-screen" ref={root} role="dialog" aria-modal="true" aria-label={`${groom} ও ${bride}র বিয়ের নিমন্ত্রণ খাম`}>
      <div className="env-bg" />
      <canvas className="env-alpona" ref={alpona} aria-hidden="true" />
      <Prajapati className="env-praja" />
      <p className="env-top">{card.mantra}</p>

      <div className="env-stage">
        <button type="button" className="env" ref={btn} onClick={open} aria-label="খামটি খুলুন">
          <span className="env-back" />
          <span className="env-letter">
            <span className="env-letter-in">
              <span className="el-small">{card.hero.title}</span>
              <span className="el-names">
                {groom} <small>ও</small> {bride}
              </span>
            </span>
          </span>
          <span className="env-front" />
          <span className="env-flap" />
          {/* the bow is only a positioning box; GSAP animates its children */}
          <span className="env-bow">
            <span className="env-paan l">
              <PaanLeaf />
            </span>
            <span className="env-paan r">
              <PaanLeaf />
            </span>
            <span className="env-seal">
              <span>{groomInitial}</span>
              <span className="seal-heart">
                <Heart />
              </span>
              <span>{brideInitial}</span>
            </span>
          </span>
        </button>
      </div>

      <p className="env-to">
        {groom} <span>ও</span> {bride}
      </p>
      <p className="env-hint">
        <span className="pulse-dot" aria-hidden="true" />
        খামটি খুলতে ছুঁয়ে দিন
      </p>

      <span className="env-prop l" aria-hidden="true">
        <Kalash />
      </span>
      <span className="env-prop r" aria-hidden="true">
        <Shankha />
      </span>
    </div>
  );
}
