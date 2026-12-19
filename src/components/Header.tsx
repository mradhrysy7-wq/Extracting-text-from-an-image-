import React from 'react';
import { 
  FileText, 
  History, 
  HelpCircle, 
  Moon, 
  Sun, 
  Sparkles,
  Camera,
  RotateCcw,
  FileEdit,
  FileDown,
  BookOpen
} from 'lucide-react';

interface HeaderProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  onOpenHistory: () => void;
  historyCount: number;
  onOpenHelp: () => void;
  onReset: () => void;
  onOpenNewTextDocument: () => void;
  onOpenImageToPdf?: () => void;
  hasActiveImage: boolean;
  onNavigate?: (path: string) => void;
  currentPath?: string;
}

export const Header: React.FC<HeaderProps> = ({
  isDarkMode,
  toggleDarkMode,
  onOpenHistory,
  historyCount,
  onOpenHelp,
  onReset,
  onOpenNewTextDocument,
  onOpenImageToPdf,
  hasActiveImage,
  onNavigate,
  currentPath = '/',
}) => {
  return (
    <header className="sticky top-0 z-30 backdrop-blur-md bg-white/90 dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 overflow-x-hidden">
        
        {/* Brand / Logo */}
        <a
          href="/"
          className="flex items-center gap-2 sm:gap-3 cursor-pointer shrink-0"
          onClick={(e) => {
            e.preventDefault();
            onReset();
            if (onNavigate) onNavigate('/');
          }}
        >
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 shrink-0">
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="font-extrabold text-lg sm:text-xl tracking-tight bg-gradient-to-l from-emerald-600 to-teal-800 dark:from-emerald-400 dark:to-teal-200 bg-clip-text text-transparent">
                بصيرة
              </span>
              <span className="hidden sm:inline-block text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded-full font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                OCR الذكي
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 hidden md:block">
              استخراج وقراءة النصوص من الصور ومحرر المستندات وتعديل الحروف
            </p>
          </div>
        </a>

        {/* Action Controls */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          {/* Guides & Articles link */}
          {onNavigate && (
            <a
              href="/guides"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/guides');
              }}
              className={`flex items-center gap-1 p-1.5 sm:px-2.5 sm:py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer shrink-0 border ${
                currentPath.startsWith('/guides')
                  ? 'text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-800'
                  : 'text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border-transparent'
              }`}
              title="الدليل والمقالات التعليمية"
            >
              <BookOpen className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span className="hidden sm:inline">الدليل</span>
            </a>
          )}

          {/* New Text Document / Paste Button */}
          <button
            onClick={onOpenNewTextDocument}
            className="flex items-center gap-1 p-1.5 sm:px-2.5 sm:py-1.5 text-xs font-bold text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/60 hover:bg-purple-100 dark:hover:bg-purple-900/50 border border-purple-200 dark:border-purple-800 rounded-lg transition-colors cursor-pointer shadow-2xs shrink-0"
            title="إنشاء مستند نصي جديد من أي نص منسوخ وتعديل حروفه"
          >
            <FileEdit className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400 shrink-0" />
            <span className="hidden sm:inline">مستند جديد</span>
          </button>

          {hasActiveImage && onOpenImageToPdf && (
            <button
              onClick={onOpenImageToPdf}
              className="flex items-center gap-1 p-1.5 sm:px-2.5 sm:py-1.5 text-xs font-bold text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900/50 border border-rose-200 dark:border-rose-800 rounded-lg transition-colors cursor-pointer shadow-2xs shrink-0"
              title="تحويل الصورة الحالية إلى ملف PDF"
            >
              <FileDown className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400 shrink-0" />
              <span className="hidden sm:inline">تحويل لـ PDF</span>
            </button>
          )}

          {hasActiveImage && (
            <button
              onClick={onReset}
              className="flex items-center gap-1 p-1.5 sm:px-2.5 sm:py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 bg-slate-100 dark:bg-slate-800 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg transition-colors shrink-0"
              title="بدء عملية جديدة وتفريغ الصورة الحالية"
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">صورة جديدة</span>
            </button>
          )}

          {/* History Button */}
          <button
            onClick={onOpenHistory}
            className="relative flex items-center gap-1 p-1.5 sm:px-2.5 sm:py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors shrink-0"
            title="سجل الاستخراجات السابقة"
          >
            <History className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span className="hidden sm:inline">السجل</span>
            {historyCount > 0 && (
              <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-emerald-600 text-white text-[9px] sm:text-[10px] flex items-center justify-center font-bold">
                {historyCount > 9 ? '+9' : historyCount}
              </span>
            )}
          </button>

          {/* Help Button */}
          <button
            onClick={onOpenHelp}
            className="p-1.5 sm:p-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors shrink-0"
            title="دليل الاستخدام ونصائح الدقة"
          >
            <HelpCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>

          {/* Dark / Light Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-1.5 sm:p-2 text-slate-600 dark:text-slate-300 hover:text-amber-500 dark:hover:text-amber-400 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors cursor-pointer active:scale-95 shrink-0"
            title={isDarkMode ? 'التبديل إلى الوضع النهاري (Light Mode)' : 'التبديل إلى الوضع الليلي (Dark Mode)'}
            aria-label={isDarkMode ? 'التبديل إلى الوضع النهاري' : 'التبديل إلى الوضع الليلي'}
          >
            {isDarkMode ? <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 animate-in spin-in-180" /> : <Moon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-700" />}
          </button>
        </div>

      </div>
    </header>
  );
};
