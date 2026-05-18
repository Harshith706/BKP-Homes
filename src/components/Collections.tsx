"use client";

import { motion } from "framer-motion";
import RemoteImage from "./RemoteImage";

const collections = [
  {
    title: "Living Room",
    subtitle: "Modern Elegance",
    image: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=800",
    size: "large",
  },
  {
    title: "Bedrooms",
    subtitle: "Sanctuary Spaces",
    image: "https://images.unsplash.com/photo-1616594868565-178ec344d37c?auto=format&fit=crop&q=80&w=800",
    size: "small",
  },
  {
    title: "Dining",
    subtitle: "Gathering Art",
    image: "https://images.unsplash.com/photo-1617806118233-18e1db207fa6?auto=format&fit=crop&q=80&w=800",
    size: "small",
  },
  {
    title: "Office",
    subtitle: "Focused Design",
    image: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=800",
    size: "medium",
  },
];

export default function Collections() {
  return (
    <section id="collections" className="py-32 bg-ivory">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <div className="max-w-xl">
            <span className="text-champagne uppercase tracking-[0.3em] text-[10px] mb-4 block">Curated Portfolios</span>
            <h2 className="text-4xl md:text-7xl font-serif text-matte-black leading-tight">
              A Symphony of <br />
              <span className="italic">Material & Form</span>
            </h2>
          </div>
          <p className="text-walnut/60 font-light max-w-sm mt-8 md:mt-0 leading-relaxed">
            Every collection is a result of meticulous planning and architectural vision, blending Italian heritage with modern minimalism.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[300px] md:auto-rows-[400px]">
          {collections.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              className={`relative overflow-hidden group ${
                item.size === "large" ? "md:col-span-8 md:row-span-2" : 
                item.size === "medium" ? "md:col-span-6 md:row-span-1" : 
                "md:col-span-4 md:row-span-1"
              }`}
            >
              <div className="absolute inset-0 z-10 bg-black/20 group-hover:bg-black/40 transition-all duration-700" />
              <RemoteImage
                src={item.image}
                alt={item.title}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes={item.size === "large" ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
              />
              <div className="absolute inset-0 z-20 p-8 flex flex-col justify-end">
                <span className="text-ivory/60 text-[10px] uppercase tracking-widest mb-2 group-hover:translate-x-2 transition-transform duration-500">
                  {item.subtitle}
                </span>
                <h3 className="text-ivory text-3xl font-serif tracking-wide group-hover:translate-x-2 transition-transform duration-500 delay-75">
                  {item.title}
                </h3>
                <div className="mt-6 w-0 group-hover:w-12 h-[1px] bg-champagne transition-all duration-700" />
              </div>
              
              {/* Floating detail on hover */}
              <div className="absolute top-8 right-8 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <button
                  suppressHydrationWarning
                  className="w-12 h-12 rounded-full border border-ivory/30 flex items-center justify-center text-ivory hover:bg-ivory hover:text-matte-black transition-all"
                >
                  +
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 flex justify-center">
          <button suppressHydrationWarning className="group flex flex-col items-center space-y-4">
            <span className="text-matte-black uppercase tracking-[0.2em] text-[10px] font-medium">View Full Catalogue</span>
            <div className="w-20 h-[1px] bg-matte-black/20 relative overflow-hidden">
              <motion.div 
                animate={{ left: ["-100%", "100%"] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute top-0 left-0 w-full h-full bg-champagne"
              />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
