import { gsap, RM, K, T } from './gsap';
import { FLOWERS } from './tapBurst';

/**
 * পুষ্পবৃষ্টি: a one-off shower of marigold, jasmine, jaba and rose petals over the
 * whole screen, the way flowers are thrown over the couple. Each flower sways as it
 * falls and is removed once it has landed.
 */
export function flowerShower() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const n = RM ? 12 : w >= 900 ? 60 : 36;
  const r = gsap.utils.random;

  for (let i = 0; i < n; i++) {
    const el = document.createElement('span');
    el.className = 'shower-flower';
    el.innerHTML = FLOWERS[i % FLOWERS.length];
    el.setAttribute('aria-hidden', 'true');
    document.body.appendChild(el);

    const fall = r(3.4, 5.6) * T;
    const sway = r(16, 44) * K;
    gsap.set(el, { x: r(-20, w), y: r(-140, -30), scale: r(0.7, 1.4), rotation: r(0, 360) });
    gsap
      .timeline({ delay: r(0, 2), onComplete: () => el.remove() })
      .to(el, { y: h + 40, duration: fall, ease: 'sine.in' }, 0)
      .to(el, { rotation: `+=${r(160, 420) * (Math.random() < 0.5 ? -1 : 1)}`, duration: fall, ease: 'none' }, 0)
      .fromTo(el.firstChild, { x: -sway }, { x: sway, duration: fall / 3, ease: 'sine.inOut', yoyo: true, repeat: 2 }, 0)
      .to(el, { opacity: 0, duration: 0.6 }, fall - 0.6);
  }
}
