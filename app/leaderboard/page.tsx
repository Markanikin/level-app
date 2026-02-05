"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Trophy, Zap } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function LeaderboardPage() {
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchResults() {
      const { data } = await supabase
        .from('quiz_results')
        .select(`
          *,
          users ( username )
        `)
        .order('created_at', { ascending: false })
        .limit(20);

      setResults(data || []);
      setLoading(false);
    }
    fetchResults();
  }, []);

  return (
    <div className="min-h-screen bg-[#09090b] text-white p-6 md:p-12 font-sans">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-10">
          <Link href="/" className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition"><ArrowLeft size={24} /></Link>
          <h1 className="text-3xl font-bold flex items-center gap-3"><Trophy className="text-yellow-500" />Історія успіхів</h1>
        </div>
        <div className="bg-[#121214] border border-white/10 rounded-3xl overflow-hidden divide-y divide-white/5">
          {loading ? <div className="p-10 text-center text-gray-500">Завантаження...</div> : results.map((item) => (
            <div key={item.id} className="p-5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                 <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center font-bold">
                   {item.users?.username[0] || "?"}
                 </div>
                 <div>
                   <h3 className="font-bold text-lg">{item.users?.username || "Анонім"}</h3>
                   <p className="text-sm text-gray-500">{item.topic} • {item.score} бал.</p>
                 </div>
              </div>
              <div className="flex items-center gap-1 text-yellow-400 font-bold text-xl">
                 <Zap size={18} fill="currentColor" /> +{item.coins_earned}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}