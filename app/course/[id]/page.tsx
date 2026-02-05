"use client";

import React, { useState, useEffect, use } from 'react';
import { ArrowLeft, CheckCircle, XCircle, AlertCircle, ChevronRight, Zap, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { useUser } from '@/context/UserContext';

interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export default function QuizPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { user, refreshUser } = useUser();

  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchQuiz = async () => {
      if (!user) return;

      try {
        let topicName = "";

        switch (id) {
          case "history": topicName = "Історія України"; break;
          case "math": topicName = "Математика (Алгебра/Геометрія)"; break;
          case "ukr_mova": topicName = "Українська мова"; break;
          case "english": topicName = "Англійська мова"; break;
          case "physics": topicName = "Фізика"; break;
          case "biology": topicName = "Біологія"; break;
          case "geography": topicName = "Географія"; break;
          case "chemistry": topicName = "Хімія"; break;
          default: topicName = "Загальна ерудиція";
        }

        const res = await fetch('/api/quiz', {
          method: 'POST',
          body: JSON.stringify({
            topic: topicName,
            grade: user.grade
          }),
          headers: { 'Content-Type': 'application/json' }
        });

        const data = await res.json();
        if (data.error) throw new Error(data.error);

        setQuestions(data);
        setLoading(false);
      } catch (error) {
        console.error("Помилка:", error);
        setLoading(false);
      }
    };

    fetchQuiz();
  }, [id, user]);
  const saveToDatabase = async () => {
    if (!user) return;
    setSaving(true);

    let topicName = id;
    if (id === "math") topicName = "Математика";
    if (id === "history") topicName = "Історія";

    const coins = score * 10;

    await supabase.from('quiz_results').insert([{
      user_id: user.id,
      topic: topicName,
      score: score,
      coins_earned: coins
    }]);

    await supabase.from('users')
      .update({ total_coins: user.total_coins + coins })
      .eq('id', user.id);

    await refreshUser();
    setSaving(false);
    setShowResult(true);
  };

  const handleCheck = () => {
    if (selectedOption === null) return;
    setIsAnswered(true);
    if (selectedOption === questions[currentQIndex].correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQIndex < questions.length - 1) {
      setCurrentQIndex(currentQIndex + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      saveToDatabase();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#09090b] flex flex-col items-center justify-center text-white">
        <Loader2 size={48} className="animate-spin text-indigo-500 mb-4" />
        <h2 className="text-xl font-bold">
          GenAI шукає завдання для {user?.grade || "..."} класу...
        </h2>
      </div>
    );
  }

  if (showResult) {
    return (
      <div className="min-h-screen bg-[#09090b] text-white flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-[#121214] border border-white/10 rounded-3xl p-8 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-indigo-500/10 blur-[50px]"></div>
          <div className="relative z-10">
            <div className="w-20 h-20 bg-yellow-500/20 text-yellow-400 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl border border-yellow-500/30">🏆</div>
            <h1 className="text-3xl font-bold mb-2">Тест завершено!</h1>
            <p className="text-gray-400 mb-8">Результат: {score} з {questions.length}</p>

            <div className="flex items-center justify-center gap-3 bg-white/5 rounded-xl p-4 mb-8">
              <Zap className="text-yellow-400" />
              <span className="font-bold text-xl">+{score * 10} XP</span>
            </div>

            <Link href={`/course/${id}/study`} className="block w-full bg-white/10 text-indigo-400 hover:bg-white/20 font-bold py-3 rounded-xl mb-3 transition border border-indigo-500/30">
              📖 Отримати конспект (AI)
            </Link>

            <Link href="/" className="block w-full bg-white text-black font-bold py-4 rounded-xl hover:scale-[1.02] transition">
              На головну
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const question = questions[currentQIndex];
  const progress = ((currentQIndex) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-[#09090b] text-white font-sans p-4 md:p-8 flex flex-col items-center">
      <div className="w-full max-w-2xl flex items-center gap-4 mb-8">
        <Link href="/" className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition"><ArrowLeft size={20} /></Link>
        <div className="flex-1">
          <div className="flex justify-between text-xs text-gray-400 mb-2 uppercase font-bold tracking-wider">
            <span>Питання {currentQIndex + 1} з {questions.length}</span>
            <span>{user?.grade} Клас • {id}</span>
          </div>
          <div className="w-full bg-gray-800 h-2 rounded-full overflow-hidden">
            <div className="bg-indigo-500 h-2 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      </div>

      <div className="w-full max-w-2xl">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 leading-tight">{question.text}</h2>
        <div className="space-y-3 mb-8">
          {question.options.map((option, index) => {
            let styleClass = "border-white/10 hover:bg-white/5";
            if (selectedOption === index) styleClass = "border-indigo-500 bg-indigo-500/10 ring-1 ring-indigo-500";
            if (isAnswered) {
              if (index === question.correctAnswer) styleClass = "border-green-500 bg-green-500/10 text-green-400 ring-1 ring-green-500";
              else if (index === selectedOption) styleClass = "border-red-500 bg-red-500/10 text-red-400 ring-1 ring-red-500";
              else styleClass = "border-white/5 opacity-50";
            }
            return (
              <button key={index} disabled={isAnswered} onClick={() => setSelectedOption(index)} className={`w-full text-left p-5 rounded-2xl border transition-all duration-200 font-medium text-lg flex items-center justify-between group ${styleClass}`}>
                <span>{option}</span>
                {isAnswered && index === question.correctAnswer && <CheckCircle size={20} className="text-green-500" />}
                {isAnswered && index === selectedOption && index !== question.correctAnswer && <XCircle size={20} className="text-red-500" />}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-6 mb-8 animate-in fade-in slide-in-from-bottom-4">
            <div className="flex items-center gap-2 text-blue-400 font-bold mb-2"><AlertCircle size={18} /><span>Пояснення AI</span></div>
            <p className="text-gray-300 leading-relaxed">{question.explanation}</p>
          </div>
        )}
      </div>

      <div className="fixed bottom-0 left-0 w-full bg-[#09090b]/80 backdrop-blur-xl border-t border-white/5 p-4 md:p-6 flex justify-center z-50">
        <div className="w-full max-w-2xl">
          {!isAnswered ? (
            <button onClick={handleCheck} disabled={selectedOption === null} className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold py-4 rounded-xl transition shadow-lg">Перевірити</button>
          ) : (
            <button onClick={handleNext} disabled={saving} className="w-full bg-white text-black hover:bg-gray-200 font-bold py-4 rounded-xl transition flex items-center justify-center gap-2">
              {saving ? 'Зберігаю...' : (currentQIndex < questions.length - 1 ? 'Наступне питання' : 'Завершити тест')}
              {!saving && <ChevronRight size={20} />}
            </button>
          )}
        </div>
      </div>
      <div className="h-24"></div>
    </div>
  );
}