import { useEffect } from 'react';
import { RM, K } from './gsap';

const KINDS = [
  ['#c1121f', '#ec5266'], // rose
  ['#ee7f00', '#ffc94a'], // marigold
  ['#fffaf0', '#efdcbc'], // jasmine
  ['#d4a04a', '#f3d58f'], // gold
];

/**
 * Falling petals painted on a <canvas>. Runs only while the canvas is on screen.
 */
export function usePetals(ref, count = 30) {
  useEffect(() => {
    const c = ref.current;
    if (!c) return undefined;
    const x = c.getContext('2d');
    let w = 0;
    let h = 0;
    let visible = false;
    let raf = 0;
    const p = [];

    const make = (anywhere) => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : -20,
      r: 4 + Math.random() * 6,
      vy: (0.35 + Math.random() * 0.8) * (RM ? 0.5 : 1),
      sw: Math.random() * 6.28,
      ss: 0.01 + Math.random() * 0.02,
      rot: Math.random() * 6.28,
      vr: (Math.random() - 0.5) * 0.05,
      c: KINDS[(Math.random() * KINDS.length) | 0],
    });

    const resize = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = Math.max(1, w * d);
      c.height = Math.max(1, h * d);
      x.setTransform(d, 0, 0, d, 0, 0);
      if (!p.length) for (let i = 0; i < count; i++) p.push(make(true));
    };

    const step = () => {
      if (!visible) {
        raf = 0;
        return;
      }
      x.clearRect(0, 0, w, h);
      for (const q of p) {
        q.y += q.vy;
        q.sw += q.ss;
        q.rot += q.vr;
        if (q.y > h + 20) Object.assign(q, make(false));
        x.save();
        x.translate(q.x + Math.sin(q.sw) * 18 * K, q.y);
        x.rotate(q.rot);
        const g = x.createLinearGradient(-q.r, 0, q.r, 0);
        g.addColorStop(0, q.c[0]);
        g.addColorStop(1, q.c[1]);
        x.fillStyle = g;
        x.globalAlpha = 0.85;
        x.beginPath();
        x.ellipse(0, 0, q.r, q.r * 0.55, 0, 0, Math.PI * 2);
        x.fill();
        x.restore();
      }
      raf = requestAnimationFrame(step);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(c);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(step);
    });
    io.observe(c);

    return () => {
      ro.disconnect();
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [ref, count]);
}
