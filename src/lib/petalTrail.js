import { useEffect } from 'react';
import { gsap, RM, K } from './gsap';

const COLOURS = ['#c1121f', '#ee7f00', '#d4a04a', '#e8455a', '#ffd447'];

/** Little petals that fall behind the finger / mouse pointer. */
export function usePetalTrail() {
  useEffect(() => {
    let last = 0;
    let live = 0;
    const onMove = (e) => {
      const now = performance.now();
      if (now - last < (RM ? 120 : 45) || live > 24) return;
      last = now;
      live++;
      const p = document.createElement('span');
      p.className = 'trail';
      p.style.background = COLOURS[(Math.random() * COLOURS.length) | 0];
      document.body.appendChild(p);
      gsap.set(p, { x: e.clientX - 5, y: e.clientY - 4, rotation: Math.random() * 360, scale: 0.6 + Math.random() * 0.7 });
      gsap.to(p, {
        x: '+=' + (Math.random() - 0.5) * 60 * K,
        y: '+=' + (40 + Math.random() * 60) * K,
        rotation: '+=' + (120 + Math.random() * 200),
        opacity: 0,
        duration: 1.1 + Math.random() * 0.6,
        ease: 'power1.in',
        onComplete() {
          p.remove();
          live--;
        },
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);
}
