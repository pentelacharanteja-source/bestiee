import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { pick } from '../components/ui';
import '../styles/teddySurprise.css';

const TEDDY_IMG = `${import.meta.env.BASE_URL}images/blue-teddy.png`;

const FUNNY_MESSAGES = [
  'This teddy has more responsibilities than both of us.',
  'Warning: Extremely high levels of cuteness detected.',
  'Your teddy has officially been promoted to Chief Happiness Officer.',
  'Certified listener. Zero judgment. 100% fluffy vibes.',
  'Breaking news: This teddy refuses to pay rent.',
  'Scientifically proven to increase smiles by 400%.',
  'Side effects may include spontaneous giggling and extreme hugging.',
];

const HEART_BURST = [
  { x: -115, y: -110, r: -24, e: '💗', d: 0 },
  { x: 118, y: -102, r: 22, e: '💕', d: 0.04 },
  { x: -65, y: -150, r: -12, e: '💖', d: 0.08 },
  { x: 68, y: -146, r: 16, e: '💗', d: 0.05 },
  { x: -148, y: -35, r: -30, e: '💙', d: 0.06 },
  { x: 150, y: -28, r: 28, e: '💜', d: 0.03 },
  { x: 0, y: -172, r: 0, e: '✨', d: 0.09 },
  { x: -92, y: 40, r: -18, e: '💓', d: 0.1 },
  { x: 96, y: 44, r: 18, e: '💗', d: 0.07 },
];

const STAGE_FLOATS = [
  { cls: 'sf-1', e: '⭐', y: -12, dur: 3.4, del: 0 },
  { cls: 'sf-2', e: '💗', y: -14, dur: 3.1, del: 0.4 },
  { cls: 'sf-3', e: '✨', y: -10, dur: 3.8, del: 0.2 },
  { cls: 'sf-4', e: '💙', y: -12, dur: 3.5, del: 0.6 },
  { cls: 'sf-5', e: '🌸', y: -9, dur: 4.1, del: 0.1 },
  { cls: 'sf-6', e: '⭐', y: -11, dur: 3.6, del: 0.5 },
];

const TEDDY_SPARKLES = [
  { cls: 'ts-1', e: '✨', dur: 2.2, del: 0 },
  { cls: 'ts-2', e: '⭐', dur: 2.6, del: 0.4 },
  { cls: 'ts-3', e: '💗', dur: 2.8, del: 0.2 },
  { cls: 'ts-4', e: '✨', dur: 2.4, del: 0.7 },
  { cls: 'ts-5', e: '💙', dur: 3.0, del: 0.5 },
  { cls: 'ts-6', e: '🌸', dur: 2.7, del: 0.3 },
];

const firePastelConfetti = (count = 140) =>
  confetti({
    particleCount: count,
    spread: 85,
    origin: { y: 0.58 },
    colors: ['#FFD6E7', '#DCCBFF', '#FFF8ED', '#BDE0FE', '#A78BFA', '#FF9FBE'],
    disableForReducedMotion: true,
  });

