import { useRef } from 'react';

/**
 * Architectural card container with cursor-tracking radial glow and optional subtle tilt.
 */
export function SpotlightCard({
  children,
  className = '',
  enableTilt = false,
  ...rest
}) {
  const ref = useRef(null);

  function handlePointerMove(e) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);

    if (!enableTilt) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -2.2;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 2.2;
    el.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  }

  function handlePointerLeave() {
    const el = ref.current;
    if (el && enableTilt) {
      el.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
    }
  }

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`surface-card rounded-xl ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
