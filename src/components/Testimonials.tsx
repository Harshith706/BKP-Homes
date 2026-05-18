"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import RemoteImage from "./RemoteImage";

const testimonials = [
  {
    name: "Elena Varma",
    location: "South Mumbai Residence",
    quote: "The attention to material selection at BKP Homes is unparalleled. Our living room feels like a curated architectural gallery rather than just a furnished space.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600",
  },
  {
    name: "Vikram Malhotra",
    location: "Bangalore Penthouse",
    quote: "BKP Homes understood our vision for 'warm minimalism'. The transition from design to installation was seamless, and the result is a home that truly breathes.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=600",
  },
  {
    name: "Sanya Chopra",
    location: "Delhi Boutique Studio",
    quote: "The custom furniture pieces are works of art. The walnut finish is exquisite, and the modular kitchen transformation has completely changed our lifestyle.",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&q=80&w=600",
  },
];

export default function Testimonials() {
  return (
    <section className="py-32 bg-warm-beige">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-24">
          <span className="text-champagne uppercase tracking-[0.3em] text-[10px] mb-4 block">Client Perspectives</span>
          <h2 className="text-4xl md:text-6xl font-serif text-matte-black leading-tight">
            Voices of <br />
            <span className="italic">Luxury Living</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              className="bg-ivory p-10 relative group"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full overflow-hidden border-4 border-warm-beige shadow-lg">
                <RemoteImage src={item.image} alt={item.name} className="object-cover" sizes="64px" />
              </div>
              
              <div className="flex justify-center mb-8 mt-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} className="text-champagne fill-champagne mx-0.5" />
                ))}
              </div>

              <Quote className="text-champagne/10 absolute top-10 right-10" size={64} />

              <p className="text-walnut/70 font-light italic text-center leading-relaxed mb-10 relative z-10">
                &ldquo;{item.quote}&rdquo;
              </p>

              <div className="text-center">
                <h4 className="text-matte-black font-serif text-lg">{item.name}</h4>
                <p className="text-walnut/40 text-[10px] uppercase tracking-widest mt-2">{item.location}</p>
              </div>

              <div className="absolute bottom-0 left-0 w-full h-1 bg-champagne scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-center" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
