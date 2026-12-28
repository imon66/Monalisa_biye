import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, K, T } from '../lib/gsap';
import { usePetals } from '../lib/petals';
import { flowerShower } from '../lib/flowerShower';
import { card } from '../data/card';
import { ShankhaPolaIcon, SindoorIcon, AlponaBand, RajanigandhaMala } from './art/Art';
import ToniLights from './ToniLights';
import { SplitText } from './Common';
import { Lettered } from './Lettering';
import { srcSetOf } from '../lib/img';

export default function Closing() {
  const root = useRef(null);
  const petals = useRef(null);
  const { closing } = card;
  usePetals(petals, 30);

  useGSAP(
    () => {
      gsap.fromTo('.arch img', { scale: 1.35 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.arch', start: 'top bottom', end: 'bottom 40%', scrub: true } });
      gsap.from('.arch', {
        clipPath: 'inset(100% 0 0 0 round 999px 999px 10px 10px)', duration: 1.4 * T, ease: 'power3.inOut',
        scrollTrigger: { trigger: '.arch', start: 'top 80%' },
      });
      gsap.from('.close-prop.l', {
        xPercent: -80, autoAlpha: 0, rotation: -15 * K, duration: 1.1 * T, ease: 'back.out(1.4)',
        scrollTrigger: { trigger: '.arch', start: 'top 55%' },
      });
      gsap.from('.close-prop.r', {
        xPercent: 80, autoAlpha: 0, rotation: 15 * K, duration: 1.1 * T, ease: 'back.out(1.4)',
        scrollTrigger: { trigger: '.arch', start: 'top 55%' },
      });
      gsap.from('.closing-quote .w > span', {
        opacity: 0.1, y: 22 * K, rotation: 4 * K, stagger: 0.06, ease: 'none',
        scrollTrigger: { trigger: '.closing-quote', start: 'top 95%', end: 'bottom 80%', scrub: 1 },
      });
      gsap.from('.sign', {
        autoAlpha: 0, y: 30 * K, duration: 1 * T, ease: 'power3.out',
        scrollTrigger: { trigger: '.sign', start: 'top 95%' },
      });
      // the finale: flowers rain down once as the guest reaches the blessing
      ScrollTrigger.create({ trigger: '.closing-quote', start: 'top 70%', once: true, onEnter: flowerShower });
    },
    { scope: root }
  );

  return (
    <section className="closing deep scallop has-lights" id="closing" ref={root}>
      <ToniLights className="sec-lights" />
      <canvas className="petals" ref={petals} aria-hidden="true" />
      <div className="wrap closing-inner">
        <div className="arch-wrap">
          <span className="mala l" aria-hidden="true">
            <RajanigandhaMala />
          </span>
          <span className="mala r" aria-hidden="true">
            <RajanigandhaMala />
          </span>
          <span className="close-prop l" aria-hidden="true">
            <ShankhaPolaIcon />
          </span>
          <div className="arch-frame">
            <div className="arch">
              <img
                src={closing.photo.src}
                srcSet={srcSetOf(closing.photo)}
                sizes="(max-width: 480px) 74vw, 360px"
                alt={closing.photo.alt}
                width={closing.photo.w}
                height={closing.photo.h}
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
          <span className="close-prop r" aria-hidden="true">
            <SindoorIcon />
          </span>
        </div>

        <p className="eyebrow">{closing.eyebrow}</p>
        <SplitText as="blockquote" text={closing.quote} className="closing-quote" />
        <p className="sign">
          {closing.signPre}
          <Lettered as="strong" text={closing.sign} tone="gold" />
        </p>
      </div>
      <AlponaBand className="foot-alpona" color="#d4a04a" />
      <footer className="foot">
        {closing.footer.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </footer>
    </section>
  );
}
