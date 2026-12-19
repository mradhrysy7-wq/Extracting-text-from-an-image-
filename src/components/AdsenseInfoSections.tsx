import React, { useState } from 'react';
import {
  HelpCircle,
  ChevronDown,
  ChevronUp,
  BookOpen,
  GraduationCap,
  Briefcase,
  FileSpreadsheet,
  Camera,
  CheckCircle2,
} from 'lucide-react';
import { GuidesList } from './GuidesView';

interface AdsenseInfoSectionsProps {
  onNavigate: (path: string) => void;
}

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: 'كيف يعمل استخراج النصوص من الصور في منصة بصيرة؟',
    answer:
      'تعتمد بصيرة على محركات ذكاء اصطناعي متعددة الوسائط تفهم السياق البصري واللغوي معاً. عند رفع الصورة، تُحدَّد الأسطر والفقرات وتُستخرج الحروف العربية واللاتينية مع دعم علامات التشكيل وتنسيق الفقرات والجداول تلقائياً.',
  },
  {
    question: 'هل الخدمة مجانية بالكامل أم تتطلب اشتراكاً؟',
    answer:
      'الخدمة مجانية ولا تتطلب إنشاء حساب أو تسجيل دخول أو إدخال بيانات دفع. يمكنك رفع الصور واستخراج النصوص وتحويل الصور إلى PDF وتعديل المستندات مباشرة من متصفحك.',
  },
  {
    question: 'هل يتم تخزين صوري أو مستنداتي على الخادم؟',
    answer:
      'تتم معالجة الصور بشكل مؤقت وفوري عبر اتصال مشفر (HTTPS)، ولا نحتفظ بأرشيف دائم لصورك. كما يُحفظ سجل الاستخراجات محلياً داخل متصفحك فقط، وتُحذف روابط مشاركة PDF المؤقتة تلقائياً بعد 48 ساعة.',
  },
  {
    question: 'ما هي دقة التعرف على الخطوط المكتوبة بخط اليد؟',
    answer:
      'تدعم المنصة وضعاً مخصصاً لقراءة الخط اليدوي والملاحظات العربية. تعتمد الدقة النهائية على وضوح الخط وتباين الحبر مع الورق والإضاءة، ويفضّل دائماً مراجعة الأسماء والأرقام والتواريخ عبر وضع المقارنة.',
  },
  {
    question: 'هل يمكن استخراج الجداول والفواتير بتنسيق منظم؟',
    answer:
      'نعم، تتوفر أوضاع مخصصة للفواتير والإيصالات لاستخراج الأصناف والأسعار والضريبة والإجمالي، ووضع للجداول لتحويل الأعمدة والصفوف إلى صيغة منظمة (Markdown) جاهزة للنسخ.',
  },
  {
    question: 'ما هي صيغ الملفات المدعومة للرفع والتصدير؟',
    answer:
      'يدعم الرفع صيغ الصور الشائعة مثل JPG و PNG و WEBP و SVG و HEIC إضافة إلى الالتقاط المباشر بالكاميرا أو اللصق من الحافظة. ويمكن تصدير النتيجة بصيغة PDF (مع تخصيص لون الخلفية والمقاس) أو Word (.doc) أو نص (.txt) أو Markdown (.md).',
  },
];

