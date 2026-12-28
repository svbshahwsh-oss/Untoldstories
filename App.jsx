import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import AmbientCanvas from './components/AmbientCanvas.jsx';
import CursorAura from './components/CursorAura.jsx';
import Intro from './components/Intro.jsx';
import Envelope from './components/Envelope.jsx';
import LetterReader from './components/LetterReader.jsx';
import MemoryTimeline from './components/MemoryTimeline.jsx';
import ReplyForm from './components/ReplyForm.jsx';
import Ending from './components/Ending.jsx';
import { ambientSound } from './utils/ambientAudio.js';

export default function App() {
  // Stages: 'intro' -> 'envelope' -> 'reading'
  const [stage, setStage] = useState('intro');
  const [soundOn, setSoundOn] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setNavScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    return () => {
      ambientSound.stop();
    };
  }, []);

  const handleToggleSound = async () => {
    const nextState = await ambientSound.toggle();
    setSoundOn(nextState);
  };

  const handleEnterEnvelope = () => {
    setStage('envelope');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleEnterReading = () => {
    setStage('reading');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleReplayIntro = () => {
    setStage('intro');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="app-root">
      {/* Persistent cinematic atmosphere */}
      <AmbientCanvas />
      <div className="vignette-layer" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />
      <CursorAura />

      {/* Minimal sticky navigation once inside the reading experience */}
      {stage === 'reading' && (
        <header className={`site-nav ${navScrolled ? 'site-nav--scrolled' : ''}`}>
          <button
            type="button"
            className="site-nav__brand"
            onClick={() => scrollToSection('the-letter')}
          >
            THE UNSENT CHAPTER
          </button>

          <nav className="site-nav__links" aria-label="Chapter sections">
            <button
              type="button"
              className="site-nav__link"
              onClick={() => scrollToSection('the-letter')}
            >
              Letter
            </button>
            <button
              type="button"
              className="site-nav__link site-nav__hide-xs"
              onClick={() => scrollToSection('fragments')}
            >
              Fragments
            </button>
            <button
              type="button"
              className="site-nav__link"
              onClick={() => scrollToSection('reply')}
            >
              Reply
            </button>
          </nav>
        </header>
      )}

      <main className="app-stage">
        <AnimatePresence mode="wait">
          {stage === 'intro' && (
            <Intro key="stage-intro" onOpen={handleEnterEnvelope} />
          )}

          {stage === 'envelope' && (
            <Envelope key="stage-envelope" onOpened={handleEnterReading} />
          )}

          {stage === 'reading' && (
            <motion.div
              key="stage-reading"
              className="reading-experience"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <LetterReader />
              <MemoryTimeline />
              <ReplyForm />
              <Ending onReplayIntro={handleReplayIntro} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Optional ambient sound toggle (off by default, never autoplays) */}
      <button
        type="button"
        className={`floating-sound-btn ${soundOn ? 'floating-sound-btn--on' : ''}`}
        onClick={handleToggleSound}
        aria-pressed={soundOn}
        aria-label={soundOn ? 'Mute ambient sound' : 'Play ambient sound'}
      >
        {soundOn ? (
          <Volume2 size={14} strokeWidth={1.6} aria-hidden="true" />
        ) : (
          <VolumeX size={14} strokeWidth={1.6} aria-hidden="true" />
        )}
        <span className="floating-sound-btn__label">{soundOn ? 'Sound On' : 'Sound Off'}</span>
      </button>
    </div>
  );
}
