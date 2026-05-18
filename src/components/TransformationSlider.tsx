"use client";

import { useState, useRef } from "react";
import RemoteImage from "./RemoteImage";

export default function TransformationSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = "touches" in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const position = ((x - rect.left) / rect.width) * 100;
    
    setSliderPosition(Math.max(0, Math.min(100, position)));
  };

  return (
    <section id="interiors" className="py-32 bg-[#0a0a0a] text-ivory overflow-hidden" suppressHydrationWarning>
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-24 text-center max-w-3xl mx-auto">
          <span className="text-champagne uppercase tracking-[0.6em] text-[10px] mb-6 block font-bold">Architectural Shift</span>
          <h2 className="text-5xl md:text-8xl font-serif mb-8 leading-tight text-white/90">Room Transformations</h2>
          <p className="text-ivory/40 font-light leading-relaxed max-w-2xl mx-auto text-lg">
            Witness the emotional evolution of spaces as we transform empty shells into luxury living environments.
          </p>
        </div>

        <div 
          ref={containerRef}
          className="relative h-[600px] md:h-[850px] w-full overflow-hidden cursor-ew-resize group shadow-2xl"
          onMouseMove={handleMove}
          onTouchMove={handleMove}
        >
          {/* After Image (Always bottom) */}
          <RemoteImage
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=2000"
            alt="After Transformation"
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute bottom-12 right-12 z-20 px-8 py-3 glass-dark text-[9px] uppercase tracking-[0.5em] border border-white/10 backdrop-blur-xl">
            After: BKP Architectural Studio
          </div>

          {/* Before Image (Clipping) */}
          <div 
            className="absolute inset-0 w-full h-full z-10 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          >
            <RemoteImage
              src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=2000"
              alt="Before Transformation"
              className="object-cover grayscale brightness-75"
              sizes="100vw"
            />
            <div className="absolute bottom-12 left-12 z-20 px-8 py-3 glass-dark text-[9px] uppercase tracking-[0.5em] border border-white/10 backdrop-blur-xl">
              Before: Original Space
            </div>
          </div>

          {/* Slider Line */}
          <div 
            className="absolute top-0 bottom-0 z-30 w-[1px] bg-champagne/50"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full glass border border-champagne/30 flex items-center justify-center backdrop-blur-2xl shadow-[0_0_30px_rgba(197,160,89,0.2)]">
              <div className="flex space-x-1.5">
                <div className="w-1 h-1 rounded-full bg-champagne" />
                <div className="w-1 h-1 rounded-full bg-champagne" />
                <div className="w-1 h-1 rounded-full bg-champagne" />
              </div>
            </div>
          </div>
          
          {/* Hint Overlay */}
          <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none group-hover:opacity-0 transition-opacity duration-700">
             <span className="glass px-10 py-5 rounded-full text-[10px] uppercase tracking-[0.6em] font-bold border border-white/10 backdrop-blur-xl">Drag to Compare</span>
          </div>
        </div>
      </div>
    </section>
  );
}
