"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import RemoteImage from "./RemoteImage";

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollY } = useScroll();
  
  // Subtle parallax for the background room
  const y = useTransform(scrollY, [0, 800], [0, 150]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section 
      ref={containerRef} 
      className="relative h-screen w-full overflow-hidden bg-[#080808]"
    >
      {/* --- BACKGROUND ROOM VISUALS (The primary focus) --- */}
      <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent z-10" />
        <RemoteImage
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=2400"
          alt="Luxury Interior Composition"
          className="w-full h-full object-cover scale-105"
          priority
        />
        {/* Soft ambient lighting overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_40%,rgba(197,160,89,0.05)_0%,transparent_70%)] z-20" />
      </motion.div>

      {/* --- REFINED EDITORIAL CONTENT (Left-aligned, 40% width) --- */}
      <div className="relative z-30 h-full container mx-auto px-12 md:px-24 flex flex-col justify-center items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[40%] space-y-12"
        >
          <div className="space-y-6">
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.35 }}
              className="text-champagne uppercase tracking-[0.6em] text-[9px] block font-bold"
            >
              Premier Interior Studio
            </motion.span>
            
            <h1 className="text-ivory text-5xl md:text-7xl font-serif leading-[1.1] tracking-tight">
              Crafting <br />
              <span className="italic font-light text-white/90">Premium Living Spaces</span>
            </h1>
          </div>

          <p className="text-ivory/50 text-sm md:text-base font-light tracking-wide max-w-sm leading-relaxed border-l border-champagne/20 pl-6">
            Customized furniture and interiors designed for modern homes. 
            Where architectural precision meets artisanal craftsmanship.
          </p>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 pointer-events-auto pt-4">
            <button 
              suppressHydrationWarning
              className="glass px-10 py-4 text-[10px] uppercase tracking-[0.4em] font-bold text-ivory hover:bg-ivory hover:text-matte-black transition-all duration-700 rounded-sm border border-white/10"
            >
              Explore Collections
            </button>
            <button 
              suppressHydrationWarning
              className="px-10 py-4 text-[10px] uppercase tracking-[0.4em] font-bold text-ivory/60 hover:text-ivory transition-all duration-700 rounded-sm border border-white/5 bg-white/[0.02]"
            >
              Book Home Visit
            </button>
          </div>
        </motion.div>
      </div>

      {/* --- MINIMAL SCROLL INDICATOR --- */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45, duration: 0.35 }}
        className="absolute bottom-12 right-24 z-30 flex items-center space-x-6 rotate-90 origin-right translate-y-full"
      >
        <span className="text-ivory/30 text-[9px] uppercase tracking-[0.6em] font-medium whitespace-nowrap">Scroll to explore</span>
        <div className="w-24 h-[1px] bg-white/10 relative overflow-hidden">
          <motion.div 
            animate={{ left: ["-100%", "100%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 w-1/2 h-full bg-champagne" 
          />
        </div>
      </motion.div>
    </section>
  );
}
