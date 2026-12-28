import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, RotateCcw } from 'lucide-react';

export default function Ending({ onReplayIntro }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="ending-section" aria-label="Closing scene">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="eyebrow">VI · Epilogue</span>
        <div className="hairline-divider" aria-hidden="true" />

        <h2 className="ending-quote">Some beginnings deserve honesty.</h2>

        <motion.p
          className="ending-date-line"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ delay: 0.45, duration: 1.2 }}
        >
          31 December. One more page. One more possibility.
        </motion.p>

        <div className="ending-actions">
          <button type="button" className="btn-subtle" onClick={scrollToTop}>
            <ArrowUp size={13} aria-hidden="true" />
            <span>Back to the letter</span>
          </button>
          <button type="button" className="btn-subtle" onClick={onReplayIntro}>
            <RotateCcw size={13} aria-hidden="true" />
            <span>Replay from the beginning</span>
          </button>
        </div>

        <motion.p
          className="ending-footer-note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.55 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.9, duration: 1.6 }}
        >
          THE UNSENT CHAPTER
        </motion.p>
      </motion.div>
    </section>
  );
}
