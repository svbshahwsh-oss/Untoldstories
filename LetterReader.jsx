import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bookmark, X } from 'lucide-react';
import { ORIGINAL_LETTER } from '../data/originalLetter.js';

const STORAGE_KEY = 'the-unsent-chapter:reading-progress';

export default function LetterReader() {
  const sectionRef = useRef(null);
  const paperRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [savedProgress, setSavedProgress] = useState(null);
  const [showResumeToast, setShowResumeToast] = useState(false);

  // Restore saved reading progress if user previously paused mid-letter
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = Number(raw);
      if (Number.isFinite(parsed) && parsed > 0.08 && parsed < 0.96) {
        setSavedProgress(parsed);
        setShowResumeToast(true);
      }
    } catch {
      // Ignore storage access errors in restricted browsers
    }
  }, []);

  // Track scroll progress inside the letter section and persist it
  useEffect(() => {
    let ticking = false;

    const updateProgress = () => {
      const paper = paperRef.current;
      if (!paper) return;

      const rect = paper.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const start = rect.top - viewportHeight * 0.35;
      const total = Math.max(rect.height - viewportHeight * 0.3, 1);
      const rawProgress = (-start) / total;
      const clamped = Math.min(1, Math.max(0, rawProgress));

      setProgress(clamped);

      if (clamped > 0.02) {
        try {
          window.localStorage.setItem(STORAGE_KEY, clamped.toFixed(4));
        } catch {
          // Ignore storage quota errors
        }
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(() => {
          updateProgress();
          ticking = false;
        });
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleResume = () => {
    const paper = paperRef.current;
    if (!paper || savedProgress === null) return;
    const rect = paper.getBoundingClientRect();
    const absoluteTop = rect.top + window.scrollY;
    const targetY = absoluteTop + rect.height * savedProgress - window.innerHeight * 0.25;
    window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
    setShowResumeToast(false);
  };

  const percent = Math.round(progress * 100);

  return (
    <section
      id="the-letter"
      ref={sectionRef}
      className="letter-section"
      aria-labelledby="letter-heading"
    >
      {/* Top gold reading progress hairline */}
      <div className="progress-rail" aria-hidden="true">
        <div
          className="progress-rail__fill"
          style={{ width: `${Math.max(0, Math.min(100, progress * 100))}%` }}
        />
      </div>

      <motion.div
        className="letter-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="eyebrow">III · Unedited &amp; Complete</span>
        <h2 id="letter-heading" className="section-heading" style={{ marginTop: '0.65rem' }}>
          THE LETTER
        </h2>
        <div className="hairline-divider" aria-hidden="true" />
        <div className="letter-meta-row">
          <span>Every word preserved</span>
          <span aria-hidden="true">·</span>
          <span>Original draft</span>
        </div>
      </motion.div>

      <motion.article
        ref={paperRef}
        className="letter-paper-wrapper"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Original personal letter"
      >
        <div className="letter-paper">
          <div className="letter-paper__content" data-testid="original-letter-text">
            {ORIGINAL_LETTER}
          </div>
        </div>
      </motion.article>

      {/* Subtle floating progress indicator */}
      <div className="reading-progress-pill" aria-live="polite" aria-label={`Reading progress ${percent} percent`}>
        <span className="reading-progress-pill__dot" aria-hidden="true" />
        <span>{percent}% read</span>
      </div>

      {/* Resume reading toast when returning mid-letter */}
      <AnimatePresence>
        {showResumeToast && savedProgress !== null && (
          <motion.div
            className="resume-toast"
            role="status"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <Bookmark size={14} color="#B99A6C" aria-hidden="true" />
            <span>Resume at {Math.round(savedProgress * 100)}%?</span>
            <button type="button" className="resume-toast__action" onClick={handleResume}>
              Continue
            </button>
            <button
              type="button"
              className="resume-toast__dismiss"
              onClick={() => setShowResumeToast(false)}
              aria-label="Dismiss resume notification"
            >
              <X size={14} aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