export const AdsenseInfoSections: React.FC<AdsenseInfoSectionsProps> = ({ onNavigate }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="space-y-14 my-12 pt-8 border-t border-slate-200 dark:border-slate-800">
      {/* 1. How It Works Section */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="inline-block text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
            طريقة العمل
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            كيف تستخرج النصوص من الصور في 3 خطوات؟
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            واجهة مباشرة وواضحة لتحويل أي مستند ورقي أو صورة إلى نص رقمي أو ملف PDF جاهز للمشاركة.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs space-y-3 hover:border-emerald-500 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-black flex items-center justify-center text-lg">
              1
            </div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">رفع الصورة أو لصق النص</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              اسحب وأفلت الصورة، أو التقطها بالكاميرا، أو الصقها من الحافظة. ويمكنك أيضاً لصق أي نص جاهز لتعديل حروفه أو تحويله مباشرة إلى PDF.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs space-y-3 hover:border-emerald-500 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300 font-black flex items-center justify-center text-lg">
              2
            </div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">الضبط والمعالجة الذكية</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              اختر نوع المستند (نص شامل، خط يدوي، جداول، أو فاتورة)، وعدّل التدوير والتباين عند الحاجة، ثم ابدأ الاستخراج للحصول على نص منسق.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs space-y-3 hover:border-emerald-500 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-black flex items-center justify-center text-lg">
              3
            </div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">التحرير والتصدير والمشاركة</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              عدّل الحروف والكلمات، ترجم أو لخّص النص، استمع إليه صوتياً، أو صدّره بصيغة PDF بخلفية مخصصة أو Word أو TXT أو Markdown.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Practical Use Cases */}
      <section className="space-y-5">
        <div className="text-center max-w-2xl mx-auto space-y-1.5">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            لمن صُممت منصة بصيرة؟
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            أدوات عملية تخدم احتياجات الدراسة والعمل المكتبي اليومي والبحث العلمي.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5">
            <div className="w-9 h-9 rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400 flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">الطلاب والباحثون</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              اقتباس فقرات من الكتب الورقية والمراجع الجامعية، تحويل ملاحظات المحاضرات المكتوبة بخط اليد إلى ملخصات، وتصديرها بصيغة Word أو PDF مريحة للقراءة الليلية.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">المحاسبون وأصحاب المشاريع</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              رقمنة الفواتير الحرارية قبل بهتانها، استخراج تفاصيل الأصناف والضريبة والمجموع النهائي، وتحويل الجداول المصورة إلى جداول نصية منظمة.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5">
            <div className="w-9 h-9 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center">
              <Briefcase className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">صنّاع المحتوى والكتّاب</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              تنظيف النصوص العربية المنسوخة من الإنترنت، توحيد الهمزات وتبديل الحروف المتشابهة (ى/ي و ة/ه)، وضبط المسافات والأسطر خلال ثوانٍ.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Quick Comparison / Best Practices Table */}
      <section className="bg-gradient-to-br from-emerald-50/50 via-teal-50/30 to-slate-50 dark:from-emerald-950/20 dark:via-teal-950/10 dark:to-slate-900 p-6 sm:p-8 rounded-3xl border border-emerald-200/80 dark:border-emerald-800/60 space-y-5">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
            لماذا يختلف التعرف الضوئي الحديث عن الأدوات التقليدية؟
          </h2>
        </div>

        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          اعتمدت برامج الـ OCR القديمة لعقود على مطابقة القوالب الصورية الثابتة، وهو ما كان يؤدي إلى ضعف شديد في قراءة الحروف العربية بسبب اتصالها وتعدد أشكال الحرف حسب موقعه في الكلمة، إضافة إلى النقاط والحركات. في المقابل، تستخدم منصة <strong>بصيرة</strong> فهماً بصرياً ولغوياً للسياق يمكّنها من قراءة الكلمات المقطوعة والخطوط المائلة والفواتير الباهتة مع الحفاظ على ترتيب الفقرات وعلامات الترقيم.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs border-collapse bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
            <thead className="bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200">
              <tr>
                <th className="p-3 font-bold">نوع المستند</th>
                <th className="p-3 font-bold">الوضع المقترح</th>
                <th className="p-3 font-bold">أفضل إعداد قبل البدء</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-600 dark:text-slate-300">
              <tr>
                <td className="p-3 font-semibold">صفحة كتاب أو مقال</td>
                <td className="p-3">نص شامل / مستند منسق</td>
                <td className="p-3">إضاءة متساوية وتفعيل تصحيح المسافات</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">دفتر أو ملاحظات يدوية</td>
                <td className="p-3">خط يدوي وملاحظات</td>
                <td className="p-3">تصوير كل صفحة وحدها مع زاوية عمودية</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">فاتورة حرارية باهتة</td>
                <td className="p-3">فاتورة / إيصال</td>
                <td className="p-3">استخدام فلتر "تباين عالي" قبل الاستخراج</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">جدول بيانات أو قائمة أسعار</td>
                <td className="p-3">جداول وبيانات</td>
                <td className="p-3">ضبط التدوير إذا كانت الصفحة مائلة أفقياً</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">بطاقة عمل (كرت شخصي)</td>
                <td className="p-3">بطاقة عمل</td>
                <td className="p-3">تقريب الكاميرا على حدود البطاقة فقط</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="pt-1 flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-300">
          <span className="flex items-center gap-1.5">
            <Camera className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            تصوير مباشر من كاميرا الجوال
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            دعم العربية والإنجليزية والتشكيل
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            تصدير PDF بخلفيات ألوان مخصصة
          </span>
        </div>
      </section>

      {/* 4. Editorial Guides & Articles Section (Substantial Publisher Content) */}
      <GuidesList onNavigate={onNavigate} isFullPage={false} />

      {/* 5. Comprehensive FAQ Section */}
      <section className="space-y-4">
        <div className="text-center max-w-xl mx-auto space-y-1">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white flex items-center justify-center gap-2">
            <HelpCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <span>الأسئلة الشائعة</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            إجابات واضحة حول الدقة، صيغ التصدير، وحماية خصوصية مستنداتك.
          </p>
        </div>

        <div className="space-y-2.5 max-w-3xl mx-auto">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden transition-all shadow-2xs"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-4 text-right flex items-center justify-between gap-3 text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer"
                >
                  <span>{faq.question}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 shrink-0 text-emerald-500" />
                  ) : (
                    <ChevronDown className="w-4 h-4 shrink-0 text-slate-400" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 pt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800 animate-in fade-in">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
