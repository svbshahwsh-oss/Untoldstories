import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Check, Lock, Send } from 'lucide-react';

const FORMSPREE_ENDPOINT = (import.meta.env.VITE_FORMSPREE_ENDPOINT || '').trim();

export default function ReplyForm() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'submitting' || status === 'success') return;

    const trimmedMessage = message.trim();
    if (!trimmedMessage) {
      setStatus('error');
      setErrorMsg('Please write something before sending. Even a few honest words are enough.');
      return;
    }

    if (!FORMSPREE_ENDPOINT) {
      setStatus('error');
      setErrorMsg(
        'Private reply delivery is not configured yet. Please set VITE_FORMSPREE_ENDPOINT in your .env file (see README.md for setup instructions).'
      );
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim() || 'Anonymous',
          message: trimmedMessage,
          source: 'THE UNSENT CHAPTER',
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        let serverMessage = 'Could not deliver your reply right now. Please try again in a moment.';
        try {
          const data = await response.json();
          if (data && Array.isArray(data.errors) && data.errors[0]?.message) {
            serverMessage = data.errors[0].message;
          }
        } catch {
          // Use fallback error message
        }
        throw new Error(serverMessage);
      }

      setStatus('success');
      setName('');
      setMessage('');
    } catch (err) {
      setStatus('error');
      setErrorMsg(
        err instanceof Error && err.message
          ? err.message
          : 'Network error while sending your reply. Please check your connection and try again.'
      );
    }
  };

  return (
    <section
      id="reply"
      className="reply-section"
      aria-labelledby="reply-heading"
    >
      <div className="reply-container">
        <motion.div
          className="reply-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">V · Private Response</span>
          <h2 id="reply-heading" className="section-heading" style={{ marginTop: '0.65rem' }}>
            Your Side of the Story
          </h2>
          <div className="hairline-divider" aria-hidden="true" />
          <p className="reply-subtitle">Whatever you feel, your words deserve space too.</p>
        </motion.div>

        <motion.div
          className="reply-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        >
          {status === 'success' ? (
            <div className="reply-success" role="status">
              <div className="reply-success__icon" aria-hidden="true">
                <Check size={22} strokeWidth={1.6} />
              </div>
              <h3 className="reply-success__title">Received privately.</h3>
              <p className="reply-success__text">
                Thank you for writing back. Your words have been sent privately and will never be shown publicly on this page.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="reply-field">
                <label htmlFor="reply-name" className="reply-label">
                  Name <span>(optional)</span>
                </label>
                <input
                  id="reply-name"
                  name="name"
                  type="text"
                  className="reply-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Leave blank if you prefer"
                  autoComplete="off"
                  disabled={status === 'submitting'}
                />
              </div>

              <div className="reply-field">
                <label htmlFor="reply-message" className="reply-label">
                  Message
                </label>
                <textarea
                  id="reply-message"
                  name="message"
                  className="reply-textarea"
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (status === 'error') {
                      setStatus('idle');
                      setErrorMsg('');
                    }
                  }}
                  placeholder="Write whatever you want to say..."
                  required
                  disabled={status === 'submitting'}
                />
              </div>

              {status === 'error' && errorMsg && (
                <div className="reply-alert reply-alert--error" role="alert">
                  <AlertCircle size={17} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="reply-footer">
                <span className="reply-privacy">
                  <Lock size={13} aria-hidden="true" />
                  <span>Private — sent directly, never displayed publicly</span>
                </span>

                <button
                  type="submit"
                  className="btn-cinematic"
                  disabled={status === 'submitting'}
                >
                  <span>{status === 'submitting' ? 'Sending...' : 'Send Privately'}</span>
                  <Send size={14} strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
