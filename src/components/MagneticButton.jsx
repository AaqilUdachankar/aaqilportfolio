import { useRef, useState } from 'react';
import { useReducedMotionPref } from '../hooks/useScrollAnimation';

export default function MagneticButton({
  children,
  className = '',
  strength = 0.28,
  as: Component = 'button',
  ...props
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const prefersReduced = useReducedMotionPref();

  const handleMouseMove = (e) => {
    if (prefersReduced) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: relX * strength, y: relY * strength });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <Component
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)'
            : 'transform 0.14s ease-out',
      }}
      className={className}
      {...props}
    >
      {children}
    </Component>
  );
}
