"use client"

import React from 'react';
import { Fingerprint, Plus, ShieldCheck, Landmark } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 select-none selection:bg-[#FF4B3E]">
      <div className="text-center space-y-8 max-w-4xl px-4">
        
        {/* THE BRAND ICON PROTOCOL EMBLEM */}
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-[#FF4B3E] flex items-center justify-center rounded-2xl rotate-3 shadow-[0_0_30px_rgba(255,75,62,0.15)] hover:rotate-0 transition-transform duration-300 cursor-pointer">
            <Fingerprint size={40} className="text-black" />
          </div>
        </div>
        
        {/* CORE HERO DECLARATION */}
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.95] italic">
          PIONEERING CREATIVE <br /> 
          <span className="text-[#FF4B3E] not-italic">SOVEREIGNTY.</span>
        </h1>
        
        {/* MISSION SUB-TEXT */}
        <p className="text-zinc-500 text-base md:text-lg max-w-xl mx-auto font-medium leading-relaxed">
          The simplest way to turn creative projects into bank-ready digital assets. Secure your IP in 60 seconds.
        </p>

        {/* CTA ANCHOR PIPELINE */}
        <div className="pt-6">
          <Link 
            href="/anchor" 
            className="bg-[#FF4B3E] text-white px-10 py-5 rounded-full font-black uppercase text-xs tracking-[0.2em] hover:bg-white hover:text-black hover:shadow-[0_0_40px_rgba(255,255,255,0.2)] transition-all duration-300 inline-flex items-center gap-3 active:scale-95"
          >
            Start New Anchor <Plus size={16} strokeWidth={3} />
          </Link>
        </div>

        {/* TRAP-LOOP DEPLOYMENT PILLARS */}
        <div className="grid grid-cols-3 gap-4 md:gap-8 pt-20 max-w-2xl mx-auto border-t border-white/5">
          <div className="space-y-3 group cursor-crosshair">
            <ShieldCheck className="mx-auto text-zinc-600 group-hover:text-[#FF4B3E] transition-colors duration-300" size={22} />
            <p className="text-[9px] uppercase font-bold tracking-[0.2em] text-zinc-500 group-hover:text-zinc-300 transition-colors">Legal Shield</p>
          </div>
          
          <div className="space-y-3 group cursor-crosshair">
            <Landmark className="mx-auto text-zinc-600 group-hover:text-[#FF4B3E] transition-colors duration-300" size={22} />
            <p className="text-[9px] uppercase font-bold tracking-[0.2em] text-zinc-500 group-hover:text-zinc-300 transition-colors">Bank Ready</p>
          </div>
          
          <div className="space-y-3 group cursor-crosshair">
            <Fingerprint className="mx-auto text-zinc-600 group-hover:text-[#FF4B3E] transition-colors duration-300" size={22} />
            <p className="text-[9px] uppercase font-bold tracking-[0.2em] text-zinc-500 group-hover:text-zinc-300 transition-colors">Sovereign</p>
          </div>
        </div>

      </div>
    </main>
  );
}