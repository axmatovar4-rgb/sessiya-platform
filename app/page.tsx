'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Logo from '@/components/Logo';

declare global {
  interface Window {
    Telegram?: {
      WebApp: any;
    };
  }
}

export default function HomePage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const initTelegramAuth = async () => {
      try {
        // Wait for Telegram WebApp to load
        await new Promise(resolve => setTimeout(resolve, 500));

        if (typeof window === 'undefined' || !window.Telegram?.WebApp) {
          setError('Telegram WebApp SDK yuklanmadi. Iltimos, Telegram orqali kirishni qayta urinib ko\'ring.');
          setIsLoading(false);
          return;
        }

        const tg = window.Telegram.WebApp;
        tg.ready();
        tg.expand();

        // Set theme
        tg.setHeaderColor('#0A0A0F');
        tg.setBackgroundColor('#0A0A0F');

        const initData = tg.initData;

        if (!initData) {
          setError('Iltimos, ilovani Telegram Mini App orqali oching.');
          setIsLoading(false);
          return;
        }

        // Validate with backend
        const response = await fetch('/api/auth/validate', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ initData }),
        });

        if (!response.ok) {
          throw new Error('Autentifikatsiya xatosi');
        }

        const data = await response.json();

        // Save user data to sessionStorage
        sessionStorage.setItem('user', JSON.stringify(data.user));
        sessionStorage.setItem('isAdmin', JSON.stringify(data.isAdmin));

        // Redirect to home
        if (data.isAdmin) {
          router.push('/admin');
        } else {
          router.push('/home');
        }
      } catch (err: any) {
        console.error('Auth error:', err);
        setError(err.message || 'Autentifikatsiya xatosi yuz berdi');
        setIsLoading(false);
      }
    };

    initTelegramAuth();
  }, [router]);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="text-center space-y-6 max-w-md">
          <Logo className="justify-center" />
          <div className="glass-strong rounded-2xl p-8 space-y-4">
            <div className="text-6xl">⚠️</div>
            <h2 className="text-xl font-semibold text-red-400">Xatolik</h2>
            <p className="text-gray-300">{error}</p>
            <p className="text-sm text-gray-400">
              Iltimos, ilovani Telegram Mini App orqali oching yoki @sessiya_bot botiga yozing.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-6">
          <Logo className="justify-center" />
          <div className="spinner mx-auto" />
          <p className="text-gray-400">Yuklanmoqda...</p>
        </div>
      </div>
    );
  }

  return null;
}
