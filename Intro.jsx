import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const SEQUENCE_STEPS = {
  FIRST_LINE: 0,
  SECOND_LINE: 1,
  TITLE_CARD: 2,
};

export default function Intro({ onOpen }) {
  const [step, setStep] = useState(SEQUENCE_STEPS.FIRST_LINE);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setStep(SEQUENCE_STEPS.TITLE_CARD);
      return undefined;
    }

    const t1 = window.setTimeout(() => setStep(SEQUENCE_STEPS.SECOND_LINE), 2800);
    const t2 = window.setTimeout(() => setStep(SEQUENCE_STEPS.TITLE_CARD), 5600);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  return (
    <motion.section
      className="intro-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, filter: 'blur(6px)' }}
      transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Cinematic introduction"
    >
      <div className="intro-spotlight" aria-hidden="true" />
      <div className="intro-top-meta">I · Prelude</div>

      <div className="intro-frame">
        <AnimatePresence mode="wait">
          {step === SEQUENCE_STEPS.FIRST_LINE && (
            <motion.p
              key="line-1"
              className="intro-line"
              initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            >
              Every story leaves something behind.
            </motion.p>
          )}

          {step === SEQUENCE_STEPS.SECOND_LINE && (
            <motion.p
              key="line-2"
              className="intro-line"
              initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            >
              Some words take longer to say.
            </motion.p>
          )}

          {step === SEQUENCE_STEPS.TITLE_CARD && (
            <motion.div
              key="title-card"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="eyebrow">A quiet archive</span>
              <h1 className="intro-title">THE UNSENT CHAPTER</h1>
              <div className="hairline-divider" aria-hidden="true" />
              <p className="intro-subtitle">A personal letter.</p>

              <motion.button
                type="button"
                className="btn-cinematic"
                onClick={onOpen}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                whileTap={{ scale: 0.98 }}
              >
                <span>OPEN THE CHAPTER</span>
                <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {step !== SEQUENCE_STEPS.TITLE_CARD && (
        <button
          type="button"
          className="btn-subtle intro-skip"
          onClick={() => setStep(SEQUENCE_STEPS.TITLE_CARD)}
        >
          Skip Intro
        </button>
      )}
    </motion.section>
  );
}
