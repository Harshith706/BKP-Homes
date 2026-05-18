"use client";

import { motion } from "framer-motion";
import RemoteImage from "./RemoteImage";

const stories = [
  {
    title: "The Art of Wood",
    description: "Sourcing only the finest walnut and oak from sustainable forests, our artisans treat every grain with architectural reverence.",
    image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Precision Stitching",
    description: "Every seam is a testament to patience. Our master tailors ensure that luxury is felt in every touch and seen in every detail.",
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a4bb4?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Matte Perfection",
    description: "Our unique polishing process creates a soft-touch finish that glows under natural sunlight, enhancing the material's soul.",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800",
  },
];

export default function Craftsmanship() {
  return (
    <section id="craftsmanship" className="py-32 bg-ivory">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-32">
          <span className="text-champagne uppercase tracking-[0.3em] text-[10px] mb-4 block">Our Heritage</span>
          <h2 className="text-4xl md:text-8xl font-serif text-matte-black mb-12">
            The Soul of <br />
            <span className="italic">Craftsmanship</span>
          </h2>
        </div>

        <div className="space-y-64">
          {stories.map((story, index) => (
            <div 
              key={story.title}
              className={`flex flex-col md:flex-row items-center justify-between gap-12 md:gap-24 ${
                index % 2 !== 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              <motion.div 
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="w-full md:w-1/2 overflow-hidden aspect-[4/5] md:aspect-square relative"
              >
                <RemoteImage
                  src={story.image}
                  alt={story.title}
                  className="object-cover grayscale transition-all duration-500 hover:grayscale-0"
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
                <div className="absolute inset-0 border-[20px] border-ivory/20 pointer-events-none" />
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="w-full md:w-1/2 max-w-lg"
              >
                <span className="text-[10px] uppercase tracking-widest text-walnut/40 mb-6 block">Chapter 0{index + 1}</span>
                <h3 className="text-3xl md:text-5xl font-serif text-matte-black mb-8">{story.title}</h3>
                <p className="text-walnut/70 text-lg font-light leading-relaxed mb-10">
                  {story.description}
                </p>
                <button
                  suppressHydrationWarning
                  className="group flex items-center space-x-4 text-xs uppercase tracking-widest font-medium"
                >
                  <span>Learn More</span>
                  <div className="w-8 h-[1px] bg-matte-black group-hover:w-16 transition-all duration-500" />
                </button>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
