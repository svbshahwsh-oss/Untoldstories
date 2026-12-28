import React, { useEffect, useRef, useState } from 'react';

export default function CursorAura() {
  const auraRef = useRef(null);
  const dotRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    let rafId = null;
    const target = { x: -200, y: -200 };
    const auraPos = { x: -200, y: -200 };

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

      const el = e.target;
      const isClickable =
        el &&
        typeof el.closest === 'function' &&
        Boolean(el.closest('button, a, input, textarea, [role="button"]'));
      setInteractive(isClickable);
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      auraPos.x += (target.x - auraPos.x) * 0.1;
      auraPos.y += (target.y - auraPos.y) * 0.1;
      if (auraRef.current) {
        auraRef.current.style.transform = `translate3d(${auraPos.x}px, ${auraPos.y}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div
        ref={auraRef}
        className="cursor-aura"
        aria-hidden="true"
        style={{ opacity: visible ? 1 : 0 }}
      />
      <div
        ref={dotRef}
        className={`cursor-dot ${interactive ? 'cursor-dot--active' : ''}`}
        aria-hidden="true"
        style={{ opacity: visible ? 1 : 0 }}
      />
    </>
  );
}
