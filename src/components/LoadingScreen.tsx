"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        return Math.min(100, prev + 8);
      });
    }, 16);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          exit={{ opacity: 0, transition: { duration: 0.25, ease: "easeOut" } }}
          className="fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center"
        >
          <div className="relative flex flex-col items-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-champagne text-4xl md:text-6xl font-serif tracking-[0.3em] uppercase mb-12 italic"
            >
              BKP <span className="font-light not-italic text-ivory">Homes</span>
            </motion.h1>
            
            <div className="w-80 h-[1px] bg-white/10 relative overflow-hidden">
              <motion.div 
                className="absolute top-0 left-0 h-full bg-champagne shadow-[0_0_15px_rgba(197,160,89,0.8)]"
                style={{ width: `${progress}%` }}
              />
            </div>
            
            <div className="w-80 mt-6 flex justify-between text-ivory/30 text-[9px] uppercase tracking-[0.4em] font-light">
              <span>Establishing Studio</span>
              <span>{progress}%</span>
            </div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute bottom-16 text-ivory/20 text-[9px] uppercase tracking-[0.6em]"
          >
            Luxury is in the Details
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
