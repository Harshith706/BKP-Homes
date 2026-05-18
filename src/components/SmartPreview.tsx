"use client";

import { motion } from "framer-motion";
import { Upload, Sparkles, Layout } from "lucide-react";
import RemoteImage from "./RemoteImage";

export default function SmartPreview() {
  return (
    <section className="py-32 bg-ivory relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-24">
          <div className="w-full lg:w-1/2">
            <span className="text-champagne uppercase tracking-[0.3em] text-[10px] mb-4 block">Future of Living</span>
            <h2 className="text-4xl md:text-6xl font-serif text-matte-black mb-8 leading-tight">
              Smart Interior <br />
              <span className="italic">Visualizer</span>
            </h2>
            <p className="text-walnut/70 text-lg font-light mb-12 leading-relaxed">
              Experience your home&apos;s potential before a single piece of furniture arrives. Our proprietary visualization engine creates high-fidelity concepts tailored to your architecture.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center space-x-3 text-champagne">
                  <Sparkles size={18} />
                  <span className="text-xs uppercase tracking-widest font-bold">AI Concepts</span>
                </div>
                <p className="text-walnut/50 text-sm font-light">Receive curated style recommendations based on your room&apos;s natural lighting and dimensions.</p>
              </div>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 text-champagne">
                  <Layout size={18} />
                  <span className="text-xs uppercase tracking-widest font-bold">Spatial Flow</span>
                </div>
                <p className="text-walnut/50 text-sm font-light">Optimize your room layout for maximum comfort and architectural balance.</p>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="aspect-[4/3] bg-warm-beige rounded-sm shadow-2xl overflow-hidden relative group">
              <RemoteImage
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200" 
                alt="AI Room Concept"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
              <div className="absolute inset-0 bg-matte-black/40 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="glass p-8 rounded-full mb-6">
                  <Upload className="text-ivory" size={32} />
                </div>
                <p className="text-ivory uppercase tracking-[0.3em] text-xs font-bold">Upload Your Space</p>
                <p className="text-ivory/60 text-[10px] mt-2 uppercase tracking-widest">Supports .JPG, .PNG up to 20MB</p>
              </div>
              
              {/* Floating UI Elements */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-8 left-8 glass-dark px-4 py-3 rounded-lg flex items-center space-x-3"
              >
                <div className="w-2 h-2 rounded-full bg-champagne animate-pulse" />
                <span className="text-ivory/80 text-[10px] uppercase tracking-widest">Analyzing Light...</span>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-8 right-8 glass px-6 py-4 rounded-lg"
              >
                <div className="flex flex-col space-y-2">
                  <span className="text-matte-black/40 text-[8px] uppercase tracking-widest">Recommendation</span>
                  <span className="text-matte-black font-serif italic text-sm">Italian Minimalism</span>
                </div>
              </motion.div>
            </div>
            
            {/* Decoration */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border-l border-b border-champagne/30 -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
