import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from './lib/gsap';
import { useMusic } from './lib/useMusic';
import { usePetalTrail } from './lib/petalTrail';
import { useTapBurst } from './lib/tapBurst';
import { card } from './data/card';
import Envelope from './components/Envelope';
import MusicButton from './components/MusicButton';
import QuickNav from './components/QuickNav';
import Hero from './components/Hero';
import Families from './components/Families';
import DateReveal from './components/DateReveal';
import Letter from './components/Letter';
import Events from './components/Events';
import Gallery from './components/Gallery';
import Venue from './components/Venue';
import KolkataScene from './components/KolkataScene';
import Closing from './components/Closing';
import { LetteringDefs } from './components/Lettering';
import Ambient from './components/Ambient';

export default function App() {
  const [opened, setOpened] = useState(false);
  const music = useMusic(card.music);
  const progress = useRef(null);
  usePetalTrail();
  useTapBurst();

  useEffect(() => {
    document.title = card.pageTitle;
  }, []);

  // reading progress bar across the top
  useGSAP(() => {
    gsap.to(progress.current, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
  });

  // trigger positions depend on fonts and images; recompute once they are in
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    if (document.fonts) document.fonts.ready.then(refresh);
    window.addEventListener('load', refresh);
    return () => window.removeEventListener('load', refresh);
  }, []);

  const handleOpened = useCallback(() => {
    setOpened(true);
  }, []);

  useEffect(() => {
    if (!opened) return;
    window.scrollTo(0, 0);
    ScrollTrigger.refresh();
  }, [opened]);

  return (
    <>
      <div className="progress" ref={progress} aria-hidden="true" />
      <LetteringDefs />
      {!opened && <Envelope onOpenStart={music.start} onOpened={handleOpened} />}
      {opened && music.available && <MusicButton playing={music.playing} onToggle={music.toggle} />}
      {opened && <QuickNav />}
      {opened && <Ambient />}
      <main inert={!opened}>
        <Hero started={opened} />
        <Families />
        <DateReveal />
        <Letter />
        <Events />
        <Gallery />
        <Venue />
        <KolkataScene />
        <Closing />
      </main>
    </>
  );
}
