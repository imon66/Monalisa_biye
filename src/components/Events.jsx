import { Fragment, useRef } from 'react';
import { gsap, useGSAP, K } from '../lib/gsap';
import { bn } from '../lib/bn';
import { card } from '../data/card';
import { AgniIcon, ThaliIcon, Kalka, KalkaBand, MarigoldSwag, JodaMach } from './art/Art';
import { SectionHead } from './Common';
import { Lettered } from './Lettering';

const ICONS = { agni: AgniIcon, thali: ThaliIcon };

export default function Events() {
  const root = useRef(null);
  const { events } = card;

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      // --p drives scaleY on phones (vertical thread) and scaleX on wide screens
      gsap.fromTo(
        '.thread i',
        { '--p': 0 },
        { '--p': 1, ease: 'none', scrollTrigger: { trigger: '.ev-list', start: 'top 75%', end: 'bottom 60%', scrub: 1 } }
      );
      gsap.from('.ev-joint svg', {
        scale: 0.2, rotation: -120, autoAlpha: 0, duration: 1, ease: 'back.out(1.8)',
        scrollTrigger: { trigger: '.ev-joint', start: 'top 85%' },
      });
      q('.ev-card').forEach((c, i) => {
        gsap.from(c, {
          y: 70 * K, rotation: (i % 2 ? 5 : -5) * K, scale: 0.9, autoAlpha: 0, ease: 'power2.out',
          scrollTrigger: { trigger: c, start: 'top 95%', end: 'top 55%', scrub: 1 },
        });
        gsap.from(c.querySelector('.ev-icon svg'), {
          scale: 0.5, rotation: -20 * K, ease: 'back.out(2)',
          scrollTrigger: { trigger: c, start: 'top 85%', end: 'top 50%', scrub: 1 },
        });
      });
    },
    { scope: root }
  );

  return (
    <section className="schedule maroon scallop has-swag" id="schedule" ref={root}>
      <MarigoldSwag className="sec-swag" />
      <div className="wrap">
        <SectionHead eyebrow={events.eyebrow} title={events.title} tone="gold" />
        <div className="ev-list">
          <span className="thread" aria-hidden="true">
            <i />
          </span>
          {events.list.map((e, i) => {
            const Icon = ICONS[e.icon] || AgniIcon;
            return (
              <Fragment key={e.title}>
              {i === 1 && (
                <div className="ev-joint" aria-hidden="true">
                  <JodaMach />
                </div>
              )}
              <article className="ev-card">
                <span className="ev-num" aria-hidden="true">
                  {bn(i + 1)}
                </span>
                <div className="ev-icon">
                  <Icon />
                </div>
                <Lettered as="h3" className="ev-title" text={e.title} />
                <p className="ev-date">{e.date}</p>
                <p className="ev-meta">
                  <span>{e.english}</span>
                  <span className="dot" aria-hidden="true">·</span>
                  <span>{e.weekday}</span>
                </p>
                {e.time && <p className="ev-time">{e.time}</p>}
                {e.place && <p className="ev-place">{e.place}</p>}
                <span className="card-kalka l" aria-hidden="true">
                  <Kalka fill="#d4a04a" line="#fffaf0" />
                </span>
                <span className="card-kalka r" aria-hidden="true">
                  <Kalka fill="#d4a04a" line="#fffaf0" />
                </span>
              </article>
              </Fragment>
            );
          })}
        </div>
      </div>
      <KalkaBand className="sec-band" color="#d4a04a" dot="#4e0912" />
    </section>
  );
}
