"use client"
import React from 'react';
import Link from 'next/link';
import { Fingerprint, LayoutDashboard, Shield, Plus } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/5 p-5">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-[#FF4B3E] flex items-center justify-center rounded-lg group-hover:rotate-12 transition-transform">
            <Fingerprint size={20} className="text-black" />
          </div>
          <span className="text-xl font-black uppercase tracking-tighter italic">LegalBeat</span>
        </Link>

        {/* MENU */}
        <div className="flex items-center gap-8">
          <Link href="/vault" className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-[#FF4B3E] transition-colors flex items-center gap-2">
            <LayoutDashboard size={14} /> My Vault
          </Link>
          <Link href="/anchor" className="bg-white text-black px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest hover:bg-[#FF4B3E] hover:text-white transition-all flex items-center gap-2">
            <Plus size={14} /> New Anchor
          </Link>
        </div>
      </div>
    </nav>
  );
}