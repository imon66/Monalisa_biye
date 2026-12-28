import { useEffect, useState } from 'react';
import { NavDateIcon, NavEventIcon, NavPhotoIcon, NavPinIcon } from './art/Art';

const ITEMS = [
  ['date', 'তারিখ', NavDateIcon],
  ['schedule', 'অনুষ্ঠান', NavEventIcon],
  ['gallery', 'ছবি', NavPhotoIcon],
  ['venue', 'ঠিকানা', NavPinIcon],
];

/**
 * Small bar at the bottom of the screen with one-tap jumps to the date, events,
 * photos and address. It slides in once the guest has scrolled past the hero.
 */
export default function QuickNav() {
  const [show, setShow] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const hero = document.getElementById('top');
    const heroIO = new IntersectionObserver(([e]) => setShow(!e.isIntersecting), { threshold: 0.12 });
    if (hero) heroIO.observe(hero);

    // highlight the item for the section in the middle of the screen
    const ids = new Set(ITEMS.map(([id]) => id));
    const secIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(ids.has(e.target.id) ? e.target.id : '');
        });
      },
      { rootMargin: '-48% 0px -48% 0px' }
    );
    document.querySelectorAll('main section[id]').forEach((s) => secIO.observe(s));

    return () => {
      heroIO.disconnect();
      secIO.disconnect();
    };
  }, []);

  // lets the music button lift itself above the bar while the bar is showing
  useEffect(() => {
    document.documentElement.classList.toggle('qn-on', show);
    return () => document.documentElement.classList.remove('qn-on');
  }, [show]);

  const go = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <nav className={`quick-nav ${show ? 'is-on' : ''}`} aria-label="দ্রুত যান" inert={!show}>
      {ITEMS.map(([id, label, Icon]) => (
        <a key={id} href={`#${id}`} onClick={go(id)} className={active === id ? 'is-active' : ''} aria-current={active === id ? 'location' : undefined}>
          <Icon className="qn-ic" />
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}
