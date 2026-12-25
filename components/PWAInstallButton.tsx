'use client';

import { useState } from 'react';
import { Download, Monitor, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '@/hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'header' | 'hero' | 'footer';
}

export function PWAInstallButton({ variant = 'header' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, platform, install } = usePWAInstall();
  const [guideOpen, setGuideOpen] = useState(false);

  if (isInstalled) return null;

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setGuideOpen(true);
  };

  const buttonClass =
    variant === 'hero'
      ? 'inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer'
      : variant === 'footer'
        ? 'inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900 font-medium transition-colors cursor-pointer'
        : 'inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer';

  const label =
    variant === 'hero'
      ? isInstallable
        ? 'Install App'
        : 'Install on Android / iOS / Windows'
      : 'Install App';

  return (
    <>
      <button type="button" onClick={handleClick} className={buttonClass}>
        <Download className="w-3.5 h-3.5" aria-hidden="true" />
        <span>{label}</span>
      </button>

      {guideOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="install-guide-title"
          onClick={() => setGuideOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-xl p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="install-guide-title" className="text-lg font-bold text-slate-900">
                  Install SecLens on Any Device
                </h2>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  Runs full-screen like a native app with offline reading across Android, iPhone/iPad, and Windows.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setGuideOpen(false)}
                aria-label="Close install instructions"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-700 leading-relaxed">
              <div
                className={`p-3.5 rounded-xl border space-y-1 ${
                  platform === 'android'
                    ? 'bg-blue-50/70 border-blue-200'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-slate-900">
                  <Smartphone className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                  <span>Android (Chrome / Edge)</span>
                </div>
                <p>
                  Tap the menu (<strong>⋮</strong>) in the top-right corner, then choose{' '}
                  <strong>Install app</strong> or <strong>Add to Home screen</strong>.
                </p>
              </div>

              <div
                className={`p-3.5 rounded-xl border space-y-1 ${
                  platform === 'ios'
                    ? 'bg-blue-50/70 border-blue-200'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-slate-900">
                  <Share className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                  <span>iPhone / iPad (Safari)</span>
                </div>
                <p>
                  Tap the <strong>Share</strong> icon in Safari, scroll down, and tap{' '}
                  <strong>Add to Home Screen</strong> → <strong>Add</strong>.
                </p>
              </div>

              <div
                className={`p-3.5 rounded-xl border space-y-1 ${
                  platform === 'windows'
                    ? 'bg-blue-50/70 border-blue-200'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-slate-900">
                  <Monitor className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                  <span>Windows (Edge / Chrome)</span>
                </div>
                <p>
                  Click the <strong>Install icon</strong> in the right side of the address bar (or menu →{' '}
                  <strong>Apps</strong> → <strong>Install SecLens</strong>) to pin it to your taskbar or Start menu.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setGuideOpen(false)}
              className="w-full py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
}
