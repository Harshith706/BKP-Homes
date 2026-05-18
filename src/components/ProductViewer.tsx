"use client";

import { Canvas } from "@react-three/fiber";
import { 
  PresentationControls, 
  MeshReflectorMaterial, 
  Float,
  Html,
  Environment,
  PerspectiveCamera,
  useProgress,
  RoundedBox
} from "@react-three/drei";
import { Suspense, useState } from "react";
import type { ComponentProps } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, RotateCcw, Search, Box, MousePointer2, Mouse, ChevronRight, MessageCircle } from "lucide-react";
import RemoteImage from "./RemoteImage";

// --- 3D COMPONENTS ---

type SofaPartProps = Omit<ComponentProps<typeof RoundedBox>, "args" | "children"> & {
  args?: [number, number, number];
  color?: string;
  roughness?: number;
  radius?: number;
};

function SofaPart({ args = [1, 1, 1], color = "#e2e2d5", roughness = 0.9, radius = 0.05, ...props }: SofaPartProps) {
  return (
    <RoundedBox args={args} radius={radius} smoothness={4} {...props} castShadow receiveShadow>
      <meshPhysicalMaterial 
        color={color}
        roughness={roughness}
        metalness={0.0}
        sheen={2.5}
        sheenRoughness={0.3}
        sheenColor="#ffffff"
        envMapIntensity={1.0}
        thickness={0.01}
      />
    </RoundedBox>
  );
}

