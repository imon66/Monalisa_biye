import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { gsap, useGSAP, K } from '../lib/gsap';
import { bn } from '../lib/bn';
import { card } from '../data/card';
import { SectionHead } from './Common';
import { MarigoldSwag } from './art/Art';
import { srcSetOf } from '../lib/img';

function Lightbox({ photos, index, onClose, onStep }) {
  const closeBtn = useRef(null);
  const startX = useRef(null);
  const photo = photos[index];

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add('lb-open');
    closeBtn.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') onStep(1);
      else if (e.key === 'ArrowLeft') onStep(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      html.classList.remove('lb-open');
    };
  }, [onClose, onStep]);

  const onPointerDown = (e) => {
    startX.current = e.clientX;
  };
  const onPointerUp = (e) => {
    if (startX.current == null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 50) onStep(dx < 0 ? 1 : -1);
  };

  return createPortal(
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="ছবি বড় করে দেখা"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      <button type="button" className="lb-btn lb-close" ref={closeBtn} onClick={onClose} aria-label="বন্ধ করুন">
        ✕
      </button>
      <button type="button" className="lb-btn lb-prev" onClick={() => onStep(-1)} aria-label="আগের ছবি">
        ‹
      </button>
      <figure className="lb-figure">
        <img key={photo.src} src={photo.src} alt={photo.alt} width={photo.w} height={photo.h} draggable="false" />
        <figcaption>
          {photo.title && <strong>{photo.title}</strong>}
          {photo.line && <span>{photo.line}</span>}
          <small>
            {bn(index + 1)} / {bn(photos.length)}
          </small>
        </figcaption>
      </figure>
      <button type="button" className="lb-btn lb-next" onClick={() => onStep(1)} aria-label="পরের ছবি">
        ›
      </button>
    </div>,
    document.body
  );
}

export default function Gallery() {
  const root = useRef(null);
  const lastTile = useRef(null);
  const { gallery } = card;
  const [open, setOpen] = useState(null);

  useGSAP(
    () => {
      gsap.utils.toArray('.tile-card', root.current).forEach((t, i) => {
        gsap.from(t, {
          y: 60 * K, rotation: (i % 2 ? 3 : -3) * K, autoAlpha: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: t, start: 'top 92%' },
        });
      });
    },
    { scope: root }
  );

  const close = useCallback(() => {
    setOpen(null);
    lastTile.current?.focus({ preventScroll: true });
  }, []);
  const step = useCallback(
    (d) => setOpen((i) => (i == null ? i : (i + d + gallery.photos.length) % gallery.photos.length)),
    [gallery.photos.length]
  );

  return (
    <section className="gallery blush scallop has-swag" id="gallery" ref={root}>
      <MarigoldSwag className="sec-swag" />
      <div className="wrap">
        <SectionHead eyebrow={gallery.eyebrow} title={gallery.title} />
        <p className="gallery-hint">{gallery.hint}</p>
        <div className="photo-grid">
          {gallery.photos.map((p, i) => (
            <figure className={`tile-card ${p.wide ? 'wide' : ''}`} key={p.src + i}>
              <button
                type="button"
                className="tile"
                onClick={(e) => {
                  lastTile.current = e.currentTarget;
                  setOpen(i);
                }}
                aria-label={`${p.alt} — বড় করে দেখুন`}
              >
                <img
                  src={p.src}
                  srcSet={srcSetOf(p)}
                  sizes={p.wide ? '(max-width: 600px) 92vw, 980px' : '(max-width: 600px) 46vw, 320px'}
                  alt=""
                  width={p.w}
                  height={p.h}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: p.pos }}
                />
              </button>
              {(p.title || p.line) && (
                <figcaption className="tile-cap">
                  {p.title && <strong>{p.title}</strong>}
                  {p.line && <span>{p.line}</span>}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
      {open != null && <Lightbox photos={gallery.photos} index={open} onClose={close} onStep={step} />}
    </section>
  );
}
