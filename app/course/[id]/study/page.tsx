"use client";

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Brain, CheckCircle, Loader2 } from 'lucide-react';
import { useUser } from '@/context/UserContext';

export default function StudyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { user } = useUser();
  const [data, setData] = useState<{ title: string; content: string; keyPoints: string[] } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
      if (!user) return;

      let topicName = "";
      switch (id) {
        case "history": topicName = "Історія України"; break;
        case "math": topicName = "Математика"; break;
        case "ukr_mova": topicName = "Українська мова"; break;
        case "english": topicName = "Англійська мова"; break;
        case "physics": topicName = "Фізика"; break;
        case "biology": topicName = "Біологія"; break;
        default: topicName = id;
      }

      try {
        const res = await fetch('/api/summary', {
          method: 'POST',
          body: JSON.stringify({ topic: topicName, grade: user.grade }),
          headers: { 'Content-Type': 'application/json' }
        });
        const result = await res.json();
        setData(result);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchSummary();
  }, [id, user]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#09090b] flex flex-col items-center justify-center text-white">
        <Loader2 size={48} className="animate-spin text-indigo-500 mb-4" />
        <h2 className="text-xl font-bold">AI готує конспект...</h2>
      </div>
    );
  }

  if (!data) return <div className="text-white p-10">Помилка завантаження.</div>;

  return (
    <div className="min-h-screen bg-[#09090b] text-white p-6 md:p-12 font-sans flex justify-center">
      <div className="max-w-3xl w-full">

        <div className="mb-8 flex items-center gap-4">
          <Link href="/" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition">
             <ArrowLeft />
          </Link>
          <span className="text-gray-400 uppercase text-xs font-bold tracking-widest">Smart Learning</span>
        </div>

        <div className="bg-[#121214] border border-white/10 rounded-3xl p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px]"></div>

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-indigo-500/20 text-indigo-400 rounded-xl flex items-center justify-center">
                <Brain size={24} />
              </div>
              <h1 className="text-3xl font-bold">{data.title}</h1>
            </div>

            <div className="text-lg text-gray-300 leading-relaxed mb-8 whitespace-pre-wrap">
              {data.content}
            </div>

            <div className="bg-white/5 rounded-2xl p-6 mb-8 border border-white/5">
              <h3 className="text-indigo-400 font-bold mb-4 uppercase text-sm tracking-wider flex items-center gap-2">
                <CheckCircle size={16}/> Запам'ятай це:
              </h3>
              <ul className="space-y-3">
                {data.keyPoints.map((point, i) => (
                  <li key={i} className="flex gap-3 text-gray-300">
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-2.5 shrink-0"></span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <Link 
              href={`/course/${id}`}
              className="block w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-xl text-center transition shadow-lg shadow-indigo-900/20"
            >
              Я готовий перездати тест! 🚀
            </Link>

          </div>
        </div>

      </div>
    </div>
  );
}