export default function TeddySurprise() {
  const [stage, setStage] = useState('closed'); // 'closed' | 'opening' | 'opened'
  const [hugCount, setHugCount] = useState(0);
  const [funnyMsg, setFunnyMsg] = useState('');
  const [funnyKey, setFunnyKey] = useState(0);
  const [secretOpen, setSecretOpen] = useState(false);
  const [imgError, setImgError] = useState(false);
  const openTimer = useRef(null);
  const confettiTimer = useRef(null);

  useEffect(() => () => {
    clearTimeout(openTimer.current);
    clearTimeout(confettiTimer.current);
  }, []);

  const handleOpen = () => {
    if (stage !== 'closed') return;
    setStage('opening');
    firePastelConfetti(160);
    confettiTimer.current = setTimeout(() => firePastelConfetti(90), 220);
    openTimer.current = setTimeout(() => setStage('opened'), 680);
  };

  const handleHug = () => {
    setHugCount((c) => c + 1);
  };

  const handleFunny = () => {
    setFunnyMsg((prev) => pick(FUNNY_MESSAGES, prev));
    setFunnyKey((k) => k + 1);
  };

  const handleSecret = () => {
    if (!secretOpen) {
      firePastelConfetti(70);
    }
    setSecretOpen((open) => !open);
  };

  const handleReplay = () => {
    clearTimeout(openTimer.current);
    clearTimeout(confettiTimer.current);
    setStage('closed');
    setHugCount(0);
    setFunnyMsg('');
    setSecretOpen(false);
  };

  return (
    <section className="center teddy-surprise">
      <AnimatePresence mode="wait">
        {stage !== 'opened' ? (
          <motion.div
            key="closed-stage"
            className="teddy-reveal-wrap"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.32 }}
          >
            <h2>WAITTT... I HAVE A SURPRISE FOR YOU! 🎁</h2>
            <p className="teddy-hero-sub">Someone very cute is waiting to meet you.</p>

            <div className="gift-stage">
              <motion.div
                className="gift-glow"
                animate={
                  stage === 'opening'
                    ? { scale: [1, 1.55], opacity: [0.9, 0] }
                    : { scale: [0.95, 1.07, 0.95], opacity: [0.75, 1, 0.75] }
                }
                transition={
                  stage === 'opening'
                    ? { duration: 0.65, ease: 'easeOut' }
                    : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
                }
              />

              {STAGE_FLOATS.map((f) => (
                <motion.span
                  key={f.cls}
                  className={`stage-float ${f.cls}`}
                  aria-hidden="true"
                  animate={{ y: [0, f.y, 0], rotate: [0, 10, -8, 0], opacity: [0.75, 1, 0.75] }}
                  transition={{ duration: f.dur, delay: f.del, repeat: Infinity, ease: 'easeInOut' }}
                >
                  {f.e}
                </motion.span>
              ))}

              <AnimatePresence>
                {stage === 'opening' && (
                  <div className="burst-layer" aria-hidden="true">
                    {HEART_BURST.map((h, idx) => (
                      <motion.span
                        key={idx}
                        className="burst-heart"
                        initial={{ x: 0, y: 0, scale: 0.3, opacity: 1 }}
                        animate={{ x: h.x, y: h.y, scale: [0.3, 1.25, 0.95], rotate: h.r, opacity: [1, 1, 0] }}
                        transition={{ duration: 0.8, delay: h.d, ease: 'easeOut' }}
                      >
                        {h.e}
                      </motion.span>
                    ))}
                  </div>
                )}
              </AnimatePresence>

              <div className="gift-shadow" aria-hidden="true" />

              <motion.button
                type="button"
                className="gift-box-btn"
                onClick={handleOpen}
                aria-label="Open your surprise gift box"
                whileHover={stage === 'closed' ? { scale: 1.06, rotate: [-1.5, 1.5, -1, 0] } : undefined}
                whileTap={stage === 'closed' ? { scale: 0.94 } : undefined}
                animate={stage === 'closed' ? { y: [0, -8, 0] } : { scale: 1.04 }}
                transition={
                  stage === 'closed'
                    ? { y: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' } }
                    : { duration: 0.25 }
                }
              >
                <motion.div
                  className="gift-lid-wrap"
                  animate={
                    stage === 'opening'
                      ? { y: -150, x: 26, rotate: -28, opacity: 0 }
                      : { y: 0, x: 0, rotate: 0, opacity: 1 }
                  }
                  transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="gift-bow" aria-hidden="true">
                    <span className="gift-bow-loop left" />
                    <span className="gift-bow-loop right" />
                    <span className="gift-bow-knot" />
                  </div>
                  <div className="gift-lid" />
                </motion.div>
                <motion.div
                  className="gift-body"
                  animate={
                    stage === 'opening'
                      ? { scale: [1, 1.1, 0.78], opacity: [1, 1, 0] }
                      : { scale: 1, opacity: 1 }
                  }
                  transition={{ duration: 0.55, delay: stage === 'opening' ? 0.1 : 0 }}
                />
              </motion.button>
            </div>

            <motion.button
              type="button"
              className="btn open-cta"
              onClick={handleOpen}
              disabled={stage === 'opening'}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
            >
              {stage === 'opening' ? 'OPENING... ✨' : 'OPEN YOUR SURPRISE 💗'}
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="opened-stage"
            className="teddy-reveal-wrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35 }}
          >
            <div className="teddy-showcase">
              <motion.div
                className="teddy-halo"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: [1, 1.05, 1], opacity: 1 }}
                transition={{
                  scale: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
                  opacity: { duration: 0.55 },
                }}
              />

              {TEDDY_SPARKLES.map((s) => (
                <motion.span
                  key={s.cls}
                  className={`teddy-sparkle ${s.cls}`}
                  aria-hidden="true"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: [0.85, 1.25, 0.85], opacity: [0.55, 1, 0.55], rotate: [0, 14, -10, 0] }}
                  transition={{ duration: s.dur, delay: s.del, repeat: Infinity, ease: 'easeInOut' }}
                >
                  {s.e}
                </motion.span>
              ))}

              <AnimatePresence>
                {hugCount > 0 && (
                  <div key={`hug-burst-${hugCount}`} className="burst-layer" aria-hidden="true">
                    {HEART_BURST.map((h, idx) => (
                      <motion.span
                        key={idx}
                        className="burst-heart"
                        initial={{ x: 0, y: 10, scale: 0.25, opacity: 1 }}
                        animate={{ x: h.x, y: h.y, scale: [0.3, 1.25, 0.9], rotate: h.r, opacity: [1, 1, 0] }}
                        transition={{ duration: 0.95, delay: h.d, ease: 'easeOut' }}
                      >
                        {h.e}
                      </motion.span>
                    ))}
                  </div>
                )}
              </AnimatePresence>

              <motion.div
                className="teddy-img-card"
                initial={{ scale: 0.35, opacity: 0, y: 40 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 190, damping: 16 }}
              >
                <motion.div
                  key={`hug-anim-${hugCount}`}
                  animate={
                    hugCount > 0
                      ? { scale: [1, 1.12, 0.94, 1.06, 1], rotate: [0, -5, 5, -3, 0] }
                      : { y: [0, -10, 0], rotate: [-1.2, 1.2, -1.2] }
                  }
                  transition={
                    hugCount > 0
                      ? { duration: 0.65, ease: 'easeInOut' }
                      : { duration: 4, repeat: Infinity, ease: 'easeInOut' }
                  }
                >
                  {imgError ? (
                    <div className="teddy-missing" role="status">
                      <p>Add your cropped blue plush teddy photo here so your exact teddy appears:</p>
                      <code>public/images/blue-teddy.png</code>
                    </div>
                  ) : (
                    <img
                      className="teddy-photo"
                      src={TEDDY_IMG}
                      alt="Cute blue plush teddy bear with blue hood, white face, and pink inner ears"
                      onError={() => setImgError(true)}
                    />
                  )}
                </motion.div>
              </motion.div>
            </div>

            <motion.h2
              className="teddy-heading"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
            >
              HIIII! YOUR CUTENESS DELIVERY HAS ARRIVED! 🧸
            </motion.h2>
            <motion.p
              className="teddy-subcopy"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              Your new partner in crime has officially entered the universe.
            </motion.p>

            <motion.div
              className="teddy-actions"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
            >
              <motion.button
                type="button"
                className="teddy-btn pink"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                onClick={handleHug}
              >
                GIVE MY TEDDY A HUG 🤗
              </motion.button>
              <motion.button
                type="button"
                className="teddy-btn blue"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                onClick={handleFunny}
              >
                TELL ME SOMETHING 😂
              </motion.button>
              <motion.button
                type="button"
                className="teddy-btn lavender"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                onClick={handleSecret}
              >
                ONE MORE SURPRISE 🎁
              </motion.button>
            </motion.div>

            <div className="teddy-feedback-stack">
              <AnimatePresence mode="wait">
                {hugCount > 0 && (
                  <motion.div
                    key={`hug-msg-${hugCount}`}
                    className="teddy-pill-msg"
                    role="status"
                    aria-live="polite"
                    initial={{ scale: 0.8, opacity: 0, y: 10 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  >
                    A BIG TEDDY HUG FOR YOU!
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence mode="wait">
                {funnyMsg && (
                  <motion.div
                    key={`funny-${funnyKey}`}
                    className="teddy-funny-card"
                    aria-live="polite"
                    initial={{ scale: 0.88, opacity: 0, rotate: -2 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    exit={{ scale: 0.92, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 240, damping: 19 }}
                  >
                    <span className="tag">Teddy says</span>
                    <div>“{funnyMsg}”</div>
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence>
                {secretOpen && (
                  <motion.div
                    key="secret-card"
                    className="teddy-secret-card"
                    initial={{ opacity: 0, scale: 0.85, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 12 }}
                    transition={{ type: 'spring', stiffness: 210, damping: 18 }}
                  >
                    <span className="big" aria-hidden="true">💌✨</span>
                    <h3>A Little Note From Your Bestie</h3>
                    <p>
                      Out of all the chaotic days, random laughs, and endless nonsense in this big
                      universe, I’m genuinely so glad you’re in mine. Whenever you need a smile, a
                      little comfort, or a reminder of how awesome you are — come back here and
                      give this blue teddy another hug! 💙💗
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        className="teddy-final-card"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p>
          Some surprises don’t need a reason. They just need a little happiness. Stay cute, stay
          weird and never stop smiling! 💗
        </p>
      </motion.div>

      {stage === 'opened' && (
        <button type="button" className="teddy-replay" onClick={handleReplay}>
          Replay gift animation
        </button>
      )}
    </section>
  );
}
