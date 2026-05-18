"use client";

import { motion } from "framer-motion";
import { Calendar, User, Phone, MapPin, Upload } from "lucide-react";

export default function ConsultationForm() {
  return (
    <section id="consultation" className="py-32 relative overflow-hidden bg-warm-beige" suppressHydrationWarning>
      {/* Abstract Background Element */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-champagne/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <span className="text-champagne uppercase tracking-[0.3em] text-[10px] mb-4 block font-bold">Personalized Service</span>
            <h2 className="text-4xl md:text-7xl font-serif text-matte-black mb-8 leading-tight">
              Begin Your <br />
              <span className="italic">Transformation</span>
            </h2>
            <p className="text-walnut/70 text-lg font-light mb-12 leading-relaxed max-w-md">
              Schedule a private consultation with our senior designers. We&apos;ll visit your space, understand your vision, and curate a bespoke interior concept.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center space-x-6">
                <div className="w-12 h-12 rounded-full bg-ivory flex items-center justify-center text-champagne shadow-sm border border-black/5">
                  <Calendar size={20} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-walnut/40 font-bold">Response Time</p>
                  <p className="text-matte-black font-medium">Within 24 Hours</p>
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <div className="w-12 h-12 rounded-full bg-ivory flex items-center justify-center text-champagne shadow-sm border border-black/5">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-walnut/40 font-bold">Availability</p>
                  <p className="text-matte-black font-medium">Pan-India Premium Service</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 md:p-12 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] border border-gray-100 rounded-sm"
          >
            <form className="space-y-6" suppressHydrationWarning>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-walnut/60 ml-1 font-bold">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-walnut/30" size={16} />
                    <input 
                      suppressHydrationWarning
                      type="text" 
                      className="w-full bg-ivory border-none py-4 pl-12 pr-4 focus:ring-1 focus:ring-champagne outline-none transition-all text-sm rounded-sm"
                      placeholder="e.g. Alexander Rossi"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-walnut/60 ml-1 font-bold">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-walnut/30" size={16} />
                    <input 
                      suppressHydrationWarning
                      type="tel" 
                      className="w-full bg-ivory border-none py-4 pl-12 pr-4 focus:ring-1 focus:ring-champagne outline-none transition-all text-sm rounded-sm"
                      placeholder="+91 000 000 0000"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-walnut/60 ml-1 font-bold">Preferred Room Type</label>
                <select 
                  suppressHydrationWarning
                  className="w-full bg-ivory border-none py-4 px-4 focus:ring-1 focus:ring-champagne outline-none transition-all text-sm appearance-none rounded-sm cursor-pointer"
                >
                  <option>Full Home Transformation</option>
                  <option>Luxury Living Room</option>
                  <option>Master Bedroom</option>
                  <option>Modular Kitchen</option>
                  <option>Bespoke Office</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-walnut/60 ml-1 font-bold">Upload Room Photos</label>
                <div className="border-2 border-dashed border-warm-beige p-8 text-center hover:border-champagne/30 transition-colors cursor-pointer group bg-ivory rounded-sm">
                  <Upload className="mx-auto mb-4 text-walnut/30 group-hover:text-champagne transition-colors" size={24} />
                  <p className="text-[10px] uppercase tracking-[0.2em] text-walnut/40 font-medium">Drop files or click to upload</p>
                </div>
              </div>

              <button 
                suppressHydrationWarning
                className="w-full bg-matte-black text-ivory py-5 uppercase tracking-[0.3em] text-xs font-bold hover:bg-champagne transition-all duration-500 shadow-lg shadow-black/10 rounded-sm"
              >
                Book My Free Visit
              </button>
              
              <p className="text-center text-[9px] text-walnut/30 uppercase tracking-widest">
                Safe & Secure | Privacy Protected
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
