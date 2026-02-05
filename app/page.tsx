"use client";

import { useUser } from "@/context/UserContext";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Zap, Trophy, Loader2, ArrowRight, BookOpen, GraduationCap, MapPin, Flame, Target, Star } from "lucide-react";

const COURSES = [
  { id: "history", title: "Історія України", desc: "Дати, події, постаті", icon: "⚔️", color: "from-orange-500 to-red-600", border: "group-hover:border-orange-500/50" },
  { id: "math", title: "Математика", desc: "Алгебра та Геометрія", icon: "📐", color: "from-blue-500 to-cyan-500", border: "group-hover:border-blue-500/50" },
  { id: "ukr_mova", title: "Укр. мова", desc: "Синтаксис і граматика", icon: "📚", color: "from-pink-500 to-rose-500", border: "group-hover:border-pink-500/50" },
  { id: "english", title: "Англійська", desc: "Vocabulary & Grammar", icon: "🇬🇧", color: "from-indigo-500 to-violet-500", border: "group-hover:border-indigo-500/50" },
  { id: "physics", title: "Фізика", desc: "Закони та формули", icon: "⚡", color: "from-yellow-400 to-amber-500", border: "group-hover:border-yellow-500/50" },
  { id: "biology", title: "Біологія", desc: "Анатомія та еволюція", icon: "🧬", color: "from-green-500 to-emerald-600", border: "group-hover:border-green-500/50" },
];

export default function Home() {
  const { user, loading, registerUser } = useUser();
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState({ name: "", grade: "", city: "" });
  const [isRegistering, setIsRegistering] = useState(false);

  useEffect(() => setMounted(true), []);

  if (loading || !mounted) return <div className="h-screen flex items-center justify-center bg-[#09090b]"><Loader2 className="animate-spin text-indigo-500"/></div>;

  if (!user) {
    return (
      <div className="fixed inset-0 z-[100] bg-[#09090b] text-white flex items-center justify-center p-4">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[120px]"></div>
        
        <div className="max-w-lg w-full bg-[#121214]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-10 relative z-10">
          <div className="flex justify-center mb-6">
             <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center font-black italic text-2xl shadow-xl rotate-3">L</div>
          </div>
          <h1 className="text-3xl font-bold text-center mb-2">Start Your Journey</h1>
          <p className="text-gray-400 text-center mb-8">Створи профіль для доступу до AI навчання.</p>

          <div className="space-y-5">
            <input type="text" placeholder="Твій нікнейм" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-[#09090b] border border-white/10 p-4 rounded-xl focus:border-indigo-500 outline-none text-white"/>
            
            <div className="grid grid-cols-4 gap-2">
              {["8", "9", "10", "11"].map((gr) => (
                <button key={gr} onClick={() => setFormData({...formData, grade: gr})} className={`p-3 rounded-xl border font-bold transition-all ${formData.grade === gr ? "bg-indigo-600 border-indigo-500 text-white" : "bg-[#09090b] border-white/10 text-gray-400 hover:bg-white/5"}`}>{gr}</button>
              ))}
            </div>

            <input type="text" placeholder="Місто" value={formData.city} onChange={(e) => setFormData({...formData, city: e.target.value})} className="w-full bg-[#09090b] border border-white/10 p-4 rounded-xl focus:border-indigo-500 outline-none text-white"/>

            <button onClick={async () => { if(!formData.name || !formData.grade || !formData.city) return; setIsRegistering(true); await registerUser(formData.name, formData.grade, formData.city); setIsRegistering(false); }} disabled={isRegistering || !formData.name} className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-xl transition-all shadow-lg flex justify-center items-center gap-2">
              {isRegistering ? <Loader2 className="animate-spin"/> : "Let's Go 🚀"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-12 max-w-7xl mx-auto space-y-12">

      <div className="flex flex-col md:flex-row gap-6 items-stretch">

        <div className="flex-1 bg-gradient-to-br from-indigo-900/50 to-[#121214] border border-white/10 rounded-3xl p-8 relative overflow-hidden flex flex-col justify-center">
           <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-500/20 blur-[50px]"></div>
           <h1 className="text-3xl md:text-4xl font-bold mb-2 relative z-10">
             З поверненням, {user.username}!
           </h1>
           <p className="text-gray-400 relative z-10">
             Ти в {user.grade} класі. Продовжуй вчитися, щоб підняти свій рейтинг.
           </p>
           <div className="mt-6 flex items-center gap-2">
             <Link href="/leaderboard" className="px-5 py-2.5 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition flex items-center gap-2 text-sm">
               <Trophy size={16}/> Відкрити рейтинг
             </Link>
           </div>
        </div>

        <div className="flex gap-4 md:w-[400px]">
           <div className="flex-1 bg-[#121214] border border-white/10 rounded-3xl p-6 flex flex-col items-center justify-center text-center hover:border-white/20 transition">
              <div className="w-12 h-12 bg-orange-500/10 text-orange-500 rounded-full flex items-center justify-center mb-3">
                <Flame size={24} fill="currentColor" />
              </div>
              <span className="text-3xl font-black">1</span>
              <span className="text-xs text-gray-500 uppercase font-bold">День в ряд</span>
           </div>
           
           <div className="flex-1 bg-[#121214] border border-white/10 rounded-3xl p-6 flex flex-col items-center justify-center text-center hover:border-white/20 transition">
              <div className="w-12 h-12 bg-yellow-500/10 text-yellow-500 rounded-full flex items-center justify-center mb-3">
                <Zap size={24} fill="currentColor" />
              </div>
              <span className="text-3xl font-black">{user.total_coins}</span>
              <span className="text-xs text-gray-500 uppercase font-bold">Всього XP</span>
           </div>
        </div>

      </div>

      <div>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <BookOpen className="text-indigo-500" /> Доступні курси
          </h2>
          <span className="text-sm text-gray-500 font-medium bg-white/5 px-3 py-1 rounded-full">
            Програма {user.grade} класу
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COURSES.map((course) => (
            <Link key={course.id} href={`/course/${course.id}`} className="group">
              <div className={`h-full bg-[#121214] border border-white/10 rounded-[24px] p-6 relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-500/10 ${course.border}`}>

                <div className={`absolute -right-10 -top-10 w-32 h-32 bg-gradient-to-br ${course.color} opacity-0 group-hover:opacity-20 blur-[50px] transition-all duration-500 rounded-full`}></div>

                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-14 h-14 bg-white/5 border border-white/5 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                      {course.icon}
                    </div>
                    <div className="px-2 py-1 bg-white/5 rounded-lg border border-white/5">
                      <ArrowRight size={16} className="text-gray-500 group-hover:text-white transition-colors" />
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2 group-hover:text-indigo-400 transition-colors">{course.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed mb-4">{course.desc}</p>
                  
                  <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-indigo-500 h-full w-0 group-hover:w-1/3 transition-all duration-700"></div>
                  </div>
                  <div className="flex justify-between mt-2 text-[10px] text-gray-500 font-bold uppercase tracking-wider">
                    <span>Progress</span>
                    <span>Start</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
}