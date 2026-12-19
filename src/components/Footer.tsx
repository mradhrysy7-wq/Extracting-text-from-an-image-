import React from 'react';
import { Sparkles, Shield, FileText, Info, Mail, BookOpen } from 'lucide-react';
import { GUIDE_ARTICLES } from '../data/articles';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="mt-16 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400 text-xs transition-colors">
      {/* Upper Navigation & Links Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Col 1: Brand Info */}
        <div className="space-y-3 md:col-span-1">
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            className="flex items-center gap-2 w-fit"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white shadow-xs">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="font-extrabold text-base text-slate-900 dark:text-white">
              بصيرة OCR
            </span>
          </a>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            منصة عربية لتحويل الصور والمستندات والخط اليدوي إلى نصوص رقمية قابلة للتعديل، مع أدوات تنسيق وتحويل إلى ملفات PDF وأدلة تعليمية عملية.
          </p>
        </div>

        {/* Col 2: Guides & Articles */}
        <div className="space-y-2.5">
          <h4 className="font-bold text-slate-900 dark:text-white text-xs">
            الدليل والمقالات
          </h4>
          <ul className="space-y-1.5 text-xs">
            <li>
              <a
                href="/guides"
                onClick={(e) => handleLink(e, '/guides')}
                className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors flex items-center gap-1"
              >
                <BookOpen className="w-3 h-3 text-emerald-500 shrink-0" />
                <span>جميع الأدلة والمقالات</span>
              </a>
            </li>
            {GUIDE_ARTICLES.slice(0, 4).map((article) => (
              <li key={article.slug}>
                <a
                  href={`/guides/${article.slug}`}
                  onClick={(e) => handleLink(e, `/guides/${article.slug}`)}
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors line-clamp-1"
                >
                  {article.shortTitle}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Site Pages */}
        <div className="space-y-2.5">
          <h4 className="font-bold text-slate-900 dark:text-white text-xs">
            عن المنصة والسياسات
          </h4>
          <ul className="space-y-1.5 text-xs">
            <li>
              <a
                href="/about"
                onClick={(e) => handleLink(e, '/about')}
                className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors flex items-center gap-1"
              >
                <Info className="w-3 h-3 text-emerald-500 shrink-0" />
                <span>من نحن</span>
              </a>
            </li>
            <li>
              <a
                href="/privacy"
                onClick={(e) => handleLink(e, '/privacy')}
                className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors flex items-center gap-1"
              >
                <Shield className="w-3 h-3 text-emerald-500 shrink-0" />
                <span>سياسة الخصوصية</span>
              </a>
            </li>
            <li>
              <a
                href="/terms"
                onClick={(e) => handleLink(e, '/terms')}
                className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors flex items-center gap-1"
              >
                <FileText className="w-3 h-3 text-emerald-500 shrink-0" />
                <span>شروط الاستخدام</span>
              </a>
            </li>
            <li>
              <a
                href="/contact"
                onClick={(e) => handleLink(e, '/contact')}
                className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors flex items-center gap-1"
              >
                <Mail className="w-3 h-3 text-emerald-500 shrink-0" />
                <span>اتصل بنا</span>
              </a>
            </li>
          </ul>
        </div>

        {/* Col 4: Trust & Data Security */}
        <div className="space-y-2.5">
          <h4 className="font-bold text-slate-900 dark:text-white text-xs">
            الخصوصية والأمان
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            تتم معالجة الصور عبر اتصال مشفر دون تخزين دائم للملفات، ويُحفظ سجلك الشخصي محلياً داخل متصفحك فقط مع إمكانية مسحه في أي وقت.
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-100 dark:border-slate-900 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            جميع الحقوق محفوظة © {new Date().getFullYear()} - بصيرة OCR
          </p>
          <div className="flex items-center gap-3">
            <a
              href="/privacy"
              onClick={(e) => handleLink(e, '/privacy')}
              className="hover:text-emerald-600 dark:hover:text-emerald-400"
            >
              الخصوصية
            </a>
            <span>•</span>
            <a
              href="/terms"
              onClick={(e) => handleLink(e, '/terms')}
              className="hover:text-emerald-600 dark:hover:text-emerald-400"
            >
              الشروط
            </a>
            <span>•</span>
            <a
              href="/contact"
              onClick={(e) => handleLink(e, '/contact')}
              className="hover:text-emerald-600 dark:hover:text-emerald-400"
            >
              الدعم
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
