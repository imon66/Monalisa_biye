import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from './gsap';

const VOLUME = 0.55; // soft, about half

/**
 * Background music that starts when the envelope is opened.
 * Uses a Web Audio gain node so the fade also works on iPhones,
 * where audio.volume is ignored. If the file is missing, `available` turns false.
 */
export function useMusic(file) {
  const src = file ? import.meta.env.BASE_URL + file : '';
  const audio = useRef(null);
  const actx = useRef(null);
  const gain = useRef(null);
  const want = useRef(true);
  const started = useRef(false);
  const [available, setAvailable] = useState(Boolean(src));
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!src) return undefined;
    const a = new Audio();
    a.loop = true;
    a.preload = 'auto';
    const onError = () => {
      setAvailable(false);
      setPlaying(false);
    };
    a.addEventListener('error', onError);
    a.src = src;
    audio.current = a;
    return () => {
      a.removeEventListener('error', onError);
      a.pause();
      audio.current = null;
    };
  }, [src]);

  const fadeTo = useCallback((v, secs) => {
    const a = audio.current;
    if (!a) return;
    if (gain.current && actx.current) {
      const g = gain.current.gain;
      const now = actx.current.currentTime;
      g.cancelScheduledValues(now);
      g.setValueAtTime(g.value, now);
      g.linearRampToValueAtTime(v, now + secs);
    } else {
      gsap.to(a, { volume: v, duration: secs, ease: 'sine.inOut' });
    }
  }, []);

  const setupGain = useCallback(() => {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC || gain.current || !audio.current) return;
    try {
      const c = new AC();
      const g = c.createGain();
      g.gain.value = 0;
      c.createMediaElementSource(audio.current).connect(g).connect(c.destination);
      actx.current = c;
      gain.current = g;
    } catch {
      gain.current = null;
    }
  }, []);

  const play = useCallback(() => {
    const a = audio.current;
    if (!a) return;
    if (actx.current && actx.current.state === 'suspended') actx.current.resume();
    if (!gain.current) a.volume = 0;
    const p = a.play();
    if (p && p.catch) p.catch(() => setPlaying(false));
    fadeTo(VOLUME, 2.5);
    setPlaying(true);
  }, [fadeTo]);

  const pause = useCallback(() => {
    fadeTo(0, 0.6);
    setTimeout(() => {
      if (!want.current) audio.current?.pause();
    }, 650);
    setPlaying(false);
  }, [fadeTo]);

  /** Call inside the tap that opens the envelope, or browsers block playback. */
  const start = useCallback(() => {
    if (!audio.current) return;
    started.current = true;
    setupGain();
    if (want.current) play();
  }, [play, setupGain]);

  const toggle = useCallback(() => {
    want.current = !want.current;
    if (want.current) play();
    else pause();
  }, [play, pause]);

  // pause when the guest leaves the tab, resume when they come back
  useEffect(() => {
    const onVis = () => {
      if (!started.current || !want.current || !audio.current) return;
      if (document.hidden) audio.current.pause();
      else play();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [play]);

  return { available, playing, start, toggle };
}
