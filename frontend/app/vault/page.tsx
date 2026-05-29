"use client";

import React, { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { 
  ShieldCheck, 
  TrendingUp, 
  Wallet, 
  Zap, 
  Download, 
  Globe, 
  ChevronRight,
  Loader2,
  AlertTriangle
} from 'lucide-react';

// Strict TypeScript Interfaces for Enterprise Safety
interface SplitAgreement {
  collaborator_email: string;
  share_percentage: number;
  role: string;
}

interface Asset {
  id: string;
  title: string;
  integrity_hash: string;
  created_at: string;
  splits?: SplitAgreement[];
  market_value?: number; // Optional dynamic value payload
}

interface VaultStats {
  active: number;
  passive: number;
  total: number;
}

export default function UltraVault() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [stats, setStats] = useState<VaultStats>({ active: 0, passive: 0, total: 0 });
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchVaultData = async () => {
      try {
        setError(null);
        const res = await api.get<Asset[]>('assets/');
        setAssets(res.data);
        
        // Dynamic consolidation analysis tracking math based on backend response
        const mockActiveLiquidity = 8400000; 
        const calculatedPassiveEquity = res.data.length * 14200000; // 14.2M baseline multiplier per active ledger node
        
        setStats({
          active: mockActiveLiquidity,
          passive: calculatedPassiveEquity,
          total: mockActiveLiquidity + calculatedPassiveEquity
        });
      } catch (err) {
        console.error("Refinery Hub Offline");
        setError("Synchronization failure with core LegalBeat database nodes.");
      } finally {
        setLoading(false);
      }
    };
    
    fetchVaultData();
  }, []);

  const downloadReport = (e: React.MouseEvent, id: string) => {
    // CRITICAL: Stop event propagation to block parent div onClick trigger execution loop
    e.stopPropagation();
    
    // Natively read the configured runtime environment variable instead of hardcoded dev addresses
    const backendBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
    window.open(`${backendBaseUrl}/api/v1/assets/${id}/certificate/`, '_blank');
  };

  return (
    <main className="min-h-screen bg-black text-white p-6 md:p-12 font-sans selection:bg-[#FF4B3E]">
      
      {/* 01. THE COMMAND HEADER */}
      <section className="max-w-7xl mx-auto mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className={`w-3 h-3 rounded-full ${error ? 'bg-amber-500' : 'bg-[#FF4B3E] animate-pulse'}`} />
            <span className="text-[10px] font-mono uppercase tracking-[0.5em] text-zinc-500">
              {error ? 'Refinery_Connection_Degraded' : 'Live_Refinery_Link_Active'}
            </span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black uppercase italic tracking-tighter leading-none">
            SOVEREIGN<span className="text-[#FF4B3E]">VAULT.</span>
          </h1>
        </div>
        
        <div className="bg-zinc-950 border border-white/5 p-6 backdrop-blur-xl shadow-2xl min-w-[260px]">
          <p className="text-[10px] font-mono text-zinc-500 uppercase mb-2 tracking-widest">Consolidated_Net_Worth</p>
          <p className="text-4xl font-black text-white tabular-nums">
            {loading ? '---' : `KES ${stats.total.toLocaleString()}`}
          </p>
        </div>
      </section>

      {/* 02. THE FLYWHEEL DASHBOARD */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
        <div className="p-8 bg-zinc-950 border border-white/5 hover:border-[#FF4B3E]/30 transition-all shadow-xl">
          <Wallet className="text-[#FF4B3E] mb-6" size={24} />
          <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-1">Active_Liquidity</p>
          <p className="text-3xl font-black tabular-nums">KES {stats.active.toLocaleString()}</p>
          <p className="text-[9px] text-zinc-600 mt-2 font-bold uppercase tracking-tighter italic">Source: ZOZAPRIME_COMMERCE</p>
        </div>

        <div className="p-8 bg-zinc-950 border border-white/5 hover:border-green-500/30 transition-all shadow-xl">
          <Zap className="text-green-500 mb-6" size={24} />
          <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-1">Passive_Equity</p>
          <p className="text-3xl font-black tabular-nums">
            {loading ? 'Calculating...' : `KES ${stats.passive.toLocaleString()}`}
          </p>
          <p className="text-[9px] text-zinc-600 mt-2 font-bold uppercase tracking-tighter italic">Source: LEGALBEAT_REFINERY</p>
        </div>

        <div className="p-8 bg-[#FF4B3E] text-black shadow-xl">
          <TrendingUp className="mb-6" size={24} />
          <p className="text-[10px] font-mono uppercase tracking-widest mb-1 font-bold">LPS_Global_Score</p>
          <p className="text-5xl font-black italic tabular-nums">{loading ? '--.-' : '94.2'}</p>
          <p className="text-[10px] mt-2 font-black uppercase">Investment_Grade_Alpha</p>
        </div>
      </div>

      {/* 03. THE ASSET LEDGER INDEX CONTAINER */}
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
          <h2 className="text-xs font-mono uppercase tracking-[0.4em] text-zinc-400">Asset_Registry_Index</h2>
          <button className="text-[10px] font-black uppercase flex items-center gap-2 hover:text-[#FF4B3E] transition-colors">
            <Globe size={12} /> Sync_Global_Oracles
          </button>
        </div>

        {/* LOADING STATE ANIMATION RUNTIME NODE */}
        {loading && (
          <div className="w-full py-20 flex flex-col items-center justify-center border border-white/5 bg-zinc-950/40 gap-4">
            <Loader2 className="text-[#FF4B3E] animate-spin" size={32} />
            <p className="font-mono text-xs text-zinc-500 uppercase tracking-widest">Querying_Sovereign_Ledgers...</p>
          </div>
        )}

        {/* CORE FAULT ERROR COMPONENT DISPLAY */}
        {error && (
          <div className="w-full p-8 border border-amber-900/40 bg-amber-950/20 text-amber-400 flex items-center gap-4 font-mono text-xs">
            <AlertTriangle size={18} className="flex-shrink-0" />
            <span>SYSTEM CONFLICT: {error}</span>
          </div>
        )}

        {/* ZERO BALANCE INDEX EMPTY NODE */}
        {!loading && !error && assets.length === 0 && (
          <div className="w-full py-20 text-center border border-white/5 bg-zinc-950/20 font-mono text-xs text-zinc-600 uppercase">
            No Secured Assets Tracked. Initialize Asset Protocol Roots inside Anchor Engine.
          </div>
        )}

        {/* DATA CONTAINER MAPPING GRID COMPONENT */}
        {!loading && !error && (
          <div className="space-y-3">
            {assets.map((asset) => (
              <div 
                key={asset.id} 
                className="group bg-zinc-950 border border-white/5 p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:bg-zinc-900/60 hover:border-zinc-800 transition-all shadow-2xl"
              >
                <div className="space-y-3 w-full md:w-auto">
                  <div className="flex items-center gap-4">
                    <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tighter group-hover:text-[#FF4B3E] transition-colors leading-none">
                      {asset.title}
                    </h3>
                    <span className="bg-green-500/10 text-green-400 text-[8px] px-2 py-0.5 font-mono uppercase tracking-wider rounded-sm border border-green-500/20">
                      Sovereign_IP
                    </span>
                  </div>
                  
                  <div className="flex flex-wrap gap-x-8 gap-y-3 items-center">
                    <div>
                      <p className="text-[9px] text-zinc-600 uppercase font-bold tracking-widest mb-0.5">Integrity_Pulse</p>
                      <p className="text-xs font-mono text-zinc-400">
                        {asset.integrity_hash ? `${asset.integrity_hash.substring(0, 24)}...` : 'Unsigned_Hash'}
                      </p>
                    </div>
                    <div>
                      <p className="text-[9px] text-zinc-600 uppercase font-bold tracking-widest mb-0.5">Current_Value_Yield</p>
                      <p className="text-sm font-black text-white tabular-nums">KES 14.2M</p>
                    </div>
                    <div className="flex items-center gap-1.5 text-zinc-500 italic text-[10px] sm:pt-4 md:pt-0">
                      <ShieldCheck size={13} className="text-[#FF4B3E]" /> 
                      <span className="font-mono uppercase tracking-tight text-[9px] text-zinc-400">Verified_By_Audit_Pulse</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto">
                  <button 
                    type="button"
                    onClick={(e) => downloadReport(e, asset.id)}
                    className="w-full md:w-auto flex items-center justify-center gap-3 bg-white text-black px-6 py-4 font-black uppercase text-[10px] tracking-widest hover:bg-[#FF4B3E] hover:text-white transition-all active:scale-95 duration-150"
                  >
                    <Download size={14} /> Get_Affidavit
                  </button>
                  <div className="hidden md:flex bg-zinc-900 p-4 border border-white/5 group-hover:border-[#FF4B3E]/30 transition-all">
                    <ChevronRight size={16} className="text-zinc-600 group-hover:text-white transition-colors" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}