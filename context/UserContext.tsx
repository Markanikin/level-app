"use client";

import { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

interface User {
  id: string;
  username: string;
  grade: string;
  city: string;
  total_coins: number;
}

interface UserContextType {
  user: User | null;
  loading: boolean;
  registerUser: (username: string, grade: string, city: string) => Promise<void>;
  refreshUser: () => Promise<void>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initUser = async () => {
      try {
        const storedId = localStorage.getItem('level_app_user_id');
        
        if (storedId) {
          const { data, error } = await supabase
            .from('users')
            .select('*')
            .eq('id', storedId)
            .maybeSingle(); 

          if (error) {
            console.error("Помилка Supabase:", error.message);
          }

          if (data) {
            setUser(data);
          } else {
            console.warn("Користувача не знайдено, очищуємо кеш.");
            localStorage.removeItem('level_app_user_id');
            setUser(null);
          }
        }
      } catch (err) {
        console.error("Критична помилка ініціалізації:", err);
      } finally {
        setLoading(false);
      }
    };

    initUser();
  }, []);

  const registerUser = async (username: string, grade: string, city: string) => {
    try {
      const { data, error } = await supabase
        .from('users')
        .insert([{ 
          username, 
          grade, 
          city,
          total_coins: 0 
        }])
        .select()
        .single();

      if (error) throw error;

      if (data) {
        localStorage.setItem('level_app_user_id', data.id);
        setUser(data);
      }
    } catch (err) {
      console.error("Помилка реєстрації:", err);
      alert("Не вдалося створити профіль. Спробуйте ще раз.");
    }
  };

  const refreshUser = async () => {
    if (!user) return;
    const { data } = await supabase.from('users').select('*').eq('id', user.id).maybeSingle();
    if (data) setUser(data);
  };

  return (
    <UserContext.Provider value={{ user, loading, registerUser, refreshUser }}>
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used within a UserProvider');
  return context;
};