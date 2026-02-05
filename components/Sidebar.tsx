"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { Home, Trophy, BookOpen, Settings, LogOut, Zap } from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();
  const { user } = useUser();

  if (!user) return null;

  const links = [
    { name: "Головна", href: "/", icon: Home },
    { name: "Рейтинг", href: "/leaderboard", icon: Trophy },
    { name: "Курси", href: "/courses", icon: BookOpen },
    { name: "Налаштування", href: "/settings", icon: Settings },
  ];

  return (
    <aside className="hidden md:flex flex-col w-72 h-screen bg-[#09090b] border-r border-white/5 fixed left-0 top-0 z-40 p-6">
      
      {/* ЛОГОТИП */}
      <div className="flex items-center gap-2 mb-12 px-2">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-black italic text-white shadow-[0_0_15px_rgba(79,70,229,0.5)]">
          L
        </div>
        <span className="text-2xl font-black tracking-tighter italic bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
          LEVEL
        </span>
      </div>

      <nav className="flex-1 space-y-2">
        {links.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;
          
          return (
            <Link 
              key={link.href} 
              href={link.href === "/courses" ? "/" : link.href}
              className={`flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 group relative overflow-hidden ${
                isActive 
                  ? "bg-indigo-600/10 text-indigo-400 font-bold" 
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              {isActive && (
                <div className="absolute left-0 top-0 h-full w-1 bg-indigo-500 rounded-r-full"></div>
              )}
              <Icon size={20} className={isActive ? "text-indigo-400" : "group-hover:text-white transition-colors"} />
              <span>{link.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-6 border-t border-white/5">
        <div className="bg-[#121214] p-4 rounded-2xl border border-white/5 flex items-center gap-3 hover:border-indigo-500/30 transition-colors cursor-pointer group">
          <div className="w-10 h-10 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full flex items-center justify-center font-bold text-white shadow-lg">
            {user.username[0].toUpperCase()}
          </div>
          <div className="flex-1 overflow-hidden">
            <h4 className="font-bold text-sm truncate text-white">{user.username}</h4>
            <div className="flex items-center gap-1 text-xs text-yellow-500 font-medium">
              <Zap size={10} fill="currentColor"/> {user.total_coins} XP
            </div>
          </div>
          <LogOut size={16} className="text-gray-500 hover:text-red-500 transition-colors" />
        </div>
      </div>
    </aside>
  );
}