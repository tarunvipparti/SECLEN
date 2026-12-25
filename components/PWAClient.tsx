'use client';

import { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';

export function PWAClient() {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    const isDesktop =
      typeof navigator !== 'undefined' && navigator.userAgent.includes('Electron');

    const timer = window.setTimeout(() => {
      setIsOnline(isDesktop ? true : navigator.onLine);
    }, 0);

    if (isDesktop) {
      return () => window.clearTimeout(timer);
    }

    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {
        // Ignore registration errors inside restricted preview iframes
      });
    }

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-sm z-50 flex items-center gap-2.5 rounded-xl bg-amber-600 text-white px-4 py-2.5 text-xs font-medium shadow-lg"
    >
      <WifiOff className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>Offline Mode — Previously opened topics remain readable.</span>
    </div>
  );
}
