import { useLayoutEffect, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';

export function ScrollExperience() {
  const location = useLocation();
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize smooth scroll engine
  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Phones/tablets already scroll smoothly with native momentum; running
    // Lenis there only adds a permanent animation loop and scroll jitter.
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReducedMotion || isTouch) return;

    const lenis = new Lenis({
      lerp: 0.1,
      prevent: (node) => Boolean(node.closest('dialog, .tt-dropdown, [data-lenis-prevent]')),
      smoothWheel: true,
      syncTouch: false,
    });
    lenisRef.current = lenis;
    (window as any).__lenis = lenis;

    let frameId = 0;
    const render = (time: number) => {
      lenis.raf(time);
      frameId = requestAnimationFrame(render);
    };

    frameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
      lenisRef.current = null;
      delete (window as any).__lenis;
    };
  }, []);

  // A lazy route can mount its anchor after the first navigation effect.
  useLayoutEffect(() => {
    if (location.hash) return;
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.key, location.hash]);

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    let frame = 0;
    const observer = new MutationObserver(findTarget);
    function findTarget() {
      const target = document.getElementById(id);
      if (!target) return;
      observer.disconnect();
      frame = requestAnimationFrame(() => {
        const header = document.querySelector('header')?.offsetHeight ?? 90;
        const top = target.getBoundingClientRect().top + window.scrollY - header - 8;
        const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (lenisRef.current && !reduced) {
          lenisRef.current.resize();
          lenisRef.current.scrollTo(top, { duration: 0.9, force: true });
        } else {
          window.scrollTo({ top, behavior: reduced ? 'instant' : 'smooth' });
        }
      });
    }
    observer.observe(document.getElementById('root')!, { childList: true, subtree: true });
    findTarget();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [location.key, location.hash]);

  return null;
}
