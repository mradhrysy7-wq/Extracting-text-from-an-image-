import React, { useState } from 'react';
import {
  Shield,
  FileText,
  Info,
  Mail,
  CheckCircle2,
  ChevronLeft,
  ArrowRight,
  AlertCircle,
  Loader2,
} from 'lucide-react';

export type StaticPageType = 'privacy' | 'terms' | 'about' | 'contact';

interface StaticPageViewProps {
  page: StaticPageType;
  onNavigate: (path: string) => void;
}

export const StaticPageView: React.FC<StaticPageViewProps> = ({ page, onNavigate }) => {
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('استفسار عام');
  const [contactMessage, setContactMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactError, setContactError] = useState<string | null>(null);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactError(null);
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) {
      setContactError('يرجى تعبئة جميع الحقول المطلوبة.');
      return;
    }

    setIsSending(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: contactName.trim(),
          email: contactEmail.trim(),
          subject: contactSubject,
          message: contactMessage.trim(),
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || 'تعذر إرسال الرسالة حالياً. يرجى المحاولة لاحقاً.');
      }
      setContactSubmitted(true);
      setContactName('');
      setContactEmail('');
      setContactMessage('');
    } catch (err: any) {
      setContactError(err?.message || 'حدث خطأ أثناء إرسال الرسالة.');
    } finally {
      setIsSending(false);
    }
  };

  const pageMeta: Record<StaticPageType, { title: string; subtitle: string; icon: React.ReactNode }> = {
    privacy: {
      title: 'سياسة الخصوصية وملفات تعريف الارتباط',
      subtitle: 'شرح واضح حول كيفية التعامل مع بيانات التصفح والصور المرفوعة وملفات تعريف الارتباط والإعلانات.',
      icon: <Shield className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />,
    },
    terms: {
      title: 'شروط الاستخدام والخدمة',
      subtitle: 'القواعد العامة لاستخدام أدوات بصيرة، حقوق الملكية الفكرية، وحدود المسؤولية.',
      icon: <FileText className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />,
    },
    about: {
      title: 'عن منصة بصيرة OCR',
      subtitle: 'رؤيتنا في تسهيل رقمنة المحتوى العربي وتوفير أدوات عملية ومجانية للطلاب والباحثين وأصحاب الأعمال.',
      icon: <Info className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />,
    },
    contact: {
      title: 'اتصل بنا وفريق الدعم',
      subtitle: 'يسعدنا استقبال أسئلتك، اقتراحاتك لتطوير الأدوات، أو أي بلاغ عن مشكلة فنية.',
      icon: <Mail className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />,
    },
  };

  const current = pageMeta[page];

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="hover:text-emerald-600 dark:hover:text-emerald-400"
        >
          الرئيسية
        </a>
        <ChevronLeft className="w-3.5 h-3.5" />
        <span className="font-bold text-slate-800 dark:text-slate-200">{current.title}</span>
      </nav>

      <article className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
        <header className="space-y-2 pb-5 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center shrink-0">
              {current.icon}
            </div>
            <div>
              <h1 className="text-xl sm:text-3xl font-black text-slate-900 dark:text-white">
                {current.title}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                {current.subtitle}
              </p>
            </div>
          </div>
        </header>

        <div className="space-y-5 text-sm text-slate-700 dark:text-slate-300 leading-loose">
          {page === 'privacy' && (
            <>
              <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl text-emerald-900 dark:text-emerald-200 text-xs sm:text-sm">
                آخر تحديث: <strong>ديسمبر 2026</strong>. نلتزم في منصة <strong>بصيرة OCR</strong> بالشفافية الكاملة تجاه خصوصية زوارنا وبياناتهم.
              </div>

              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">1. خصوصية الصور والمستندات</h2>
                <p>
                  تتم معالجة الصور التي ترفعها لاستخراج النص أو تحويلها إلى ملف PDF بشكل فوري عبر اتصال مشفر (HTTPS). لا نقوم بتخزين صورك الأصلية في قواعد بيانات دائمة ولا نشاركها مع أطراف خارجية لأغراض تجارية. كما يُحفظ سجل الاستخراجات الخاص بك محلياً داخل متصفحك (Local Storage) فقط، ويمكنك مسحه في أي وقت.
                </p>
                <p>
                  عند استخدام ميزة إنشاء رابط مؤقت لمشاركة ملف PDF دون تحميل، يُخزَّن الملف مؤقتاً في ذاكرة الخادم لتوفير الرابط فقط، ويُحذف تلقائياً بعد انتهاء مدة الصلاحية المحددة (48 ساعة).
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">2. ملفات تعريف الارتباط (Cookies) والإعلانات</h2>
                <p>
                  يستخدم الموقع ملفات تعريف الارتباط لتحسين تجربة الاستخدام وحفظ تفضيلاتك (مثل الوضع الليلي أو النهاري). كما قد يعرض الموقع إعلانات مقدمة عبر شركة <strong>Google</strong> وشركائها الإعلانيين:
                </p>
                <ul className="list-disc pr-5 space-y-1.5 text-slate-600 dark:text-slate-400">
                  <li>تستخدم شركة Google، بصفتها مورّداً تابعاً لجهة خارجية، ملفات تعريف الارتباط لعرض الإعلانات على هذا الموقع.</li>
                  <li>يمكّن استخدام ملفات تعريف الارتباط الخاصة بالإعلانات شركة Google وشركاءها من عرض الإعلانات للمستخدمين استناداً إلى زياراتهم لهذا الموقع أو لمواقع أخرى على الإنترنت.</li>
                  <li>
                    يمكن للمستخدمين إيقاف استخدام الإعلانات المخصصة عبر زيارة{' '}
                    <a
                      href="https://adssettings.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-600 dark:text-emerald-400 underline font-semibold"
                    >
                      إعدادات إعلانات Google
                    </a>{' '}
                    أو مراجعة{' '}
                    <a
                      href="https://policies.google.com/technologies/ads"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-600 dark:text-emerald-400 underline font-semibold"
                    >
                      سياسة خصوصية إعلانات Google
                    </a>
                    .
                  </li>
                </ul>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">3. ملفات السجل التقنية</h2>
                <p>
                  مثل معظم المواقع الإلكترونية، يسجل الخادم تلقائياً بيانات تقنية قياسية وغير مُحدِّدة للهوية الشخصية مثل نوع المتصفح، نظام التشغيل، وتاريخ الزيارة، وذلك لغرض الحماية من الإساءة وتحسين سرعة الأداء واستقرار الخدمة.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">4. حقوقك وخيارات التحكم</h2>
                <p>
                  يمكنك التحكم في ملفات تعريف الارتباط أو حذفها في أي وقت من خلال إعدادات متصفحك، كما يمكنك اختيار "الأساسية فقط" عبر لافتة ملفات تعريف الارتباط، أو التواصل معنا عبر صفحة{' '}
                  <a
                    href="/contact"
                    onClick={(e) => handleLinkClick(e, '/contact')}
                    className="text-emerald-600 dark:text-emerald-400 underline font-semibold"
                  >
                    اتصل بنا
                  </a>{' '}
                  لأي استفسار يتعلق بالخصوصية.
                </p>
              </section>
            </>
          )}

          {page === 'terms' && (
            <>
              <div className="p-4 bg-slate-100 dark:bg-slate-800/60 rounded-2xl text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                آخر تحديث: <strong>ديسمبر 2026</strong>. باستخدامك لمنصة بصيرة OCR، فإنك توافق على الشروط والأحكام الموضحة أدناه.
              </div>

              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">1. الاستخدام المقبول</h2>
                <p>
                  تُقدّم أدوات الموقع لمساعدة المستخدمين في قراءة واستخراج النصوص المشروعة وتنسيق المستندات وتحويل الصور إلى PDF. يُحظر استخدام الخدمة لمعالجة محتوى يخالف القانون أو ينتهك حقوق الملكية الفكرية للآخرين أو محاولة تعطيل الخوادم أو إساءة استخدام الواجهات البرمجية.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">2. ملكية المحتوى والنصوص</h2>
                <p>
                  تظل جميع الصور والمستندات والنصوص المستخرجة ملكاً خالصاً لك. لا تدّعي المنصة أي حقوق ملكية على المحتوى الذي تقوم برفعه أو إنشائه. أما تصميم الموقع والمقالات الإرشادية والشيفرات البرمجية فمحمية بحقوق النشر.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">3. إخلاء المسؤولية حول دقة النتائج</h2>
                <p>
                  نسعى لتقديم أعلى دقة ممكنة في استخراج النصوص العربية والإنجليزية والخط اليدوي، إلا أن دقة النتائج قد تتأثر بجودة الإضاءة أو وضوح الخط أو دقة الصورة الأصلية. لذلك تُقدّم الخدمة "كما هي"، ونوصي بمراجعة الأرقام والمستندات الرسمية والقانونية والطبية قبل اعتمادها النهائي.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">4. التعديلات وتوفر الخدمة</h2>
                <p>
                  قد نقوم بتحديث هذه الشروط أو تطوير مزايا المنصة من وقت لآخر لتحسين الجودة وتجربة المستخدم. يسري التحديث فور نشره في هذه الصفحة.
                </p>
              </section>
            </>
          )}

          {page === 'about' && (
            <>
              <div className="p-5 rounded-2xl bg-gradient-to-l from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/20 border border-emerald-200 dark:border-emerald-800/70 space-y-2">
                <h2 className="font-black text-emerald-900 dark:text-emerald-200 text-base sm:text-lg">
                  هدفنا: أدوات عربية متقنة لرقمنة المستندات والنصوص
                </h2>
                <p className="text-xs sm:text-sm text-emerald-900/80 dark:text-emerald-300/90 leading-relaxed">
                  بُنيت منصة <strong>بصيرة OCR</strong> لتقديم حل عربي عملي وسريع لمشكلة طالما واجهها الطلاب والباحثون والموظفون: ضعف أدوات التعرف الضوئي التقليدية في قراءة الحروف العربية المتصلة وعلامات التشكيل والخط اليدوي.
                </p>
              </div>

              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">ماذا تقدم المنصة؟</h2>
                <ul className="list-disc pr-5 space-y-1.5 text-slate-600 dark:text-slate-400">
                  <li>استخراج النصوص من الصور المطبوعة، الكتب، المقالات، واللقطات المصورة بدعم متقدم للغة العربية والإنجليزية.</li>
                  <li>قراءة الخط اليدوي والملاحظات الدراسية، وتنظيم الجداول والفواتير والإيصالات الضريبية.</li>
                  <li>محرر نصوص مدمج مع أدوات تعديل واستبدال الحروف العربية (توحيد الهمزات، ى/ي، ة/ه، وإزالة التشكيل).</li>
                  <li>تحويل الصور والنصوص إلى ملفات PDF قابلة لتخصيص اللون والمقاس والهوامش مع إمكانية المشاركة المباشرة.</li>
                  <li>مكتبة من المقالات والأدلة التطبيقية لمساعدة المستخدمين على تحسين جودة المستندات الرقمية.</li>
                </ul>
              </section>

              <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm">مصممة للعربية أولاً</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    واجهة كاملة من اليمين إلى اليسار مع دعم التشكيل والخطوط العربية الواضحة في المعاينة والطباعة.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm">مجانية وسهلة الوصول</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    لا حاجة لإنشاء حسابات معقدة أو تثبيت برامج ثقيلة؛ تعمل مباشرة من متصفح الهاتف أو الكمبيوتر.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm">تركيز على الخصوصية</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    معالجة فورية عبر اتصال مشفر مع حفظ السجل محلياً على جهاز المستخدم فقط.
                  </p>
                </div>
              </section>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="/guides"
                  onClick={(e) => handleLinkClick(e, '/guides')}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
                >
                  تصفح الأدلة والمقالات
                </a>
                <a
                  href="/contact"
                  onClick={(e) => handleLinkClick(e, '/contact')}
                  className="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold"
                >
                  تواصل معنا
                </a>
              </div>
            </>
          )}

          {page === 'contact' && (
            <>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                استخدم النموذج التالي لإرسال رسالتك إلى إدارة منصة بصيرة. يُرجى كتابة بريدك الإلكتروني بدقة حتى نتمكن من الرد على استفسارك.
              </p>

              {contactSubmitted ? (
                <div className="p-6 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 rounded-2xl text-center space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 dark:text-emerald-400 mx-auto" />
                  <h2 className="font-extrabold text-base text-emerald-950 dark:text-emerald-200">
                    تم استلام رسالتك بنجاح
                  </h2>
                  <p className="text-xs sm:text-sm text-emerald-800 dark:text-emerald-300">
                    شكراً لتواصلك معنا. تم تسجيل رسالتك وسنقوم بمراجعتها والرد عليك في أقرب وقت ممكن.
                  </p>
                  <button
                    type="button"
                    onClick={() => setContactSubmitted(false)}
                    className="mt-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
                  >
                    إرسال رسالة أخرى
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  {contactError && (
                    <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{contactError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        الاسم:
                      </label>
                      <input
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="اسمك الكامل"
                        className="w-full text-sm p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        البريد الإلكتروني:
                      </label>
                      <input
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full text-sm p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      موضوع الرسالة:
                    </label>
                    <select
                      value={contactSubject}
                      onChange={(e) => setContactSubject(e.target.value)}
                      className="w-full text-sm p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="استفسار عام">استفسار عام</option>
                      <option value="مشكلة تقنية">الإبلاغ عن مشكلة تقنية</option>
                      <option value="اقتراح ميزة">اقتراح ميزة أو تحسين</option>
                      <option value="خصوصية وبيانات">استفسار حول الخصوصية</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      نص الرسالة:
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="اكتب تفاصيل رسالتك أو استفسارك هنا..."
                      className="w-full text-sm p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500 resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSending}
                    className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl shadow-md shadow-emerald-600/20 flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {isSending && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>{isSending ? 'جاري الإرسال...' : 'إرسال الرسالة'}</span>
                  </button>
                </form>
              )}
            </>
          )}
        </div>

        <div className="pt-5 border-t border-slate-100 dark:border-slate-800">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-500"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة إلى الصفحة الرئيسية</span>
          </a>
        </div>
      </article>
    </div>
  );
};
