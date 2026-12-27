import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';

export default function MusicButton({ playing, onToggle }) {
  const ref = useRef(null);
  useGSAP(() => {
    gsap.from(ref.current, { scale: 0, rotation: -90, duration: 0.7, ease: 'back.out(2)' });
  });
  return (
    <button
      ref={ref}
      type="button"
      className={`music-btn ${playing ? 'is-on' : ''}`}
      aria-pressed={playing}
      aria-label={playing ? 'গান বন্ধ করুন' : 'গান চালু করুন'}
      onClick={onToggle}
    >
      <span className="bars" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
    </button>
  );
}
