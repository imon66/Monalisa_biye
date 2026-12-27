import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, K, T } from '../lib/gsap';
import { drawAlpona } from '../lib/alpona';
import { bn2 } from '../lib/bn';
import { card } from '../data/card';
import { Diya, KalkaBand } from './art/Art';
import { SectionHead } from './Common';

// paan leaf outline in 0..1 box units; the same shape clips the card and is drawn on the cover
const LEAF = 'M.5,.13 C.4,.015 .06,0 .035,.33 C.01,.6 .3,.8 .5,1 C.7,.8 .99,.6 .965,.33 C.94,0 .6,.015 .5,.13Z';
const DONE_AT = 0.25; // share of the whole box; the leaf fills ~65% of it, so this is ~40% of the leaf

function paintCover(cover, box) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = box.clientWidth;
  const H = box.clientHeight;
  if (!W || !H) return;
  cover.width = W * dpr;
  cover.height = H * dpr;
  // willReadFrequently: the cleared share is sampled with getImageData while scratching
  const x = cover.getContext('2d', { willReadFrequently: true });
  x.setTransform(dpr, 0, 0, dpr, 0, 0);
  x.globalCompositeOperation = 'source-over';

  const g = x.createRadialGradient(W * 0.4, H * 0.32, 10, W * 0.5, H * 0.5, Math.max(W, H) * 0.7);
  g.addColorStop(0, '#4c9a3c');
  g.addColorStop(0.55, '#1f5f2c');
  g.addColorStop(1, '#0f3818');
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);

  // veins
  x.strokeStyle = 'rgba(190,232,150,.38)';
  x.lineCap = 'round';
  x.lineWidth = 2.4;
  x.beginPath();
  x.moveTo(W * 0.5, H * 0.13);
  x.quadraticCurveTo(W * 0.53, H * 0.55, W * 0.5, H * 0.98);
  x.stroke();
  x.lineWidth = 1.2;
  for (let i = 0; i < 4; i++) {
    const y0 = H * (0.24 + i * 0.15);
    const y1 = H * (0.26 + i * 0.17);
    [-1, 1].forEach((sd) => {
      x.beginPath();
      x.moveTo(W * 0.505, y0);
      x.quadraticCurveTo(W * (0.5 + sd * 0.2), y0 - H * 0.03, W * (0.5 + sd * (0.42 - i * 0.08)), y1);
      x.stroke();
    });
  }

  // gold dotted outlines following the leaf
  const leaf = new Path2D(LEAF);
  [[0.9, 1.8], [0.78, 1.2]].forEach(([s, lw]) => {
    x.save();
    x.translate((W * (1 - s)) / 2, (H * (1 - s)) / 2 + H * 0.02);
    x.scale(W * s, H * s);
    x.lineWidth = lw / W;
    x.setLineDash([3 / W, 5 / W]);
    x.strokeStyle = '#e9c66c';
    x.stroke(leaf);
    x.restore();
  });
  x.setLineDash([]);

  // ring of little gold buds around the centre
  x.fillStyle = 'rgba(243,213,143,.9)';
  for (let k = 0; k < 14; k++) {
    const a = (k / 14) * Math.PI * 2;
    const cx = W * 0.5 + Math.cos(a) * W * 0.27;
    const cy = H * 0.43 + Math.sin(a) * H * 0.21;
    x.beginPath();
    x.ellipse(cx, cy, 3.2, 5.5, a + Math.PI / 2, 0, Math.PI * 2);
    x.fill();
  }

  // red sindoor disc with the "scratch here" words
  const r = W * 0.17;
  const cx = W * 0.5;
  const cy = H * 0.43;
  const rg = x.createRadialGradient(cx - r * 0.3, cy - r * 0.3, 2, cx, cy, r);
  rg.addColorStop(0, '#ef3a4c');
  rg.addColorStop(1, '#8f0b1a');
  x.fillStyle = rg;
  x.beginPath();
  x.arc(cx, cy, r, 0, Math.PI * 2);
  x.fill();
  x.setLineDash([2, 4]);
  x.strokeStyle = '#f3d58f';
  x.lineWidth = 1.6;
  x.beginPath();
  x.arc(cx, cy, r + 7, 0, Math.PI * 2);
  x.stroke();
  x.setLineDash([]);
  x.fillStyle = '#fff3d6';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.font = `${Math.round(W * 0.05)}px 'Hind Siliguri', sans-serif`;
  x.fillText('এখানে', cx, cy - W * 0.05);
  x.font = `${Math.round(W * 0.085)}px 'Galada', 'Tiro Bangla', serif`;
  x.fillText('ঘষুন', cx, cy + W * 0.03);

  // sheen
  const sh = x.createLinearGradient(0, 0, W, H);
  sh.addColorStop(0.25, 'rgba(255,255,255,0)');
  sh.addColorStop(0.42, 'rgba(255,255,255,.14)');
  sh.addColorStop(0.55, 'rgba(255,255,255,0)');
  x.fillStyle = sh;
  x.fillRect(0, 0, W, H);
}

