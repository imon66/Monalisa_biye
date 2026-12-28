import { useRef } from 'react';
import { gsap, useGSAP, RM, T } from '../lib/gsap';
import { Prajapati } from './art/Art';

/*
 * Ambient layer: a fixed overlay above the sections that never catches a tap.
 * Prajapati, the butterfly god of Bengali weddings, drift across the screen on long
 * curving flights, and gold sparks rise and twinkle like fairy lights at a biye-bari.
 * GSAP's MotionPath plugin smooths each flight into a curve; only transform and
 * opacity animate, so it stays smooth on phones.
 */

const wide = typeof window !== 'undefined' && window.innerWidth >= 900;
const FLYERS = RM ? 2 : wide ? 5 : 3;
const SPARKS = RM ? 8 : wide ? 26 : 14;
// a size and wingbeat for each butterfly, so no two fly alike
const LOOKS = [
  { w: 44, beat: 0.3 },
  { w: 34, beat: 0.26 },
  { w: 40, beat: 0.34 },
  { w: 30, beat: 0.24 },
  { w: 38, beat: 0.29 },
];

// a flight from one side of the screen to the other, through two random waypoints
function flightPath() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const ltr = Math.random() < 0.5;
  const [from, to] = ltr ? [-70, w + 70] : [w + 70, -70];
  const r = gsap.utils.random;
  const along = (t) => from + (to - from) * t + r(-w * 0.12, w * 0.12);
  return [
    { x: from, y: r(h * 0.15, h * 0.85) },
    { x: along(0.33), y: r(h * 0.1, h * 0.9) },
    { x: along(0.66), y: r(h * 0.1, h * 0.9) },
    { x: to, y: r(h * 0.15, h * 0.85) },
  ];
}

export default function Ambient() {
  const root = useRef(null);

  useGSAP(
    () => {
      const r = gsap.utils.random;

      gsap.utils.toArray('.amb-bf').forEach((el, i) => {
        gsap.set(el, { x: -120, y: -120 });
        const fly = () =>
          gsap.to(el, {
            motionPath: { path: flightPath(), curviness: 1.3, autoRotate: 90 },
            duration: r(17, 27) * T,
            ease: 'sine.inOut',
            delay: r(1.5, 7),
            onComplete: fly,
          });
        gsap.delayedCall(1 + i * 4, fly);
        // a little rise and dip on every wingbeat
        gsap.to(el.firstElementChild, { y: 5, duration: 0.42, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: i * 0.1 });
      });

      gsap.utils.toArray('.amb-spark').forEach((el) => {
        const d = r(7, 11) * T;
        gsap
          .timeline({ repeat: -1, repeatRefresh: true, delay: r(0, 8) })
          .fromTo(
            el,
            {
              x: () => r(0, window.innerWidth),
              y: () => r(window.innerHeight * 0.25, window.innerHeight),
              scale: () => r(0.5, 1.3),
            },
            { y: `-=${r(90, 160)}`, x: '+=random(-40, 40)', duration: d, ease: 'none' }
          )
          // twinkles twice on the way up
          .fromTo(el, { opacity: 0 }, { keyframes: { opacity: [0, 0.95, 0.35, 0.9, 0] }, duration: d, ease: 'none' }, 0);
      });
    },
    { scope: root }
  );

  return (
    <div className="ambient" ref={root} aria-hidden="true">
      {Array.from({ length: SPARKS }, (_, i) => (
        <span key={`s${i}`} className="amb-spark" />
      ))}
      {LOOKS.slice(0, FLYERS).map((l, i) => (
        <span key={`b${i}`} className="amb-bf" style={{ width: l.w, '--beat': `${l.beat}s` }}>
          <Prajapati />
        </span>
      ))}
    </div>
  );
}
