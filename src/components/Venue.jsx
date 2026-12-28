import { useRef, useState } from 'react';
import { gsap, useGSAP, K, T, finePointer } from '../lib/gsap';
import { card } from '../data/card';
import { TrainIcon, BusIcon, WalkIcon, MapPinIcon, CopyIcon, PhoneIcon, AltaFoot } from './art/Art';
import { SectionHead } from './Common';
import RouteMap from './RouteMap';
import { Lettered } from './Lettering';

const MODE_ICON = { train: TrainIcon, bus: BusIcon, walk: WalkIcon };

export default function Venue() {
  const root = useRef(null);
  const mapRef = useRef(null);
  const { venue } = card;
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      gsap.set('.map-card', { transformPerspective: 900 });
      gsap.fromTo(
        '.route',
        { strokeDasharray: 1, strokeDashoffset: 1 },
        { strokeDashoffset: 0, ease: 'none', stagger: 0.3, scrollTrigger: { trigger: '.map-card', start: 'top 80%', end: 'center 45%', scrub: 1 } }
      );
      gsap.from('.walk', { autoAlpha: 0, duration: 0.8, stagger: 0.2, scrollTrigger: { trigger: '.map-card', start: 'top 50%' } });
      gsap.from('.pin', { y: -70, autoAlpha: 0, duration: 1 * T, ease: 'bounce.out', scrollTrigger: { trigger: '.map-card', start: 'top 60%' } });
      gsap.from('.map-card', {
        rotationX: 18 * K, y: 50 * K, autoAlpha: 0, duration: 1.2 * T, ease: 'power3.out',
        scrollTrigger: { trigger: '.map-card', start: 'top 88%' },
      });
      gsap.from('.alta-step', {
        autoAlpha: 0, scale: 0.5, stagger: 0.22, duration: 0.5, ease: 'back.out(2.5)',
        scrollTrigger: { trigger: '.alta-trail', start: 'top 88%' },
      });
      gsap.from('.venue-info > *:not(.alta-trail)', {
        y: 30 * K, autoAlpha: 0, stagger: 0.1, duration: 0.9 * T, ease: 'power3.out',
        scrollTrigger: { trigger: '.venue-info', start: 'top 82%' },
      });
      gsap.from('.route-card', {
        y: 40 * K, autoAlpha: 0, stagger: 0.15, duration: 0.9 * T, ease: 'power3.out',
        scrollTrigger: { trigger: '.routes', start: 'top 85%' },
      });

      // subtle 3D tilt that follows the mouse (desktop only)
      if (finePointer && mapRef.current) {
        const map = mapRef.current;
        const rx = gsap.quickTo(map, 'rotationX', { duration: 0.5, ease: 'power3' });
        const ry = gsap.quickTo(map, 'rotationY', { duration: 0.5, ease: 'power3' });
        const move = (e) => {
          const r = map.getBoundingClientRect();
          ry(((e.clientX - r.left) / r.width - 0.5) * 10 * K);
          rx(-((e.clientY - r.top) / r.height - 0.5) * 10 * K);
        };
        const leave = () => {
          rx(0);
          ry(0);
        };
        map.addEventListener('pointermove', move);
        map.addEventListener('pointerleave', leave);
        return () => {
          map.removeEventListener('pointermove', move);
          map.removeEventListener('pointerleave', leave);
        };
      }
      return undefined;
    },
    { scope: root }
  );

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(venue.copyText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="venue paper scallop" id="venue" ref={root}>
      <div className="wrap venue-grid">
        <div className="venue-info">
          <SectionHead eyebrow={venue.eyebrow} title={venue.title} />
          {/* the bride's alta footprints, walking into her new home */}
          <div className="alta-trail" aria-hidden="true">
            {Array.from({ length: 6 }, (_, i) => (
              <span key={i} className={`alta-step ${i % 2 ? 'r' : 'l'}`}>
                <AltaFoot />
              </span>
            ))}
          </div>
          <address className="venue-address">
            {venue.lines.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </address>
          <div className="btn-row">
            <a className="btn primary" href={venue.mapUrl} target="_blank" rel="noopener noreferrer">
              <MapPinIcon className="btn-ic" />
              ম্যাপে পথ দেখুন
            </a>
            <button type="button" className="btn ghost" onClick={copyAddress} aria-live="polite">
              <CopyIcon className="btn-ic" />
              {copied ? 'ঠিকানা কপি হয়েছে' : 'ঠিকানা কপি করুন'}
            </button>
            {venue.phone && (
              <a className="btn ghost" href={`tel:${venue.phone}`}>
                <PhoneIcon className="btn-ic" />
                ফোন করুন
              </a>
            )}
          </div>
        </div>

        <a className="map-card" ref={mapRef} href={venue.mapUrl} target="_blank" rel="noopener noreferrer" aria-label="গুগল ম্যাপে বিয়েবাড়ির পথ খুলুন">
          <RouteMap />
          <span className="map-cta">গুগল ম্যাপে খুলুন ↗</span>
        </a>

        <div className="routes">
          <Lettered as="h3" className="routes-title" text={venue.routesTitle} />
          {venue.routes.map((r) => {
            const Icon = MODE_ICON[r.mode] || WalkIcon;
            return (
              <div className={`route-card ${r.mode}`} key={r.title}>
                <span className="route-ic">
                  <Icon />
                </span>
                <div>
                  <h4>{r.title}</h4>
                  <p>{r.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