function Countdown({ target, revealed, label, doneText }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const s = Math.max(0, Math.floor((target - now) / 1000));
  const parts = [
    [Math.floor(s / 86400), 'দিন'],
    [Math.floor((s % 86400) / 3600), 'ঘণ্টা'],
    [Math.floor((s % 3600) / 60), 'মিনিট'],
    [s % 60, 'সেকেন্ড'],
  ];
  return (
    <div className={`countdown ${revealed ? '' : 'is-hidden'}`} role="timer" aria-label={label}>
      <p className="cd-label">{s > 0 ? label : doneText}</p>
      <div className="cd-row">
        {parts.map(([v, unit]) => (
          <div className="cd" key={unit}>
            <span className="cd-num" key={revealed ? v : 'x'}>
              {bn2(v)}
            </span>
            <span className="cd-unit">{unit}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DateReveal() {
  const { date } = card;
  const root = useRef(null);
  const box = useRef(null);
  const cover = useRef(null);
  const alpona = useRef(null);
  const nudge = useRef(null);
  const s = useRef({ scratched: false, revealed: false, last: null, moves: 0 });
  const [revealed, setRevealed] = useState(false);
  const target = new Date(date.countdownTo).getTime();

  // alpona behind the leaf
  useEffect(() => {
    const c = alpona.current;
    const paint = () => drawAlpona(c, 'rgba(255,250,236,.7)');
    paint();
    const ro = new ResizeObserver(paint);
    ro.observe(c);
    return () => ro.disconnect();
  }, []);

  // paint the green cover once the fonts for its words are ready, and on resize
  useEffect(() => {
    const paint = () => {
      if (!s.current.scratched && !s.current.revealed) paintCover(cover.current, box.current);
    };
    const fontsReady = document.fonts
      ? Promise.all([document.fonts.load("40px 'Galada'"), document.fonts.load("20px 'Hind Siliguri'")]).catch(() => {})
      : Promise.resolve();
    fontsReady.then(paint);
    paint();
    const ro = new ResizeObserver(paint);
    ro.observe(box.current);
    return () => ro.disconnect();
  }, []);

  const { contextSafe } = useGSAP(
    () => {
      gsap.from('.scratch-wrap', {
        scale: 0.6, rotation: -14 * K, autoAlpha: 0, duration: 1.2 * T, ease: 'back.out(1.5)',
        scrollTrigger: { trigger: '.scratch-wrap', start: 'top 82%' },
      });
      gsap.from('.date-prop.l', {
        xPercent: -120, rotation: -10 * K, duration: 1.2 * T, ease: 'back.out(1.3)',
        scrollTrigger: { trigger: '.date-inner', start: 'top 55%' },
      });
      gsap.from('.date-prop.r', {
        xPercent: 120, rotation: 10 * K, duration: 1.2 * T, ease: 'back.out(1.3)',
        scrollTrigger: { trigger: '.date-inner', start: 'top 55%' },
      });
      nudge.current = gsap.to('.scratch-swing', {
        rotation: 3 * K, duration: 1.4, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 0%',
      });
    },
    { scope: root }
  );

  const burst = contextSafe(() => {
    const host = root.current;
    const hr = host.getBoundingClientRect();
    const sr = box.current.getBoundingClientRect();
    const ox = sr.left - hr.left + sr.width / 2;
    const oy = sr.top - hr.top + sr.height * 0.45;
    const colours = ['#c1121f', '#ee7f00', '#fffaf0', '#d4a04a', '#ffd447', '#e8455a'];
    for (let i = 0; i < 46; i++) {
      const el = document.createElement('span');
      el.className = 'confetti';
      const size = 6 + Math.random() * 8;
      Object.assign(el.style, { width: `${size}px`, height: `${size * 0.7}px`, background: colours[i % colours.length] });
      host.appendChild(el);
      const ang = Math.random() * Math.PI * 2;
      const dist = (90 + Math.random() * 190) * K;
      gsap
        .timeline({ onComplete: () => el.remove() })
        .set(el, { x: ox, y: oy, rotation: Math.random() * 360 })
        .to(el, {
          x: ox + Math.cos(ang) * dist,
          y: oy + Math.sin(ang) * dist * 0.7 - 80 * K,
          rotation: '+=' + (200 + Math.random() * 300),
          duration: 0.9,
          ease: 'power3.out',
        })
        .to(el, { y: '+=' + (180 + Math.random() * 160), opacity: 0, duration: 1.4, ease: 'power1.in' });
    }
  });

  const reveal = contextSafe(() => {
    if (s.current.revealed) return;
    s.current.revealed = true;
    nudge.current?.kill();
    gsap.to('.scratch-swing', { rotation: 0, duration: 0.4 });
    cover.current.style.pointerEvents = 'none';
    gsap.to(cover.current, { autoAlpha: 0, scale: 1.15, duration: 0.9, ease: 'power2.out' });
    gsap.from('.scratch-under > *', { y: 24 * K, autoAlpha: 0, scale: 0.8, stagger: 0.12, duration: 0.8, ease: 'back.out(2.2)', delay: 0.2 });
    setRevealed(true);
    burst();
  });

  /* ---- scratching ---- */
  const pointAt = (e) => {
    const r = cover.current.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  const scratchLine = (a, b) => {
    s.current.scratched = true;
    const c = cover.current.getContext('2d');
    c.globalCompositeOperation = 'destination-out';
    c.lineCap = c.lineJoin = 'round';
    c.lineWidth = Math.max(34, box.current.clientWidth * 0.13);
    c.beginPath();
    c.moveTo(a[0], a[1]);
    c.lineTo(b[0] + 0.01, b[1]);
    c.stroke();
  };
  const clearedShare = () => {
    const cv = cover.current;
    const data = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data;
    let clear = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 4 * 23) {
      total++;
      if (data[i] < 40) clear++;
    }
    return clear / total;
  };

  const onDown = (e) => {
    if (s.current.revealed) return;
    e.preventDefault();
    nudge.current?.pause();
    gsap.to(root.current.querySelector('.scratch-swing'), { rotation: 0, duration: 0.3 });
    cover.current.setPointerCapture(e.pointerId);
    s.current.last = pointAt(e);
    scratchLine(s.current.last, s.current.last);
  };
  const onMove = (e) => {
    if (!s.current.last || s.current.revealed) return;
    const p = pointAt(e);
    scratchLine(s.current.last, p);
    s.current.last = p;
    if (++s.current.moves % 8 === 0 && clearedShare() > DONE_AT) reveal();
  };
  const onUp = () => {
    s.current.last = null;
    if (!s.current.revealed && s.current.scratched && clearedShare() > DONE_AT) reveal();
  };

  return (
    <section className="date holud scallop" id="date" ref={root}>
      <svg className="defs" width="0" height="0" aria-hidden="true" focusable="false">
        <clipPath id="leafClip" clipPathUnits="objectBoundingBox">
          <path d={LEAF} />
        </clipPath>
      </svg>
      <canvas className="alpona-bg" ref={alpona} aria-hidden="true" />

      <div className="wrap date-inner">
        <SectionHead eyebrow={date.eyebrow} title={date.title} />
        <p className="date-hint">{date.hint}</p>

        <div className="scratch-wrap">
          <div className="scratch-swing">
            <svg className="stem" viewBox="0 0 40 40" aria-hidden="true">
              <path d="M20 40 C20 26 23 14 31 4" stroke="#2f6d28" strokeWidth="5" fill="none" strokeLinecap="round" />
            </svg>
            <div className="scratch" ref={box}>
              <div className="scratch-under">
                <span className="sd-day">{date.day}</span>
                <span className="sd-month">{date.month}</span>
                <span className="sd-week">{date.weekday}</span>
                <span className="sd-en">{date.english}</span>
                {date.lagna && <span className="sd-lagna">{date.lagna}</span>}
              </div>
              <canvas
                className="scratch-cover"
                ref={cover}
                role="img"
                aria-label="পান পাতাটি ঘষে বিয়ের তারিখ দেখুন"
                onPointerDown={onDown}
                onPointerMove={onMove}
                onPointerUp={onUp}
                onPointerCancel={onUp}
              />
            </div>
          </div>
        </div>

        <button type="button" className={`reveal-btn ${revealed ? 'gone' : ''}`} onClick={reveal} tabIndex={revealed ? -1 : 0}>
          {date.skip}
        </button>

        <Countdown target={target} revealed={revealed} label={date.countdownLabel} doneText={date.countdownDone} />
      </div>

      <span className="date-prop l" aria-hidden="true">
        <Diya />
      </span>
      <span className="date-prop r" aria-hidden="true">
        <Diya />
      </span>
      <KalkaBand className="sec-band" color="#c1121f" dot="#ffe39a" />
    </section>
  );
}
