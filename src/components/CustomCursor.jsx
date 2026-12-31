import { useEffect, useRef, useState } from 'react';
import { useReducedMotionPref } from '../hooks/useScrollAnimation';

export default function CustomCursor() {
  const prefersReduced = useReducedMotionPref();
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [cursorLabel, setCursorLabel] = useState('');
  const [isPointer, setIsPointer] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      document.body.classList.remove('has-custom-cursor');
      setEnabled(false);
      return undefined;
    }

    const fineQuery = window.matchMedia('(pointer: fine)');
    const updateEnabled = () => {
      const canUse = fineQuery.matches && window.innerWidth >= 1024;
      setEnabled(canUse);
      if (canUse) {
        document.body.classList.add('has-custom-cursor');
      } else {
        document.body.classList.remove('has-custom-cursor');
      }
    };

    updateEnabled();
    fineQuery.addEventListener('change', updateEnabled);
    window.addEventListener('resize', updateEnabled);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      fineQuery.removeEventListener('change', updateEnabled);
      window.removeEventListener('resize', updateEnabled);
    };
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled) return undefined;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = null;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      const target = e.target;
      const cursorEl = target?.closest?.('[data-cursor]');
      const interactiveEl = target?.closest?.('a, button, [role="button"], input, textarea');

      if (cursorEl) {
        setCursorLabel(cursorEl.getAttribute('data-cursor') || '');
        setIsPointer(true);
      } else {
        setCursorLabel('');
        setIsPointer(Boolean(interactiveEl));
      }
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);
    const onMouseLeave = () => setVisible(false);

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${
          isClicking ? 0.82 : 1
        })`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [enabled, isClicking]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[90] transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-200 ease-editorial ${
          cursorLabel
            ? 'h-16 w-16 border-ink bg-ink text-surface shadow-lg'
            : isClicking
              ? 'h-11 w-11 border-[#68C70A] bg-lime/35'
              : isPointer
                ? 'h-10 w-10 border-[#77D916] bg-lime/20'
                : 'h-7 w-7 border-ink/30 bg-transparent'
        }`}
      >
        {cursorLabel && (
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em]">
            {cursorLabel}
          </span>
        )}
      </div>

      <div
        ref={dotRef}
        className={`fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#68C70A] transition-opacity duration-200 ${
          cursorLabel ? 'opacity-0' : 'opacity-100'
        }`}
      />
    </div>
  );
}