function SofaModel() {
  return (
    <group position={[0, 0, 0]}>
      {/* Circular Display Platform with Glow */}
      <group position={[0, -0.65, 0]}>
        <mesh receiveShadow>
          <cylinderGeometry args={[4.2, 4.2, 0.06, 64]} />
          <meshPhysicalMaterial color="#111" roughness={0.4} metalness={0.6} />
        </mesh>
        {/* Glow Ring */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
           <ringGeometry args={[4.1, 4.2, 64]} />
           <meshBasicMaterial color="#C5A059" transparent opacity={0.4} />
        </mesh>
      </group>

      {/* L-Shaped Sofa Geometry with Soft Edges */}
      <group position={[0, -0.1, 0]}>
        {/* Chaise (Left) */}
        <SofaPart args={[1.6, 0.5, 1.9]} position={[-1.2, -0.3, 0.25]} radius={0.08} />
        <SofaPart args={[1.6, 0.75, 0.35]} position={[-1.2, 0.32, -0.55]} rotation={[-0.1, 0, 0]} radius={0.1} />
        
        {/* Middle Section */}
        <SofaPart args={[1.4, 0.5, 1.2]} position={[0.3, -0.3, -0.1]} radius={0.08} />
        <SofaPart args={[1.4, 0.75, 0.35]} position={[0.3, 0.32, -0.55]} rotation={[-0.1, 0, 0]} radius={0.1} />
        
        {/* Right Section */}
        <SofaPart args={[1.4, 0.5, 1.2]} position={[1.7, -0.3, -0.1]} radius={0.08} />
        <SofaPart args={[1.4, 0.75, 0.35]} position={[1.7, 0.32, -0.55]} rotation={[-0.1, 0, 0]} radius={0.1} />

        {/* Integrated Side Table (Right) - Polished Walnut */}
        <RoundedBox args={[0.7, 0.45, 1.1]} position={[2.7, -0.32, -0.05]} radius={0.02} castShadow receiveShadow>
          <meshPhysicalMaterial 
            color="#2d1e16" 
            roughness={0.1} 
            metalness={0.0} 
            reflectivity={0.9} 
            clearcoat={1.0} 
            clearcoatRoughness={0.05}
          />
        </RoundedBox>

        {/* Throw Pillows - Softer and More Organic */}
        <SofaPart args={[0.55, 0.55, 0.25]} position={[-0.8, 0.1, -0.3]} rotation={[0, 0.3, 0.1]} color="#5C4033" radius={0.15} />
        <SofaPart args={[0.5, 0.5, 0.2]} position={[1.1, 0.1, -0.3]} rotation={[0.1, -0.2, 0]} color="#4a3227" radius={0.15} />
      </group>

      {/* Detail Hotspots */}
      <Hotspot position={[-1.6, 0.1, 0.6]} label="Italian Bouclé" detail="Woven with hand-spun wool for a tactile, three-dimensional texture." />
      <Hotspot position={[0.5, 0.5, -0.4]} label="Modular Logic" detail="Interchangeable components designed for architectural adaptability." />
      <Hotspot position={[2.7, -0.1, 0]} label="Walnut Grain" detail="Exposed end-grain detailing with a hand-applied oil finish." />
    </group>
  );
}

type HotspotProps = {
  position: [number, number, number];
  label: string;
  detail: string;
};

function Hotspot({ position, label, detail }: HotspotProps) {
  const [hovered, setHovered] = useState(false);
  return (
    <Html position={position} center distanceFactor={12}>
      <div className="relative pointer-events-auto">
        <button 
          suppressHydrationWarning
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="w-4 h-4 rounded-full bg-white/20 border border-white/80 flex items-center justify-center backdrop-blur-sm shadow-[0_0_10px_rgba(255,255,255,0.3)]"
        >
          <div className="w-1 h-1 rounded-full bg-white" />
        </button>
        <AnimatePresence>
          {hovered && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              className="absolute bottom-8 left-1/2 -translate-x-1/2 w-48 glass-dark p-4 rounded shadow-2xl border-l-2 border-champagne backdrop-blur-3xl"
            >
              <p className="text-champagne font-bold text-[8px] uppercase tracking-widest mb-1">{label}</p>
              <p className="text-ivory/70 text-[10px] leading-tight font-light">{detail}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Html>
  );
}

function ShowroomEnvironment() {
  return (
    <group>
      {/* Back Wall with Vertical Slats */}
      <group position={[0, 4, -10]}>
        <mesh>
          <planeGeometry args={[50, 20]} />
          <meshPhysicalMaterial color="#080808" roughness={0.8} />
        </mesh>
        {/* Slats (Left Side) */}
        <group position={[-12, 0, 0.1]}>
          {[...Array(20)].map((_, i) => (
            <mesh key={i} position={[i * 0.4, 0, 0]}>
              <boxGeometry args={[0.15, 20, 0.2]} />
              <meshPhysicalMaterial color="#1a120b" roughness={0.3} />
            </mesh>
          ))}
        </group>
        {/* Shelf Area (Right Side) */}
        <group position={[12, 0, 0.1]}>
           <mesh position={[0, 0, 0]}>
             <boxGeometry args={[10, 20, 1]} />
             <meshPhysicalMaterial color="#101010" roughness={0.5} />
           </mesh>
           {/* Shelves */}
           {[...Array(5)].map((_, i) => (
             <mesh key={i} position={[0, i * 4 - 8, 0.6]}>
               <boxGeometry args={[9.5, 0.1, 1]} />
               <meshPhysicalMaterial color="#1a120b" />
             </mesh>
           ))}
        </group>
      </group>

      <Environment preset="studio" blur={0.8} />
      
      {/* Floor with Reflection */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.66, 0]} receiveShadow>
        <planeGeometry args={[60, 60]} />
        <MeshReflectorMaterial
          blur={[400, 100]}
          resolution={1024}
          mixBlur={1}
          mixStrength={10}
          roughness={1}
          depthScale={1.2}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#050505"
          metalness={0.5}
        />
      </mesh>
    </group>
  );
}

// --- SUB-COMPONENT FOR LOADER ---
function LoadingOverlay() {
  const { progress } = useProgress();
  return progress < 100 ? (
    <div className="absolute inset-0 bg-[#080808] z-[60] flex items-center justify-center">
       <span className="text-champagne font-serif italic text-4xl animate-pulse">BKP</span>
    </div>
  ) : null;
}

// --- MAIN COMPONENT ---
export default function ProductViewer() {
  const [activeColor, setActiveColor] = useState("walnut");

  return (
    <section className="h-screen w-full bg-[#080808] relative overflow-hidden flex flex-col items-center justify-center text-ivory">
      <LoadingOverlay />
      
      {/* --- TOP NAV CONTROLS --- */}
      <div className="absolute top-12 left-0 w-full px-12 md:px-24 flex justify-between items-center z-50">
        <span className="text-ivory/40 text-[9px] uppercase tracking-[0.4em] font-medium">360° Showroom Experience</span>
        
        <div className="hidden md:flex items-center space-x-12 glass px-10 py-3 rounded-full border border-white/5 backdrop-blur-2xl pointer-events-auto">
          <div className="flex items-center space-x-3 group cursor-pointer">
             <RotateCcw size={14} className="text-ivory/60 group-hover:text-champagne transition-colors" />
             <span className="text-[10px] uppercase tracking-[0.3em] group-hover:text-ivory transition-colors">360° Rotate</span>
          </div>
          <div className="w-px h-4 bg-white/10" />
          <div className="flex items-center space-x-3 group cursor-pointer">
             <Search size={14} className="text-ivory/60 group-hover:text-champagne transition-colors" />
             <span className="text-[10px] uppercase tracking-[0.3em] group-hover:text-ivory transition-colors">Zoom</span>
          </div>
          <div className="w-px h-4 bg-white/10" />
          <div className="flex items-center space-x-3 group cursor-pointer">
             <Maximize2 size={14} className="text-ivory/60 group-hover:text-champagne transition-colors" />
             <span className="text-[10px] uppercase tracking-[0.3em] group-hover:text-ivory transition-colors">Fullscreen</span>
          </div>
        </div>
      </div>

      {/* --- LEFT SIDE: EDITORIAL PANEL --- */}
      <div className="absolute top-0 left-0 h-full w-1/2 p-12 md:p-24 flex flex-col justify-center z-10 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="space-y-20"
        >
          <div className="space-y-4">
            <h2 className="text-7xl md:text-9xl font-serif leading-[0.8] mb-2 tracking-tight text-white/90">
              The Artisan <br />
              <span className="italic font-light text-champagne/80">Modular Sofa</span>
            </h2>
          </div>
          
          <div className="space-y-12">
            <div className="space-y-8">
              <div className="flex flex-col space-y-3 text-left">
                <span className="text-ivory/20 text-[9px] uppercase tracking-widest font-bold">Model</span>
                <span className="text-ivory/80 text-xs font-light tracking-[0.2em]">BKP-2026-XS</span>
              </div>
              <div className="flex flex-col space-y-3 text-left">
                <span className="text-ivory/20 text-[9px] uppercase tracking-widest font-bold">Configuration</span>
                <span className="text-ivory/80 text-xs font-light tracking-[0.2em]">3-Seater Walnut</span>
              </div>
            </div>

            <button
              suppressHydrationWarning
              className="pointer-events-auto group relative flex items-center space-x-6 border border-white/20 px-10 py-5 rounded-sm hover:border-champagne/50 transition-all overflow-hidden"
            >
               <div className="absolute inset-0 bg-white/[0.02] group-hover:bg-champagne/[0.05] transition-colors" />
               <Box size={16} className="text-champagne relative z-10" />
               <span className="text-[11px] uppercase tracking-[0.4em] font-bold relative z-10">View in Your Room</span>
               <motion.div 
                 animate={{ opacity: [0.1, 0.3, 0.1] }}
                 transition={{ duration: 2, repeat: Infinity }}
                 className="absolute inset-0 border border-white/10 shadow-[0_0_20px_rgba(255,255,255,0.05)]"
               />
            </button>
          </div>
        </motion.div>
      </div>

      {/* --- RIGHT SIDE: CONFIGURATOR --- */}
      <div className="absolute top-0 right-0 h-full w-1/3 p-12 md:p-24 flex flex-col justify-center z-10 pointer-events-none">
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.08 }}
          className="glass-dark p-12 rounded-sm border border-white/5 backdrop-blur-3xl pointer-events-auto shadow-[0_50px_100px_-20px_rgba(0,0,0,1)]"
        >
          <div className="space-y-16">
            <div className="space-y-8">
              <span className="text-champagne/50 text-[9px] uppercase tracking-[0.4em] font-bold block">Material Finish</span>
              <h4 className="text-ivory font-serif text-3xl tracking-wide italic">Italian Velvet & Walnut</h4>
              
              {/* Material Preview Texture */}
              <div className="flex space-x-1 h-24 w-full">
                 <div className="relative flex-1 overflow-hidden">
                   <RemoteImage
                     src="https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=400"
                     alt="Textile material texture"
                     className="object-cover"
                     sizes="160px"
                   />
                 </div>
                 <div className="relative flex-1 overflow-hidden">
                   <RemoteImage
                     src="https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=400"
                     alt="Walnut wood material texture"
                     className="object-cover"
                     sizes="160px"
                   />
                 </div>
              </div>
            </div>

            <div className="space-y-8">
              <span className="text-champagne/50 text-[9px] uppercase tracking-[0.5em] font-bold block">Color Selection</span>
              <div className="flex space-x-6">
                {[
                  { id: "walnut", color: "#3d2b1f" },
                  { id: "black", color: "#1A1A1A" },
                  { id: "gold", color: "#C5A059" }
                ].map((item) => (
                  <button 
                    suppressHydrationWarning
                    key={item.id}
                    onClick={() => setActiveColor(item.id)}
                    className={`w-12 h-12 rounded-full border-2 p-1.5 transition-all duration-500 ${activeColor === item.id ? "border-champagne scale-110 shadow-[0_0_15px_rgba(197,160,89,0.3)]" : "border-transparent opacity-40 hover:opacity-100"}`}
                  >
                    <div className="w-full h-full rounded-full" style={{ backgroundColor: item.color }} />
                  </button>
                ))}
              </div>
            </div>

            <button
              suppressHydrationWarning
              className="w-full bg-[#5C4033] text-ivory py-6 text-[10px] font-bold uppercase tracking-[0.4em] hover:bg-champagne transition-all flex items-center justify-center group relative overflow-hidden"
            >
               <span className="relative z-10">Customize Configuration</span>
               <ChevronRight size={14} className="ml-4 group-hover:translate-x-2 transition-transform relative z-10" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* --- CENTER: 3D CANVAS --- */}
      <div className="w-full h-full cursor-grab active:cursor-grabbing" data-lenis-prevent>
        <Canvas shadows dpr={[1, 2]}>
          <PerspectiveCamera makeDefault position={[0, 1, 7]} fov={28} />
          <Suspense fallback={null}>
            <PresentationControls
              speed={1.5}
              global
              polar={[-0.1, Math.PI / 4]}
              rotation={[0, -Math.PI / 6, 0]}
              snap={true}
            >
              <Float speed={1.2} rotationIntensity={0.05} floatIntensity={0.1}>
                <SofaModel />
              </Float>
              <ShowroomEnvironment />
            </PresentationControls>
            <ambientLight intensity={0.2} />
            <spotLight position={[20, 30, 20]} angle={0.2} penumbra={1} intensity={5} castShadow />
            <pointLight position={[-10, 10, -10]} intensity={2} color="#C5A059" />
          </Suspense>
        </Canvas>
      </div>

      {/* --- BOTTOM INTERACTION BAR --- */}
      <div className="absolute bottom-12 w-full px-24 z-50 flex flex-col items-center space-y-10 pointer-events-none">
        <div className="flex items-center space-x-20">
          <div className="flex items-center space-x-4">
             <MousePointer2 size={16} className="text-champagne" />
             <span className="text-[10px] uppercase tracking-[0.4em] text-ivory/50 font-medium">Drag to Rotate</span>
          </div>
          <div className="flex items-center space-x-4">
             <Mouse size={16} className="text-champagne" />
             <span className="text-[10px] uppercase tracking-[0.4em] text-ivory/50 font-medium">Scroll to Zoom</span>
          </div>
        </div>

        <div className="w-full max-w-4xl flex flex-col items-center space-y-4">
           <span className="text-champagne text-[11px] font-bold tracking-[0.5em] italic">180°</span>
           <div className="w-full h-[1px] bg-white/10 relative flex items-center justify-center">
              {/* Degree Scale */}
              <div className="absolute w-full flex justify-between px-0">
                 {[...Array(41)].map((_, i) => (
                   <div key={i} className={`w-[1px] ${i % 10 === 0 ? "h-4 bg-white/30" : "h-1.5 bg-white/10"}`} />
                 ))}
              </div>
              {/* Position Marker */}
              <motion.div 
                animate={{ x: [-20, 20, -20] }}
                transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                className="w-[2px] h-8 bg-champagne shadow-[0_0_20px_rgba(197,160,89,1)] z-10" 
              />
           </div>
           <div className="w-full flex justify-between text-ivory/20 text-[10px] font-bold tracking-[0.3em] mt-2 px-1">
              <span>0°</span>
              <span>360°</span>
           </div>
        </div>
      </div>

      {/* Bottom Icons */}
      <div className="absolute bottom-12 left-12 pointer-events-auto">
         <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-ivory/60 hover:text-ivory cursor-pointer transition-colors backdrop-blur-xl">
            <span className="text-sm font-bold tracking-tighter">N</span>
         </div>
      </div>
      <div className="absolute bottom-12 right-12 pointer-events-auto">
         <div className="w-14 h-14 rounded-full bg-ivory text-matte-black flex items-center justify-center cursor-pointer hover:bg-champagne hover:text-ivory transition-all shadow-[0_20px_40px_rgba(0,0,0,0.5)]">
            <MessageCircle size={22} />
         </div>
      </div>
    </section>
  );
}
