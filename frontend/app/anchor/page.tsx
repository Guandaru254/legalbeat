"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { Send, Plus, Users, Trash2, Percent, AlertCircle, CheckCircle2 } from 'lucide-react';

interface SplitRow {
  email: string;
  role: string;
  share: number;
}

export default function AnchorPage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [splits, setSplits] = useState<SplitRow[]>([
    { email: '', role: 'Producer', share: 100 }
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [totalShare, setTotalShare] = useState(100);

  // Recalculate aggregate split total automatically whenever rows shift
  useEffect(() => {
    const sum = splits.reduce((acc, curr) => acc + (curr.share || 0), 0);
    setTotalShare(sum);
    
    if (sum !== 100 && splits.length > 0) {
      setError(`Mathematical Imbalance: Split total must be exactly 100%. Current total: ${sum}%`);
    } else {
      setError(null);
    }
  }, [splits]);

  const addPartner = () => {
    // Intelligently calculate remaining pool to save artist manual calculation time
    const remaining = Math.max(0, 100 - totalShare);
    setSplits([...splits, { email: '', role: 'Artist', share: remaining }]);
  };

  const removePartner = (index: number) => {
    if (splits.length === 1) return; // Prevent removing the final anchor node
    const updated = splits.filter((_, i) => i !== index);
    setSplits(updated);
  };

  const updateSplitRow = (index: number, key: keyof SplitRow, value: string | number) => {
    const updated = [...splits];
    if (key === 'share') {
      updated[index][key] = Number(value);
    } else {
      updated[index][key] = value as string;
    }
    setSplits(updated);
  };

  const handleFinalize = async () => {
    if (totalShare !== 100) {
      setError("Cannot finalize protocol: Core equation does not resolve to 100%.");
      return;
    }
    
    setLoading(false);
    setError(null);
    setLoading(true);

    try {
      // Direct integration with the atomic transaction backend endpoint
      await api.post('assets/', { title, splits });
      router.push('/vault');
    } catch (err: any) {
      // Pull back explicit backend validation message if returned
      const backendMessage = err?.response?.data?.splits || err?.response?.data?.title;
      setError(backendMessage || "Refinery Connection Timeout. Protocol processing aborted.");
      setLoading(false);
    }
  };

  return (
    <main className="max-w-4xl mx-auto p-6 md:p-10 pb-32 text-white">
      <h1 className="text-4xl md:text-5xl font-black uppercase italic mb-12 tracking-tighter">
        Initialize_Anchor
      </h1>
      
      <div className="space-y-16">
        {/* STEP 1: IDENTITY */}
        <section className="border-b border-white/5 pb-12">
          <label className="text-[10px] text-zinc-400 font-mono uppercase tracking-[0.4em] mb-4 block">
            01_Project_Identity
          </label>
          <input 
            type="text"
            value={title} 
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-transparent border-none text-4xl md:text-6xl font-black outline-none placeholder:text-zinc-900 text-white tracking-tight focus:ring-0 uppercase" 
            placeholder="PROJECT_NAME"
            required
          />
        </section>

        {/* STEP 2: GOVERNANCE / SPLITS */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <label className="text-[10px] text-zinc-400 font-mono uppercase tracking-[0.4em]">
              02_Stakeholder_Map
            </label>
            <button 
              type="button"
              onClick={addPartner} 
              className="text-[10px] bg-zinc-900 border border-white/10 px-3 py-1.5 font-bold uppercase flex items-center gap-2 hover:bg-white hover:text-black transition-all"
            >
              <Plus size={12} /> Add_Partner
            </button>
          </div>

          {/* Dynamic Grid Layout */}
          <div className="grid gap-3">
            {splits.map((s, i) => (
              <div key={i} className="flex flex-col sm:flex-row gap-3 p-4 bg-zinc-950 border border-white/5 sm:items-center relative group">
                <div className="flex items-center gap-3 flex-1">
                  <Users size={16} className="text-zinc-600 hidden sm:block" />
                  <input 
                    type="email"
                    placeholder="partner@email.com" 
                    value={s.email}
                    required
                    className="bg-zinc-900 sm:bg-transparent border border-white/5 sm:border-none p-2 sm:p-0 w-full outline-none text-sm font-mono placeholder:text-zinc-700" 
                    onChange={(e) => updateSplitRow(i, 'email', e.target.value)}
                  />
                </div>
                
                <div className="flex items-center justify-between gap-4">
                  <select 
                    value={s.role}
                    onChange={(e) => updateSplitRow(i, 'role', e.target.value)}
                    className="bg-zinc-900 border border-white/10 text-[10px] font-black uppercase tracking-wider text-zinc-300 p-2 outline-none focus:border-zinc-500 rounded-none cursor-pointer"
                  >
                    <option value="Producer">Producer</option>
                    <option value="Artist">Artist</option>
                    <option value="Writer">Writer</option>
                    <option value="Contributor">Contributor</option>
                  </select>

                  <div className="flex items-center gap-2 bg-zinc-900 border border-white/5 px-2">
                    <input 
                      type="number" 
                      min="0"
                      max="100"
                      placeholder="0" 
                      value={s.share === 0 ? '' : s.share}
                      className="w-12 bg-transparent text-right font-mono text-sm py-2 outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" 
                      onChange={(e) => updateSplitRow(i, 'share', e.target.value)}
                    />
                    <Percent size={12} className="text-zinc-600" />
                  </div>

                  <button 
                    type="button"
                    onClick={() => removePartner(i)}
                    disabled={splits.length === 1}
                    className="text-zinc-600 hover:text-red-500 disabled:opacity-30 disabled:hover:text-zinc-600 transition-colors p-1"
                    title="Remove Stakeholder"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* METRIC SYSTEM RADAR PANEL */}
        <section className="bg-zinc-950 border border-white/5 p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="font-mono text-xs">
            <span className="text-zinc-500">AGGREGATE MATRIX SUM:</span>{' '}
            <span className={`font-bold ${totalShare === 100 ? 'text-green-400' : 'text-red-400'}`}>
              {totalShare}% / 100%
            </span>
          </div>
          
          {error && (
            <div className="flex items-center gap-2 text-red-400 text-xs font-mono bg-red-950/30 border border-red-900/50 p-2.5 w-full md:w-auto">
              <AlertCircle size={14} className="flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {!error && title && (
            <div className="flex items-center gap-2 text-green-400 text-xs font-mono bg-green-950/20 border border-green-900/30 p-2.5">
              <CheckCircle2 size={14} />
              <span>Mathematical Consensus Verified</span>
            </div>
          )}
        </section>

        {/* SYSTEM INITIATOR FOOTER ACTUATOR BUTTON */}
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-black/80 backdrop-blur-md border-t border-white/5 md:relative md:p-0 md:bg-transparent md:border-none z-50">
          <button 
            onClick={handleFinalize}
            disabled={!title || totalShare !== 100 || loading}
            className="w-full bg-white text-black disabled:bg-zinc-900 disabled:text-zinc-600 p-6 font-black uppercase tracking-[0.3em] transition-all flex items-center justify-center gap-4 hover:bg-zinc-200"
          >
            {loading ? 'Executing_Anchor_Protocol...' : 'Finalize_Anchor'} 
            <Send size={16} />
          </button>
        </div>
      </div>
    </main>
  );
}