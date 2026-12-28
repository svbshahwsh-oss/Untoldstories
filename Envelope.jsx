import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function Envelope({ onOpened }) {
  // idle -> opening -> emerging -> transitioning
  const [phase, setPhase] = useState('idle');
  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleOpen = () => {
    if (phase !== 'idle') return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onOpened();
      return;
    }

    setPhase('opening');

    const t1 = window.setTimeout(() => setPhase('emerging'), 680);
    const t2 = window.setTimeout(() => setPhase('transitioning'), 1750);
    const t3 = window.setTimeout(() => onOpened(), 2380);

    timersRef.current = [t1, t2, t3];
  };

  const sceneClass = [
    'envelope-scene',
    phase === 'opening' ? 'envelope-scene--opening' : '',
    phase === 'emerging' ? 'envelope-scene--emerging' : '',
    phase === 'transitioning' ? 'envelope-scene--transitioning' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <motion.section
      className="envelope-stage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(6px)' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Interactive sealed envelope"
    >
      <motion.div
        className="envelope-caption"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: phase === 'transitioning' ? 0 : 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="eyebrow">II · Sealed for you</span>
        <h2 className="envelope-caption__title">Before you read, take a breath.</h2>
        <p className="envelope-caption__hint">Every word inside is exactly as it was written.</p>
      </motion.div>

      <motion.button
        type="button"
        className={sceneClass}
        onClick={handleOpen}
        aria-label="Break the gold seal and open the letter envelope"
        aria-busy={phase !== 'idle'}
        initial={{ opacity: 0, y: 26, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.25, duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="envelope-shadow" aria-hidden="true" />
        <div className="envelope-3d" aria-hidden="true">
          <div className="envelope-back" />

          <div className="envelope-letter">
            <span className="envelope-letter__eyebrow">The Unsent Chapter</span>
            <span className="envelope-letter__title">The Letter</span>
            <span className="envelope-letter__rule" />
            <div className="envelope-letter__preview-lines">
              <span />
              <span />
              <span />
            </div>
          </div>

          <div className="envelope-front" />
          <div className="envelope-front-bottom" />

          <div className="envelope-flap">
            <div className="envelope-flap__outer" />
            <div className="envelope-flap__inner" />
          </div>

          <div className="wax-seal">
            <span className="wax-seal__monogram">U</span>
          </div>
        </div>
      </motion.button>

      <motion.p
        className={`envelope-cta-hint ${phase === 'idle' ? 'envelope-cta-pulse' : ''}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: phase === 'idle' ? 0.9 : 0 }}
        transition={{ delay: 0.7, duration: 0.7 }}
      >
        {phase === 'idle' ? 'Tap the seal to break it open' : 'Opening the chapter...'}
      </motion.p>
    </motion.section>
  );
}
