import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function PageLoader() {
  const [displayText, setDisplayText] = useState('');
  const [progress, setProgress] = useState(0);
  const [showPortfolioText, setShowPortfolioText] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  const fullText = 'KS://DEV';

  useEffect(() => {
    // Type out text
    let charIndex = 0;
    const typeInterval = setInterval(() => {
      if (charIndex <= fullText.length) {
        setDisplayText(fullText.slice(0, charIndex));
        charIndex++;
      } else {
        clearInterval(typeInterval);
        setShowPortfolioText(true);
      }
    }, 150);

    return () => clearInterval(typeInterval);
  }, []);

  useEffect(() => {
    // Progress bar animation
    let startTime = Date.now();
    const totalDuration = 2000; // 2 seconds

    const animateProgress = () => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min((elapsed / totalDuration) * 100, 100);
      setProgress(newProgress);

      if (newProgress < 100) {
        requestAnimationFrame(animateProgress);
      } else {
        // Start exit animation after progress completes
        setTimeout(() => {
          setIsExiting(true);
        }, 300);
      }
    };

    const frameId = requestAnimationFrame(animateProgress);
    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1, scale: 1 }}
      animate={{
        opacity: isExiting ? 0 : 1,
        scale: isExiting ? 1.05 : 1,
      }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center overflow-hidden pointer-events-none"
      onAnimationComplete={() => {
        if (isExiting) {
          // Animation complete, loader can be removed from DOM
        }
      }}
    >
      {/* Pulsating glow orb */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{
          scale: displayText.length === fullText.length ? [0, 2, 1.5] : 0,
          opacity: displayText.length === fullText.length ? [0, 0.4, 0.2] : 0,
        }}
        transition={{
          duration: 0.8,
          delay: 0.3,
          scale: { type: 'spring', stiffness: 100, damping: 15 },
        }}
        className="absolute w-80 h-80 bg-gradient-to-r from-violet-500 to-blue-500 rounded-full blur-3xl pointer-events-none"
        style={{ filter: 'drop-shadow(0 0 40px rgba(139, 92, 246, 0.6))' }}
      />

      {/* Pulsing animation after typing */}
      {displayText.length === fullText.length && (
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute w-80 h-80 border border-violet-500/50 rounded-full"
        />
      )}

      <div className="relative z-10 text-center">
        {/* Typed text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-4"
        >
          <div className="font-mono text-6xl font-bold bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent tracking-tighter">
            {displayText}
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="text-violet-400"
            >
              |
            </motion.span>
          </div>
        </motion.div>

        {/* Portfolio Loading text */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: showPortfolioText ? 1 : 0, y: showPortfolioText ? 0 : 10 }}
          transition={{ duration: 0.6 }}
          className="font-mono text-sm text-muted-foreground tracking-widest"
        >
          PORTFOLIO LOADING
        </motion.div>
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-background/50">
        <motion.div
          className="h-full bg-gradient-to-r from-violet-500 via-blue-500 to-violet-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </motion.div>
  );
}