"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Collections from "@/components/Collections";
import TransformationSlider from "@/components/TransformationSlider";
import Craftsmanship from "@/components/Craftsmanship";
import SmartPreview from "@/components/SmartPreview";
import Testimonials from "@/components/Testimonials";
import InspirationGallery from "@/components/InspirationGallery";
import ConsultationForm from "@/components/ConsultationForm";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";

// Providing a consistent height fallback to minimize layout shifts during hydration
const ProductViewer = dynamic(() => import("@/components/ProductViewer"), {
  ssr: false,
  loading: () => (
    <div className="h-screen w-full bg-[#080808] flex items-center justify-center">
       <span className="text-champagne font-serif italic text-4xl animate-pulse">BKP</span>
    </div>
  )
});

export default function Home() {
  return (
    <main className="min-h-screen selection:bg-champagne/30">
      <LoadingScreen />
      <Navbar />
      <Hero />
      <ProductViewer />
      <Collections />
      <TransformationSlider />
      <SmartPreview />
      <Craftsmanship />
      <InspirationGallery />
      <Testimonials />
      <ConsultationForm />
      <Footer />
    </main>
  );
}
