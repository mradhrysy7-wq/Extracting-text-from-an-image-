import React, { useState, useEffect } from 'react';
import { Cookie, Check } from 'lucide-react';

interface CookieBannerProps {
  onOpenPrivacy: () => void;
}

const COOKIE_CONSENT_KEY = 'baseera_cookie_consent_v1';

export const CookieBanner: React.FC<CookieBannerProps> = ({ onOpenPrivacy }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, 'all_accepted');
    setIsVisible(false);
  };

  const handleAcceptEssential = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, 'essential_only');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 p-3 sm:p-5 bg-slate-900/95 dark:bg-slate-950/95 text-white backdrop-blur-md border-t border-slate-800 shadow-2xl animate-in slide-in-from-bottom duration-300">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-start gap-3 max-w-3xl">
          <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 border border-emerald-500/30">
            <Cookie className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-bold text-xs sm:text-sm text-white mb-0.5">
              إشعار ملفات تعريف الارتباط والخصوصية
            </h4>
            <p className="text-slate-300 leading-relaxed text-[11px] sm:text-xs">
              نستخدم ملفات تعريف الارتباط لحفظ تفضيلاتك وتحسين تجربة التصفح وعرض محتوى وإعلانات مناسبة. يمكنك الاطلاع على التفاصيل عبر{' '}
              <a
                href="/privacy"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenPrivacy();
                }}
                className="text-emerald-400 underline font-semibold hover:text-emerald-300"
              >
                سياسة الخصوصية
              </a>
              .
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end">
          <button
            onClick={handleAcceptEssential}
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            الأساسية فقط
          </button>

          <button
            onClick={handleAcceptAll}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md shadow-emerald-600/30 transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Check className="w-3.5 h-3.5" />
            <span>موافق</span>
          </button>
        </div>
      </div>
    </div>
  );
};
