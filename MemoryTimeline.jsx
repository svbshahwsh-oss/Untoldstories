import React from 'react';
import { motion } from 'framer-motion';
import { TIMELINE_FRAGMENTS } from '../data/timelineData.js';

export default function MemoryTimeline() {
  return (
    <section
      id="fragments"
      className="timeline-section"
      aria-labelledby="timeline-heading"
    >
      <motion.div
        className="timeline-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="eyebrow">IV · Drawn Only From These Words</span>
        <h2 id="timeline-heading" className="section-heading" style={{ marginTop: '0.65rem' }}>
          Fragments of a Story
        </h2>
        <div className="hairline-divider" aria-hidden="true" />
        <p className="timeline-subtitle">
          Quiet markers, dates, and turning points mentioned inside the letter — nothing added, nothing invented.
        </p>
      </motion.div>

      <div className="timeline-track" role="list">
        <div className="timeline-spine" aria-hidden="true" />

        {TIMELINE_FRAGMENTS.map((item, index) => {
          const side = index % 2 === 0 ? 'left' : 'right';
          return (
            <motion.div
              key={item.id}
              role="listitem"
              className={`timeline-item timeline-item--${side}`}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.85,
                delay: 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <span className="timeline-dot" aria-hidden="true" />
              <div className="timeline-card">
                <div className="timeline-card__marker">{item.marker}</div>
                <h3 className="timeline-card__title">{item.title}</h3>
                <p className="timeline-card__quote">{item.quote}</p>
                <p className="timeline-card__desc">{item.description}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
