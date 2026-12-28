import { useEffect } from 'react';
import { gsap, RM, K } from './gsap';

/*
 * Tap or click anywhere: a few butterflies flutter up and flowers burst out
 * (marigold, jasmine, red jaba, rose petal), then drift down and fade.
 *
 * Uses pointer events rather than `click`, because iPhone Safari does not send
 * click events from plain (non-button) areas. Drags and scrolls are ignored.
 */

const WINGS = [
  ['#ee7f00', '#ffc94a'],
  ['#e8455a', '#ffb3c1'],
  ['#3f7fd9', '#b9d3ff'],
  ['#c1121f', '#f3d58f'],
  ['#8e44c9', '#f1c0ff'],
  ['#1d8a5a', '#c9f2b0'],
];

const wing = (a, b) =>
  `<path d="M-1 -1 C-7 -16 -21 -15 -19 -4 C-18 2 -9 2 -1 0Z" fill="${a}"/>` +
  `<path d="M-1 1 C-9 2 -16 9 -11 14 C-7 17 -3 10 -1 2Z" fill="${b}"/>` +
  `<circle cx="-12" cy="-6" r="2.2" fill="#fff" opacity=".75"/>` +
  `<circle cx="-8" cy="8" r="1.4" fill="#fff" opacity=".6"/>`;

const butterfly = ([a, b]) =>
  `<svg viewBox="-22 -18 44 36" width="46" height="38" aria-hidden="true">` +
  `<g class="bf-wing">${wing(a, b)}</g>` +
  // mirrored in a wrapper: the CSS flap animation would override a transform on the wing itself
  `<g transform="scale(-1 1)"><g class="bf-wing">${wing(a, b)}</g></g>` +
  `<path d="M0 -8 L0 11" stroke="#3a0a10" stroke-width="2.2" stroke-linecap="round"/>` +
  `<path d="M0 -8 Q-3 -14 -6 -16 M0 -8 Q3 -14 6 -16" stroke="#3a0a10" stroke-width=".9" fill="none"/>` +
  `</svg>`;

const ring = (n, petal) => Array.from({ length: n }, (_, i) => petal((360 / n) * i)).join('');

export const FLOWERS = [
  // marigold (gada)
  `<svg viewBox="-12 -12 24 24" width="22" height="22">${ring(14, (a) => `<ellipse cx="0" cy="-7" rx="3" ry="5" fill="#ee7f00" transform="rotate(${a})"/>`)}${ring(10, (a) => `<ellipse cx="0" cy="-4.5" rx="2.4" ry="4" fill="#ffa62b" transform="rotate(${a + 18})"/>`)}<circle r="3" fill="#ffc94a"/></svg>`,
  // jasmine (beli)
  `<svg viewBox="-12 -12 24 24" width="20" height="20">${ring(5, (a) => `<ellipse cx="0" cy="-6" rx="3.6" ry="6" fill="#fffaf0" stroke="#e8d9bd" stroke-width=".6" transform="rotate(${a})"/>`)}<circle r="2.4" fill="#f7c844"/></svg>`,
  // red jaba (hibiscus)
  `<svg viewBox="-13 -13 26 26" width="24" height="24">${ring(5, (a) => `<path d="M0 0 C-6 -4 -7 -11 0 -12 C7 -11 6 -4 0 0Z" fill="#d61a2c" transform="rotate(${a})"/>`)}<path d="M0 0 L5 -9" stroke="#f7c844" stroke-width="1.4"/><circle cx="5" cy="-9" r="1.6" fill="#f7c844"/></svg>`,
  // rose petal
  `<svg viewBox="-10 -10 20 20" width="16" height="16"><path d="M0 8 C-9 2 -8 -8 -2 -7 C-1 -7 0 -5 0 -4 C0 -5 1 -7 2 -7 C8 -8 9 2 0 8Z" fill="#ec5266"/></svg>`,
];

const MAX_LIVE = 70;

