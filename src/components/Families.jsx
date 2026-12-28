import { useRef } from 'react';
import { gsap, useGSAP, K } from '../lib/gsap';
import { card } from '../data/card';
import { Knot, Topor, Mukut, Kalka, KalkaBand } from './art/Art';
import { SectionHead } from './Common';
import { srcSetOf } from '../lib/img';
import ToniLights from './ToniLights';

function FamCard({ person, side }) {
  const rows = person.details.filter((r) => r.v && r.v.trim());
  const { photo } = person;
  return (
    <article className={`fam-card ${side}`}>
      <div className="portrait">
        <img
          src={photo.src}
          srcSet={srcSetOf(photo)}
          sizes="(max-width: 460px) 86vw, 380px"
          alt={photo.alt}
          width={photo.w}
          height={photo.h}
          loading="lazy"
          decoding="async"
        />
        <span className="shutter l" aria-hidden="true" />
        <span className="shutter r" aria-hidden="true" />
      </div>
      <div className="fam-body">
        <span className="fam-crown" aria-hidden="true">
          {side === 'groom' ? <Topor /> : <Mukut />}
        </span>
        <p className="fam-tag">{person.label}</p>
        <h3 className="fam-name">{person.name}</h3>
        {rows.length > 0 && (
          <dl className="fam-details">
            {rows.map((r) => (
              <div key={r.k}>
                <dt>{r.k}:</dt>
                <dd>{r.v}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      <span className="card-kalka l" aria-hidden="true">
        <Kalka fill="#d4a04a" line="#fffaf0" />
      </span>
      <span className="card-kalka r" aria-hidden="true">
        <Kalka fill="#d4a04a" line="#fffaf0" />
      </span>
    </article>
  );
}

export default function Families() {
  const root = useRef(null);
  const { families } = card;

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      gsap.from('.fam-card.groom', {
        xPercent: -28 * K, rotation: -7 * K, autoAlpha: 0, ease: 'power2.out',
        scrollTrigger: { trigger: '.fam-card.groom', start: 'top 92%', end: 'top 50%', scrub: 1 },
      });
      gsap.from('.fam-card.bride', {
        xPercent: 28 * K, rotation: 7 * K, autoAlpha: 0, ease: 'power2.out',
        scrollTrigger: { trigger: '.fam-card.bride', start: 'top 92%', end: 'top 50%', scrub: 1 },
      });
      // khorkhori shutters swing open as each arch window scrolls into view
      q('.portrait').forEach((win) => {
        gsap
          .timeline({ scrollTrigger: { trigger: win, start: 'top 78%', end: 'center 45%', scrub: 1 } })
          .to(win.querySelector('.shutter.l'), { rotationY: -112, ease: 'power2.inOut' }, 0)
          .to(win.querySelector('.shutter.r'), { rotationY: 112, ease: 'power2.inOut' }, 0)
          .fromTo(win.querySelector('img'), { scale: 1.18 }, { scale: 1, ease: 'none' }, 0);
      });
      gsap.fromTo(
        '.knot path',
        { strokeDashoffset: 1 },
        { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.knot-wrap', start: 'top 88%', end: 'bottom 45%', scrub: 1 } }
      );
      gsap.from('.blessing', {
        y: 60 * K, rotation: -8 * K, autoAlpha: 0, duration: 1, ease: 'back.out(1.4)',
        scrollTrigger: { trigger: '.blessing', start: 'top 88%' },
      });
      gsap.from('.knot-label', {
        autoAlpha: 0, scale: 0.6, duration: 0.8, ease: 'back.out(2)',
        scrollTrigger: { trigger: '.knot-wrap', start: 'top 70%' },
      });
    },
    { scope: root }
  );

  return (
    <section className="families maroon scallop has-lights" id="families" ref={root}>
      <ToniLights className="sec-lights" />
      <div className="wrap">
        <SectionHead eyebrow={families.eyebrow} title={families.title} tone="gold" />
        <div className="fam-grid">
          <FamCard person={families.groom} side="groom" />
          <div className="knot-wrap">
            <Knot className="knot" />
            <span className="knot-label">{families.knot}</span>
          </div>
          <FamCard person={families.bride} side="bride" />
        </div>
        {families.blessing && (
          <figure className="blessing">
            <span className="tape" aria-hidden="true" />
            <img
              src={families.blessing.photo.src}
              srcSet={srcSetOf(families.blessing.photo)}
              sizes="(max-width: 460px) 88vw, 420px"
              alt={families.blessing.photo.alt}
              width={families.blessing.photo.w}
              height={families.blessing.photo.h}
              loading="eager"
              decoding="async"
            />
            <figcaption>
              <strong>{families.blessing.title}</strong>
              <span>{families.blessing.line}</span>
            </figcaption>
          </figure>
        )}
      </div>
      <KalkaBand className="sec-band" color="#d4a04a" dot="#4e0912" />
    </section>
  );
}
