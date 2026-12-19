import React from 'react';
import {
  BookOpen,
  Clock,
  Calendar,
  ArrowRight,
  ChevronLeft,
  Lightbulb,
  Sparkles,
  Tag,
} from 'lucide-react';
import { GUIDE_ARTICLES, GuideArticle, getArticleBySlug } from '../data/articles';

interface GuidesListProps {
  onNavigate: (path: string) => void;
  isFullPage?: boolean;
}

export const GuidesList: React.FC<GuidesListProps> = ({ onNavigate, isFullPage = false }) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <section className={isFullPage ? 'space-y-8 animate-in fade-in' : 'space-y-6'}>
      {isFullPage && (
        <nav className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
          >
            الرئيسية
          </a>
          <ChevronLeft className="w-3.5 h-3.5" />
          <span className="font-bold text-slate-800 dark:text-slate-200">الدليل والمقالات</span>
        </nav>
      )}

      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="inline-block text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
          مكتبة المعرفة والإرشادات
        </span>
        {isFullPage ? (
          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">
            الدليل والمقالات التعليمية
          </h1>
        ) : (
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            أدلة ومقالات عملية لنتائج أدق
          </h2>
        )}
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          شروحات مفصلة ونصائح مجربة حول استخراج النصوص العربية، قراءة الخط اليدوي، رقمنة الفواتير، تنسيق ملفات PDF، وحماية خصوصية مستنداتك.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {GUIDE_ARTICLES.map((article) => (
          <article
            key={article.slug}
            className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between shadow-2xs hover:border-emerald-500/70 hover:shadow-md transition-all"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-lg border border-emerald-200/80 dark:border-emerald-800/80">
                  {article.category}
                </span>
                <span className="flex items-center gap-1 text-slate-400">
                  <Clock className="w-3 h-3" />
                  {article.readTimeMinutes} دقائق قراءة
                </span>
              </div>

              <h3 className="font-extrabold text-base text-slate-900 dark:text-white leading-snug group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                <a
                  href={`/guides/${article.slug}`}
                  onClick={(e) => handleLinkClick(e, `/guides/${article.slug}`)}
                >
                  {article.title}
                </a>
              </h3>

              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {article.excerpt}
              </p>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="flex items-center gap-1 text-[11px] text-slate-400 font-mono">
                <Calendar className="w-3 h-3" />
                {article.publishedDate}
              </span>
              <a
                href={`/guides/${article.slug}`}
                onClick={(e) => handleLinkClick(e, `/guides/${article.slug}`)}
                className="font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 flex items-center gap-1"
              >
                <span>قراءة الدليل</span>
                <ChevronLeft className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>

      {!isFullPage && (
        <div className="text-center pt-1">
          <a
            href="/guides"
            onClick={(e) => handleLinkClick(e, '/guides')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:border-emerald-500 text-slate-800 dark:text-slate-200 text-xs font-bold transition-colors shadow-2xs"
          >
            <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>تصفح جميع الأدلة والمقالات ({GUIDE_ARTICLES.length})</span>
          </a>
        </div>
      )}
    </section>
  );
};

interface ArticleDetailProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export const ArticleDetail: React.FC<ArticleDetailProps> = ({ slug, onNavigate }) => {
  const article: GuideArticle | undefined = getArticleBySlug(slug);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  if (!article) {
    return (
      <div className="max-w-2xl mx-auto text-center py-16 space-y-4">
        <BookOpen className="w-12 h-12 text-slate-400 mx-auto" />
        <h1 className="text-2xl font-black text-slate-900 dark:text-white">المقال غير موجود</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          عذراً، لم يتم العثور على المقال المطلوب. يمكنك تصفح باقي الأدلة المتوفرة.
        </p>
        <a
          href="/guides"
          onClick={(e) => handleLinkClick(e, '/guides')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
        >
          العودة إلى الدليل والمقالات
        </a>
      </div>
    );
  }

  const relatedArticles = GUIDE_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in">
      {/* Breadcrumb */}
      <nav className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="hover:text-emerald-600 dark:hover:text-emerald-400"
        >
          الرئيسية
        </a>
        <ChevronLeft className="w-3.5 h-3.5" />
        <a
          href="/guides"
          onClick={(e) => handleLinkClick(e, '/guides')}
          className="hover:text-emerald-600 dark:hover:text-emerald-400"
        >
          الدليل والمقالات
        </a>
        <ChevronLeft className="w-3.5 h-3.5" />
        <span className="text-slate-800 dark:text-slate-200 font-semibold truncate max-w-[220px] sm:max-w-none">
          {article.shortTitle}
        </span>
      </nav>

      {/* Main Article */}
      <article className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-sm space-y-7">
        <header className="space-y-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
              {article.category}
            </span>
            <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
              <Calendar className="w-3.5 h-3.5" />
              {article.publishedDate}
            </span>
            <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
              <Clock className="w-3.5 h-3.5" />
              وقت القراءة: {article.readTimeMinutes} دقائق
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white leading-snug">
            {article.title}
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {article.excerpt}
          </p>
        </header>

        <div className="space-y-7">
          {article.sections.map((section, idx) => (
            <section key={idx} className="space-y-3">
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, pIdx) => (
                <p
                  key={pIdx}
                  className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-loose"
                >
                  {p}
                </p>
              ))}
              {section.bullets && (
                <ul className="space-y-2 pr-5 list-disc marker:text-emerald-500 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {section.bullets.map((b, bIdx) => (
                    <li key={bIdx}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {article.tipBox && (
          <div className="p-5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/70 flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="font-bold text-sm text-emerald-900 dark:text-emerald-200">
                {article.tipBox.title}
              </h3>
              <p className="text-xs sm:text-sm text-emerald-900/80 dark:text-emerald-300/90 leading-relaxed">
                {article.tipBox.content}
              </p>
            </div>
          </div>
        )}

        {/* Tags */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2">
          <Tag className="w-3.5 h-3.5 text-slate-400" />
          {article.keywords.map((kw, idx) => (
            <span
              key={idx}
              className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium"
            >
              {kw}
            </span>
          ))}
        </div>

        {/* CTA to Tool */}
        <div className="p-5 rounded-2xl bg-gradient-to-l from-emerald-600 to-teal-700 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-right space-y-1">
            <h3 className="font-extrabold text-base flex items-center justify-center sm:justify-start gap-2">
              <Sparkles className="w-4 h-4" />
              <span>جرّب هذه النصائح عملياً الآن</span>
            </h3>
            <p className="text-xs text-emerald-50/90">
              ارفع صورتك أو أنشئ مستنداً نصياً وجرّب أدوات الاستخراج والتعديل وتحويل PDF مجاناً.
            </p>
          </div>
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="shrink-0 px-5 py-2.5 rounded-xl bg-white text-emerald-800 hover:bg-emerald-50 font-extrabold text-xs flex items-center gap-1.5 shadow-sm transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
            <span>فتح أداة بصيرة OCR</span>
          </a>
        </div>
      </article>

      {/* Related Articles */}
      <section className="space-y-4">
        <h2 className="text-lg font-black text-slate-900 dark:text-white">مقالات وأدلة ذات صلة</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {relatedArticles.map((rel) => (
            <a
              key={rel.slug}
              href={`/guides/${rel.slug}`}
              onClick={(e) => handleLinkClick(e, `/guides/${rel.slug}`)}
              className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 transition-all space-y-2"
            >
              <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                {rel.category}
              </span>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white leading-snug">
                {rel.shortTitle}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                {rel.excerpt}
              </p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};
