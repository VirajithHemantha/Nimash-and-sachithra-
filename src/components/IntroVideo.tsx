import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { wedding } from '../wedding';
import './IntroDoor.css';

const CLIP_SECONDS = 4;     // use only the first 4 seconds of the clip
const PLAYBACK_RATE = 0.5;  // half speed → plays for about 8 seconds

interface IntroVideoProps {
  onComplete: () => void;
  onReveal?: () => void;
  onStart: () => void;
}

export const IntroVideo: React.FC<IntroVideoProps> = ({ onComplete, onStart, onReveal }) => {
  const [showVideo, setShowVideo] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const endedRef = useRef(false);
  const [doorsGone, setDoorsGone] = useState(false);
  const [flash, setFlash] = useState(false);

  const handleEnter = () => {
    onStart();
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.playbackRate = PLAYBACK_RATE;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(e => console.log("Video play failed:", e));
      }
    }
    setShowVideo(true);
    setTimeout(() => setDoorsGone(true), 2300);
  };

  const handleVideoEnd = () => {
    if (endedRef.current) return;
    endedRef.current = true;
    // 1) video drifts forward into a warm ivory light
    setFlash(true);
    // 2) hero mounts underneath, then the light dissolves away to reveal it
    setTimeout(() => {
      videoRef.current?.pause();
      onReveal?.();
      setIsExiting(true);
    }, 900);
    setTimeout(onComplete, 900 + 1400);
  };

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.06 }}
          transition={{ duration: 1.4, ease: [0.4, 0, 0.2, 1] }}
          className="fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Video Layer (Always rendered for iOS compatibility) */}
          <motion.div 
            className="absolute inset-0 w-full h-full bg-black z-0"
            initial={{ opacity: 0 }}
            animate={flash ? { opacity: 1, scale: 1.08, filter: 'brightness(1.35) blur(2px)' } : { opacity: showVideo ? 1 : 0 }}
            transition={{ duration: flash ? 1.1 : 0.15, ease: 'easeIn' }}
          >
            <video
              ref={videoRef}
              src="/intro-walk.mp4"
              poster="/intro-walk-poster.webp"
              muted={true}
              playsInline
              preload="auto"
              onLoadedMetadata={e => { e.currentTarget.defaultPlaybackRate = PLAYBACK_RATE; e.currentTarget.playbackRate = PLAYBACK_RATE; }}
              onTimeUpdate={e => { if (e.currentTarget.currentTime >= CLIP_SECONDS) handleVideoEnd(); }}
              onEnded={handleVideoEnd}
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* ivory light bloom that bridges the video into the hero */}
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 z-[5] pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at 50% 50%, #fffdf6 0%, #fbf1de 45%, #f3e3c8 100%)' }}
            initial={{ opacity: 0, scale: 0.4 }}
            animate={flash ? { opacity: 1, scale: 1.4 } : { opacity: 0, scale: 0.4 }}
            transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
          />

          <AnimatePresence>
            {!doorsGone && (
              <motion.div
                key="doors"
                className={`door-gate${showVideo ? ' is-open' : ''}`}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="door-scene">
                  <div className="door-glow" aria-hidden="true" />
                  {(['left', 'right'] as const).map(side => (
                    <motion.div
                      key={side}
                      className={`door-leaf ${side}`}
                      animate={{ rotateY: showVideo ? (side === 'left' ? -100 : 100) : 0 }}
                      transition={{ duration: 2.2, ease: [0.45, 0, 0.2, 1], delay: 0.2 }}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <motion.div
                  className="door-caption"
                  animate={{ opacity: showVideo ? 0 : 1 }}
                  transition={{ duration: 0.6 }}
                >
                  <p>The wedding of</p>
                  <h1>{wedding.groomName} <em>&amp;</em> {wedding.brideName}</h1>
                  <small>22 · 01 · 2027</small>
                  {!showVideo && (
                    <motion.button
                      type="button"
                      className="door-open-btn"
                      onClick={handleEnter}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8, duration: 0.8 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Open Invitation
                    </motion.button>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

