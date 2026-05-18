"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import RemoteImage from "./RemoteImage";

const images = [
  { url: "https://images.unsplash.com/photo-1600585154526-990dcea4db0d?auto=format&fit=crop&q=80&w=800", category: "Living Room" },
  { url: "https://images.unsplash.com/photo-1600607687937-45a9870a3c2f?auto=format&fit=crop&q=80&w=800", category: "Kitchen" },
  { url: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=800", category: "Dining" },
  { url: "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&q=80&w=800", category: "Bedroom" },
  { url: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800", category: "Living Room" },
  { url: "https://images.unsplash.com/photo-1600607688066-890987f18a86?auto=format&fit=crop&q=80&w=800", category: "Office" },
];

export default function InspirationGallery() {
  const [activeFilter, setActiveFilter] = useState("All");
  const categories = ["All", "Living Room", "Kitchen", "Dining", "Bedroom", "Office"];

  const filteredImages = activeFilter === "All" 
    ? images 
    : images.filter(img => img.category === activeFilter);

  return (
    <section className="py-32 bg-ivory">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
          <div className="text-center md:text-left">
            <span className="text-champagne uppercase tracking-[0.3em] text-[10px] mb-4 block">Immersive Moods</span>
            <h2 className="text-4xl md:text-6xl font-serif text-matte-black leading-tight">
              Curated <br />
              <span className="italic">Inspirations</span>
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {categories.map((cat) => (
              <button
                suppressHydrationWarning
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`text-[10px] uppercase tracking-widest pb-2 border-b-2 transition-all duration-300 ${
                  activeFilter === cat ? "border-champagne text-matte-black" : "border-transparent text-walnut/40 hover:text-matte-black"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredImages.map((img) => (
            <motion.div
              layout
              key={img.url}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="aspect-[4/5] overflow-hidden relative group cursor-pointer"
            >
              <RemoteImage
                src={img.url} 
                alt={img.category} 
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              />
              <div className="absolute inset-0 bg-matte-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center">
                <span className="text-ivory uppercase tracking-[0.3em] text-[10px] mb-2">{img.category}</span>
                <span className="text-ivory font-serif italic text-lg">View Details</span>
              </div>
              
              {/* Corner accent */}
              <div className="absolute bottom-6 right-6 w-8 h-8 border-r border-b border-ivory/30 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100 translate-x-4 translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
