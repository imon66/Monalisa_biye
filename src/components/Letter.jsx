import { useRef } from 'react';
import { gsap, useGSAP, K, T } from '../lib/gsap';
import { card } from '../data/card';
import { KolaPataSpray } from './art/Art';
import { SectionHead, SplitText } from './Common';
import { srcSetOf } from '../lib/img';

export default function Letter() {
  const root = useRef(null);
  const { letter } = card;

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      // the prints start stacked and spread apart as you scroll
      gsap.set('.polaroid', { xPercent: -50, yPercent: -50, x: 0, y: 0 });
      const fan = { trigger: '.photo-fan', start: 'top 92%', end: 'top 40%', scrub: 1 };
      gsap.fromTo('.p1', { x: '-8%', rotation: 3 }, { x: '-56%', rotation: -5 * K, ease: 'power1.out', scrollTrigger: fan });
      gsap.fromTo('.p2', { x: '8%', y: -4, rotation: -3 }, { x: '56%', y: 8, rotation: 5 * K, ease: 'power1.out', scrollTrigger: { ...fan } });

      q('.letter-text .split').forEach((p) => {
        gsap.from(p.querySelectorAll('.w > span'), {
          opacity: 0.12, y: 14 * K, filter: 'blur(3px)', stagger: 0.05, ease: 'none',
          scrollTrigger: { trigger: p, start: 'top 85%', end: 'bottom 60%', scrub: 1 },
        });
      });
      gsap.from('.invite-ribbon', {
        clipPath: 'polygon(50% 0, 50% 0, 50% 50%, 50% 100%, 50% 100%, 50% 50%)',
        duration: 1 * T, ease: 'power3.inOut',
        scrollTrigger: { trigger: '.invite-ribbon', start: 'top 90%' },
      });
      const deco = { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true };
      gsap.to('.deco-l', { yPercent: -30 * K, ease: 'none', scrollTrigger: deco });
      gsap.to('.deco-r', { yPercent: 30 * K, ease: 'none', scrollTrigger: { ...deco } });
    },
    { scope: root }
  );

  return (
    <section className="letter paper scallop" id="letter" ref={root}>
      <span className="kola-spray deco deco-r ls-r" aria-hidden="true">
        <KolaPataSpray />
      </span>
      <span className="kola-spray deco deco-l ls-l" aria-hidden="true">
        <KolaPataSpray />
      </span>
      <div className="wrap letter-inner">
        <div className="photo-fan">
          {letter.polaroids.map((p, i) => (
            <figure key={p.caption} className={`polaroid p${i + 1}`}>
              <span className="tape" aria-hidden="true" />
              <img
                src={p.photo.src}
                srcSet={srcSetOf(p.photo)}
                sizes="(max-width: 880px) 44vw, 240px"
                alt={p.photo.alt}
                width={p.photo.w}
                height={p.photo.h}
                loading="lazy"
                decoding="async"
              />
              <figcaption>{p.caption}</figcaption>
            </figure>
          ))}
        </div>

        <div className="letter-text">
          <SectionHead eyebrow={letter.eyebrow} title={letter.title} />
          {letter.paragraphs.map((t) => (
            <SplitText key={t} text={t} className="letter-p" />
          ))}
          <p className="invite-ribbon">{letter.ribbon}</p>
        </div>
      </div>
    </section>
  );
}
