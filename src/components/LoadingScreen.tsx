import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 600);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 3;
      });
    }, 120);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence mode="wait">
      {isLoading && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#080808]"
          exit={{
            opacity: 0,
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          {/* Timeline-inspired loading bar */}
          <div className="relative w-64 space-y-6">
            {/* Film strip perforations */}
            <div className="flex justify-between px-2">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-2 w-2 rounded-full bg-[#1a1a1a]" />
              ))}
            </div>

            {/* Loading track */}
            <div className="relative h-[2px] bg-[#1a1a1a] overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#C8A65A] to-[#D4893A]"
                style={{ width: `${progress}%` }}
              />
              <motion.div
                className="absolute inset-y-0 w-12 bg-gradient-to-r from-transparent via-[#C8A65A] to-transparent"
                animate={{ x: ['-100%', `${progress * 2.8}%`] }}
                transition={{ duration: 0.3, ease: 'linear' }}
              />
            </div>

            {/* Film strip perforations */}
            <div className="flex justify-between px-2">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-2 w-2 rounded-full bg-[#1a1a1a]" />
              ))}
            </div>
          </div>

          {/* Loading text */}
          <motion.div
            className="mt-10 text-center space-y-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <p className="text-[#6B6B6B] text-xs tracking-[0.3em] uppercase font-light">
              Loading Cinematic Experience
            </p>
            <motion.p
              className="text-[#C8A65A] text-sm font-light tracking-wider"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {progress}%
            </motion.p>
          </motion.div>

          {/* Decorative frame counter */}
          <motion.div
            className="absolute bottom-12 right-12 text-right"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <p className="text-[#333] text-xs font-mono tracking-wider">
              24fps &middot; 4K &middot; 10bit
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
