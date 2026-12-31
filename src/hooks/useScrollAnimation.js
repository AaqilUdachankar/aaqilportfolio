import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useReducedMotionPref() {
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mq.matches);
    const onChange = (e) => setPrefersReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return prefersReduced;
}

export function useGsapContext(scopeRef, setupFn, deps = []) {
  const prefersReduced = useReducedMotionPref();

  useEffect(() => {
    if (prefersReduced || !scopeRef.current) return undefined;
    const ctx = gsap.context(() => {
      setupFn(gsap, ScrollTrigger);
    }, scopeRef);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReduced, ...deps]);
}

export function useActiveSectionAndTheme(sectionIds) {
  const [activeSection, setActiveSection] = useState('hero');
  const [navTheme, setNavTheme] = useState('light');

  useEffect(() => {
    const handleScroll = () => {
      const probeY = 96;
      let currentId = 'hero';
      let currentTheme = 'light';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          currentId = id;
          currentTheme = el.dataset.navTheme || 'light';
          break;
        }
      }

      setActiveSection(currentId);
      setNavTheme(currentTheme);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [sectionIds]);

  return { activeSection, navTheme };
}
