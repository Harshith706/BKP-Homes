"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Search, ShoppingBag } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Collections", href: "#collections" },
    { name: "Interiors", href: "#interiors" },
    { name: "Craftsmanship", href: "#craftsmanship" },
    { name: "Consultation", href: "#consultation" },
  ];

  return (
    <nav
      suppressHydrationWarning
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? "bg-white/80 backdrop-blur-lg py-4 shadow-sm" : "bg-transparent py-8"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link href="/" className="text-2xl font-serif tracking-widest uppercase flex items-center">
          <span className={isScrolled ? "text-matte-black" : "text-ivory"}>BKP</span>
          <span className={`font-light ml-2 ${isScrolled ? "text-matte-black" : "text-ivory"}`}>Homes</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-12 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-[10px] uppercase tracking-[0.3em] font-medium transition-colors ${
                isScrolled ? "text-matte-black hover:text-champagne" : "text-ivory hover:text-champagne"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Icons */}
        <div className="hidden md:flex items-center space-x-8">
          <button 
            suppressHydrationWarning
            className={isScrolled ? "text-matte-black hover:text-champagne" : "text-ivory hover:text-champagne"}
          >
            <Search size={18} strokeWidth={1.5} />
          </button>
          <button 
            suppressHydrationWarning
            className={isScrolled ? "text-matte-black hover:text-champagne" : "text-ivory hover:text-champagne"}
          >
            <ShoppingBag size={18} strokeWidth={1.5} />
          </button>
          <Link
            href="#consultation"
            suppressHydrationWarning
            className={`px-8 py-2.5 text-[10px] uppercase tracking-[0.3em] font-bold transition-all duration-300 rounded-sm ${
              isScrolled 
                ? "bg-matte-black text-ivory hover:bg-champagne" 
                : "bg-ivory text-matte-black hover:bg-champagne hover:text-ivory"
            }`}
          >
            Book Visit
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          suppressHydrationWarning
          className={isScrolled ? "text-matte-black" : "text-ivory"}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-matte-black shadow-xl md:hidden py-12 px-12 flex flex-col space-y-8"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-xl uppercase tracking-[0.4em] font-serif text-ivory border-b border-white/5 pb-4"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <button
              suppressHydrationWarning
              className="bg-champagne text-ivory py-5 text-center uppercase tracking-[0.4em] font-bold text-xs"
              onClick={() => {
                window.location.hash = "#consultation";
                setIsMobileMenuOpen(false);
              }}
            >
              Book Consultation
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
