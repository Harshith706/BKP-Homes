"use client";

import { Camera, Globe, Share2, Play, MessageCircle } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-matte-black text-ivory pt-32 pb-12" suppressHydrationWarning>
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-32">
          {/* Brand Column */}
          <div className="space-y-8">
            <Link href="/" className="text-3xl font-serif tracking-[0.2em] uppercase">
              BKP <span className="font-light">Homes</span>
            </Link>
            <p className="text-ivory/40 font-light leading-relaxed max-w-xs">
              Redefining luxury through architectural furniture and bespoke interior experiences since 1998.
            </p>
            <div className="flex space-x-6">
              <Link href="#" className="text-ivory/60 hover:text-champagne transition-colors"><Camera size={20} /></Link>
              <Link href="#" className="text-ivory/60 hover:text-champagne transition-colors"><Globe size={20} /></Link>
              <Link href="#" className="text-ivory/60 hover:text-champagne transition-colors"><Share2 size={20} /></Link>
              <Link href="#" className="text-ivory/60 hover:text-champagne transition-colors"><Play size={20} /></Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-8">
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-champagne">Explore</h4>
            <ul className="space-y-4">
              <li><Link href="#collections" className="text-ivory/60 hover:text-ivory transition-colors text-sm uppercase tracking-widest">Collections</Link></li>
              <li><Link href="#interiors" className="text-ivory/60 hover:text-ivory transition-colors text-sm uppercase tracking-widest">Interiors</Link></li>
              <li><Link href="#craftsmanship" className="text-ivory/60 hover:text-ivory transition-colors text-sm uppercase tracking-widest">Craftsmanship</Link></li>
              <li><Link href="#" className="text-ivory/60 hover:text-ivory transition-colors text-sm uppercase tracking-widest">Design Studio</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-8">
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-champagne">Experience</h4>
            <ul className="space-y-4">
              <li><Link href="#consultation" className="text-ivory/60 hover:text-ivory transition-colors text-sm uppercase tracking-widest">Home Styling Visit</Link></li>
              <li><Link href="#" className="text-ivory/60 hover:text-ivory transition-colors text-sm uppercase tracking-widest">Virtual Tour</Link></li>
              <li><Link href="#" className="text-ivory/60 hover:text-ivory transition-colors text-sm uppercase tracking-widest">Architectural Advisory</Link></li>
              <li><Link href="#" className="text-ivory/60 hover:text-ivory transition-colors text-sm uppercase tracking-widest">Showroom Locator</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-8">
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-champagne">Stay Inspired</h4>
            <p className="text-ivory/40 text-sm font-light">Join our elite circle for early access to new collections and interior trends.</p>
            <form className="relative" suppressHydrationWarning>
              <input 
                suppressHydrationWarning
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-white/5 border-b border-white/20 py-4 outline-none focus:border-champagne transition-all text-sm rounded-none"
              />
              <button 
                suppressHydrationWarning
                className="absolute right-0 bottom-4 text-champagne uppercase text-[10px] tracking-widest font-bold"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-ivory/20 text-[10px] uppercase tracking-[0.2em]">© 2026 BKP Homes. All Rights Reserved.</p>
          <div className="flex space-x-12">
            <Link href="#" className="text-ivory/20 hover:text-ivory transition-colors text-[10px] uppercase tracking-[0.2em]">Privacy Policy</Link>
            <Link href="#" className="text-ivory/20 hover:text-ivory transition-colors text-[10px] uppercase tracking-[0.2em]">Terms of Service</Link>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp CTA */}
      <Link 
        href="https://wa.me/#" 
        className="fixed bottom-10 right-10 z-50 w-16 h-16 rounded-full bg-matte-black border border-white/10 flex items-center justify-center text-ivory shadow-2xl hover:scale-110 transition-transform active:scale-95 group"
      >
        <MessageCircle size={24} className="group-hover:text-champagne transition-colors" />
        <div className="absolute -top-12 right-0 bg-white text-matte-black text-[10px] uppercase tracking-widest px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Design Expert Online
        </div>
      </Link>
    </footer>
  );
}