export function useTapBurst() {
  useEffect(() => {
    let live = 0;
    const downs = new Map();

    const spawn = (cls, html) => {
      const el = document.createElement('span');
      el.className = cls;
      el.innerHTML = html;
      el.setAttribute('aria-hidden', 'true');
      document.body.appendChild(el);
      live++;
      return el;
    };
    const done = (el) => () => {
      el.remove();
      live--;
    };

    const burst = (x, y) => {
      if (live > MAX_LIVE) return;

      const ringEl = spawn('tap-ring', '');
      gsap
        .timeline({ onComplete: done(ringEl) })
        .set(ringEl, { x, y, scale: 0.2, opacity: 0.9 })
        .to(ringEl, { scale: 1.6, opacity: 0, duration: 0.6, ease: 'power2.out' });

      const nB = RM ? 1 : 2 + ((Math.random() * 2) | 0);
      for (let i = 0; i < nB; i++) {
        const el = spawn('bf', butterfly(WINGS[(Math.random() * WINGS.length) | 0]));
        const dir = Math.random() < 0.5 ? -1 : 1;
        const dx = dir * (50 + Math.random() * 150) * K;
        const dy = -(170 + Math.random() * 230) * K;
        const life = 2.6 + Math.random() * 1.2;
        const inner = el.firstChild;
        gsap.set(el, { x: x - 23, y: y - 19, scale: 0.25, rotation: dir * 18 });
        gsap.to(inner, { x: 14 * dir, duration: 0.45, repeat: Math.round(life / 0.45), yoyo: true, ease: 'sine.inOut' });
        gsap
          .timeline({ onComplete: done(el) })
          .to(el, { scale: 0.75 + Math.random() * 0.5, duration: 0.35, ease: 'back.out(3)' }, 0)
          .to(el, { x: `+=${dx}`, duration: life, ease: 'sine.inOut' }, 0)
          .to(el, { y: `+=${dy}`, duration: life, ease: 'power1.out' }, 0)
          .to(el, { rotation: -dir * 12, duration: 0.7, repeat: Math.round(life / 0.7), yoyo: true, ease: 'sine.inOut' }, 0)
          .to(el, { opacity: 0, duration: 0.8 }, life - 0.8);
      }

      const nF = RM ? 3 : 7;
      for (let i = 0; i < nF; i++) {
        const el = spawn('tap-flower', FLOWERS[i % FLOWERS.length]);
        const ang = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.4; // mostly upwards
        const dist = (45 + Math.random() * 95) * K;
        gsap
          .timeline({ onComplete: done(el) })
          .set(el, { x: x - 10, y: y - 10, scale: 0.2, rotation: Math.random() * 360 })
          .to(el, {
            x: `+=${Math.cos(ang) * dist}`,
            y: `+=${Math.sin(ang) * dist}`,
            scale: 0.7 + Math.random() * 0.6,
            rotation: '+=180',
            duration: 0.7,
            ease: 'power3.out',
          })
          .to(el, {
            x: `+=${(Math.random() - 0.5) * 50}`,
            y: `+=${(110 + Math.random() * 130) * K}`,
            rotation: '+=' + (120 + Math.random() * 200),
            opacity: 0,
            duration: 1.3 + Math.random() * 0.6,
            ease: 'power1.in',
          });
      }
    };

    const onDown = (e) => {
      if (e.button > 0) return;
      downs.set(e.pointerId, { x: e.clientX, y: e.clientY, t: performance.now() });
    };
    const onUp = (e) => {
      const d = downs.get(e.pointerId);
      downs.delete(e.pointerId);
      if (!d) return;
      if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 12 || performance.now() - d.t > 700) return;
      const t = e.target;
      if (t && t.closest && t.closest('.scratch-cover, .lightbox')) return;
      burst(e.clientX, e.clientY);
    };
    const onCancel = (e) => downs.delete(e.pointerId);

    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('pointercancel', onCancel, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onCancel);
    };
  }, []);
}
