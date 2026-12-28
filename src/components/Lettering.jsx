import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, useGSAP, T } from '../lib/gsap';

/** Gradients and filters shared by every piece of lettering; rendered once in App. */
export function LetteringDefs() {
  const shine = useRef(null);

  // a band of light sweeps across all the lettering at once, then rests for a few seconds;
  // nothing repaints while it rests
  useGSAP(() => {
    gsap.fromTo(
      shine.current,
      { attr: { gradientTransform: 'translate(-1.2 0)' } },
      { attr: { gradientTransform: 'translate(1.2 0)' }, duration: 1.8 * T, ease: 'sine.inOut', repeat: -1, repeatDelay: 5 }
    );
  });

  return (
    <svg className="defs" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient ref={shine} id="lt-shine" x1="0" y1="0" x2="1" y2=".6">
          <stop offset=".38" stopColor="#fff8e1" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff8e1" stopOpacity=".7" />
          <stop offset=".62" stopColor="#fff8e1" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="lt-red" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9342f" />
          <stop offset=".5" stopColor="#b0151d" />
          <stop offset="1" stopColor="#7a0b12" />
        </linearGradient>
        <linearGradient id="lt-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fce9a4" />
          <stop offset=".35" stopColor="#eab24b" />
          <stop offset=".7" stopColor="#c27a1f" />
          <stop offset="1" stopColor="#e7ae48" />
        </linearGradient>
        {/* soft shadow under the lettering, so it sits raised off the paper */}
        <filter id="lt-lift" x="-8%" y="-12%" width="116%" height="136%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="2.4" />
          <feOffset dy="3" result="b" />
          <feFlood floodColor="#5a0b0b" floodOpacity=".28" />
          <feComposite in2="b" operator="in" />
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        {/* fine dark streaks inside the red letters, like a dry brush; the region is a little
            larger than the glyphs so the thickening stroke is not clipped */}
        <filter id="lt-brush" x="-3%" y="-8%" width="106%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency=".9 .045" numOctaves="1" seed="7" />
          <feColorMatrix type="matrix" values="0 0 0 0 .3  0 0 0 0 0  0 0 0 0 .03  1.4 0 0 0 -.55" />
          <feComposite in2="SourceAlpha" operator="in" result="s" />
          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="s" />
          </feMerge>
        </filter>
      </defs>
    </svg>
  );
}

/* One word of lettering: a gold copy nudged down-right shows as a thin gilt edge,
   the stroke on the top copy thickens the font into a brush-pen weight, and a last
   copy on top carries the passing shine.
   Font and anchor are set here, not in CSS, so a heading measures the same text it shows. */
const TEXT_ATTRS = { fontFamily: "'Tiro Bangla', serif", textAnchor: 'middle', strokeLinejoin: 'round' };

export function Word({ x, y, size, bold, edge, fill, edgeColor, filter, textRef, children }) {
  return (
    <>
      <text {...TEXT_ATTRS} x={x + 0.5} y={y + 0.8} fontSize={size} fill={edgeColor} stroke={edgeColor} strokeWidth={bold + edge}>
        {children}
      </text>
      <text {...TEXT_ATTRS} ref={textRef} x={x} y={y} fontSize={size} fill={fill} stroke={fill} strokeWidth={bold} filter={filter}>
        {children}
      </text>
      <text {...TEXT_ATTRS} x={x} y={y} fontSize={size} fill="url(#lt-shine)" stroke="url(#lt-shine)" strokeWidth={bold}>
        {children}
      </text>
    </>
  );
}

/* A calligraphic swash: a tapered body (filled) that ends in a fine curl (stroked). */
export function Swash({ body, curl, width, fill, edgeColor }) {
  return (
    <>
      <g transform="translate(.5 .8)" fill={edgeColor} stroke={edgeColor}>
        <path d={body} strokeWidth="1.2" strokeLinejoin="round" />
        <path d={curl} fill="none" strokeWidth={width + 1.2} strokeLinecap="round" />
      </g>
      <path d={body} fill={fill} />
      <path d={curl} fill="none" stroke={fill} strokeWidth={width} strokeLinecap="round" />
    </>
  );
}

const PAINT = {
  red: { fill: 'url(#lt-red)', edge: '#e3ad4f', filter: 'url(#lt-brush)' },
  gold: { fill: 'url(#lt-gold)', edge: '#9a5f14' },
};

// swash off the left end of the matra, for a 100-unit font on a baseline at 0; the right end mirrors it
const END_BODY = 'M6 -62 C-12 -64.5 -28 -62 -38 -50 C-27 -57 -12 -57.5 6 -53Z';
const END_CURL = 'M-37.5 -50.5 C-45 -42 -42 -31 -33 -33 C-26 -34.5 -27 -43 -33.5 -41.5';

/**
 * A heading set like the hero lettering: red with dry-brush streaks (or gold on the dark
 * sections), a gilt edge, a soft lift and a swash off each end of the matra. The text is
 * measured once the font is in, so the drawing hugs it, and it writes itself in from left
 * to right the first time it scrolls into view.
 */
export function Lettered({ as: Tag = 'h2', text, tone = 'red', className = '' }) {
  const root = useRef(null);
  const face = useRef(null);
  const [span, setSpan] = useState(null); // left edge and width of the text, in SVG units

  useLayoutEffect(() => {
    let live = true;
    const measure = () => {
      if (!live || !face.current) return;
      const b = face.current.getBBox();
      if (b.width) setSpan((s) => (s && s[0] === b.x && s[1] === b.width ? s : [b.x, b.width]));
    };
    measure();
    // measure again whenever a web font arrives, since the fallback font has other widths
    const fonts = document.fonts;
    fonts?.load('100px "Tiro Bangla"', text).then(measure, measure);
    fonts?.addEventListener('loadingdone', measure);
    return () => {
      live = false;
      fonts?.removeEventListener('loadingdone', measure);
    };
  }, [text]);

  useGSAP(
    () => {
      gsap.fromTo(
        root.current,
        { '--reveal': 0 },
        { '--reveal': 1, duration: 1.5 * T, ease: 'power1.inOut', scrollTrigger: { trigger: root.current, start: 'top 90%' } }
      );
    },
    { scope: root }
  );

  const p = PAINT[tone];
  const [x0, w] = span || [-text.length * 24, text.length * 48];
  const box = [x0 - 50, -98, w + 100, 136];
  return (
    <Tag className={`lettered ${className}`} ref={root}>
      <svg viewBox={box.join(' ')} style={{ '--ar': box[2] / box[3] }} role="img" aria-label={text}>
        <g filter="url(#lt-lift)">
          <g transform={`translate(${x0} 0)`}>
            <Swash body={END_BODY} curl={END_CURL} width={2.4} fill={p.fill} edgeColor={p.edge} />
          </g>
          <g transform={`translate(${x0 + w} 0) scale(-1 1)`}>
            <Swash body={END_BODY} curl={END_CURL} width={2.4} fill={p.fill} edgeColor={p.edge} />
          </g>
          <Word x={0} y={0} size={100} bold={2.6} edge={2.2} fill={p.fill} edgeColor={p.edge} filter={p.filter} textRef={face}>
            {text}
          </Word>
        </g>
      </svg>
    </Tag>
  );
}
