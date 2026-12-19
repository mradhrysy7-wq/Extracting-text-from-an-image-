import React from 'react';
import {
  X,
  FileDown,
  Share2,
  Copy,
  Check,
  Printer,
  Loader2,
  SlidersHorizontal,
  Eye,
  AlertCircle,
  ZoomIn,
  ZoomOut,
  RectangleVertical,
  RectangleHorizontal,
  Scan,
} from 'lucide-react';
import {
  PDF_BACKGROUND_PRESETS,
  PDF_PAPER_DIMENSIONS_MM,
  PDF_MARGIN_LABEL,
  PdfPaperSize,
  PdfOrientation,
  PdfMarginSize,
} from '../../utils/textExport';

export type PdfModalTab = 'settings' | 'preview';

interface PdfModalShellProps {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  iconBgClass?: string;
  onClose: () => void;
  activeTab: PdfModalTab;
  onTabChange: (tab: PdfModalTab) => void;
  settingsContent: React.ReactNode;
  previewContent: React.ReactNode;
  previewMeta: string;
  previewZoom: 'fit' | 'actual';
  onTogglePreviewZoom: () => void;
  errorMessage?: string | null;
  onDismissError?: () => void;
  onDownload: () => void;
  onShare: () => void;
  onCopy: () => void;
  onPrint: () => void;
  isDownloading: boolean;
  isSharing: boolean;
  isCopying: boolean;
  isCopied: boolean;
  downloadLabel?: string;
}

export const PdfModalShell: React.FC<PdfModalShellProps> = ({
  title,
  subtitle,
  icon,
  iconBgClass = 'bg-emerald-600 shadow-emerald-600/20',
  onClose,
  activeTab,
  onTabChange,
  settingsContent,
  previewContent,
  previewMeta,
  previewZoom,
  onTogglePreviewZoom,
  errorMessage,
  onDismissError,
  onDownload,
  onShare,
  onCopy,
  onPrint,
  isDownloading,
  isSharing,
  isCopying,
  isCopied,
  downloadLabel = 'تحميل PDF',
}) => {
  const isBusy = isDownloading || isSharing || isCopying;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5 bg-slate-950/75 backdrop-blur-sm animate-in fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="relative w-full max-w-6xl h-[94dvh] sm:h-[90vh] max-h-[900px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
        {/* Header */}
        <header className="shrink-0 flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`w-10 h-10 rounded-xl text-white flex items-center justify-center shadow-sm shrink-0 ${iconBgClass}`}
            >
              {icon}
            </div>
            <div className="min-w-0">
              <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-slate-100 truncate">
                {title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate tabular-nums">
                {subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            aria-label="إغلاق النافذة"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        {/* Mobile View Switcher */}
        <div className="lg:hidden shrink-0 px-4 py-2 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60">
          <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800/80">
            <button
              type="button"
              onClick={() => onTabChange('settings')}
              className={`h-9 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'settings'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
              <span>التخصيص</span>
            </button>
            <button
              type="button"
              onClick={() => onTabChange('preview')}
              className={`h-9 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'preview'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <Eye className="w-3.5 h-3.5 shrink-0" />
              <span>المعاينة</span>
            </button>
          </div>
        </div>

        {/* Workspace Body: Independent Scrolling Controls + Contrasting Preview Stage */}
        <div className="flex-1 min-h-0 flex flex-col lg:grid lg:grid-cols-12 overflow-hidden">
          {/* Controls Column */}
          <aside
            className={`${
              activeTab === 'settings' ? 'flex flex-col flex-1 min-h-0' : 'hidden'
            } lg:flex lg:flex-col lg:col-span-5 xl:col-span-4 lg:border-l border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-y-auto pdf-scrollbar`}
          >
            <div className="p-4 sm:p-5 divide-y divide-slate-200 dark:divide-slate-800 space-y-0">
              {settingsContent}
            </div>
          </aside>

          {/* Preview Studio Stage */}
          <section
            className={`${
              activeTab === 'preview' ? 'flex flex-col flex-1 min-h-0' : 'hidden'
            } lg:flex lg:flex-col lg:col-span-7 xl:col-span-8 min-h-0 pdf-preview-stage`}
          >
            {/* Stage Toolbar */}
            <div className="shrink-0 flex items-center justify-between gap-3 px-4 sm:px-6 py-2.5 border-b border-slate-300/70 dark:border-slate-700/60 bg-white/75 dark:bg-slate-900/75 backdrop-blur-xs text-xs">
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 min-w-0">
                <Eye className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span className="font-semibold truncate">معاينة حية</span>
                <span className="text-slate-400 dark:text-slate-500" aria-hidden="true">·</span>
                <span className="text-slate-500 dark:text-slate-400 truncate tabular-nums">
                  {previewMeta}
                </span>
              </div>

              <button
                type="button"
                onClick={onTogglePreviewZoom}
                className="h-7 px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                title={previewZoom === 'fit' ? 'تكبير للحجم الفعلي' : 'ملاءمة الشاشة'}
              >
                {previewZoom === 'fit' ? (
                  <>
                    <ZoomIn className="w-3.5 h-3.5 shrink-0" />
                    <span>100%</span>
                  </>
                ) : (
                  <>
                    <ZoomOut className="w-3.5 h-3.5 shrink-0" />
                    <span>ملاءمة</span>
                  </>
                )}
              </button>
            </div>

            {/* Scrollable Paper Area */}
            <div className="flex-1 min-h-0 overflow-auto pdf-scrollbar p-4 sm:p-8 flex items-start justify-center">
              {previewContent}
            </div>
          </section>
        </div>

        {/* Inline Error Banner */}
        {errorMessage && (
          <div className="shrink-0 px-4 sm:px-6 py-2.5 bg-rose-50 dark:bg-rose-950/60 border-t border-rose-200 dark:border-rose-900 flex items-center justify-between gap-3 text-xs text-rose-700 dark:text-rose-200">
            <div className="flex items-center gap-2 min-w-0">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span className="truncate">{errorMessage}</span>
            </div>
            {onDismissError && (
              <button
                type="button"
                onClick={onDismissError}
                className="text-rose-600 dark:text-rose-300 hover:underline font-medium shrink-0 cursor-pointer"
              >
                إخفاء
              </button>
            )}
          </div>
        )}

        {/* Consolidated Single Action Footer */}
        <footer className="shrink-0 px-4 sm:px-6 py-3 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="h-10 px-4 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            إغلاق
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onPrint}
              disabled={isBusy}
              className="h-10 px-3.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              <Printer className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" />
              <span className="hidden sm:inline">طباعة</span>
            </button>

            <button
              type="button"
              onClick={onCopy}
              disabled={isBusy}
              className={`h-10 px-3.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                isCopied
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border-slate-300 dark:border-slate-700'
              }`}
            >
              {isCopying ? (
                <Loader2 className="w-4 h-4 animate-spin shrink-0" />
              ) : isCopied ? (
                <Check className="w-4 h-4 shrink-0" />
              ) : (
                <Copy className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" />
              )}
              <span>{isCopied ? 'تم النسخ' : 'نسخ PDF'}</span>
            </button>

            <button
              type="button"
              onClick={onShare}
              disabled={isBusy}
              className="h-10 px-4 rounded-xl text-xs font-semibold text-teal-800 dark:text-teal-200 bg-teal-50 dark:bg-teal-950/60 hover:bg-teal-100 dark:hover:bg-teal-900/60 border border-teal-200 dark:border-teal-800 flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              {isSharing ? (
                <Loader2 className="w-4 h-4 animate-spin shrink-0" />
              ) : (
                <Share2 className="w-4 h-4 shrink-0" />
              )}
              <span>{isSharing ? 'جاري التجهيز...' : 'مشاركة'}</span>
            </button>

            <button
              type="button"
              onClick={onDownload}
              disabled={isBusy}
              className="h-10 px-5 rounded-xl text-xs sm:text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 shadow-sm flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
            >
              {isDownloading ? (
                <Loader2 className="w-4 h-4 animate-spin shrink-0" />
              ) : (
                <FileDown className="w-4 h-4 shrink-0" />
              )}
              <span>{isDownloading ? 'جاري الحفظ...' : downloadLabel}</span>
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
};

interface ControlSectionProps {
  title: string;
  trailing?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export const ControlSection: React.FC<ControlSectionProps> = ({
  title,
  trailing,
  children,
  className = '',
}) => (
  <div className={`py-4 first:pt-0 last:pb-0 space-y-3 ${className}`}>
    <div className="flex items-center justify-between gap-2">
      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">{title}</h4>
      {trailing}
    </div>
    {children}
  </div>
);

interface BackgroundColorGridProps {
  value: string;
  onChange: (color: string) => void;
  label?: string;
}

export const BackgroundColorGrid: React.FC<BackgroundColorGridProps> = ({
  value,
  onChange,
  label = 'لون خلفية الصفحة',
}) => (
  <ControlSection
    title={label}
    trailing={
      <label className="flex items-center gap-1.5 h-7 px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 cursor-pointer hover:border-emerald-500 transition-colors">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-4 h-4 rounded-sm cursor-pointer border-0 bg-transparent p-0"
          aria-label="اختيار لون مخصص للخلفية"
        />
        <span className="font-mono text-[11px] text-slate-700 dark:text-slate-200 uppercase tabular-nums">
          {value}
        </span>
      </label>
    }
  >
    <div className="grid grid-cols-2 gap-2">
      {PDF_BACKGROUND_PRESETS.map((preset) => {
        const isSelected = value.toLowerCase() === preset.color.toLowerCase();
        return (
          <button
            key={preset.id}
            type="button"
            onClick={() => onChange(preset.color)}
            className={`min-h-[42px] px-3 py-2 rounded-xl border flex items-center gap-2.5 text-right transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
              isSelected
                ? 'border-emerald-600 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200'
                : 'border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-800/50 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <span
              className="w-5 h-5 rounded-md shrink-0 border border-slate-300 dark:border-slate-600"
              style={{ backgroundColor: preset.color }}
              aria-hidden="true"
            />
            <span className="text-xs font-medium leading-tight flex-1">{preset.name}</span>
            {isSelected && (
              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            )}
          </button>
        );
      })}
    </div>
  </ControlSection>
);

interface PageLayoutControlsProps {
  pageSize: PdfPaperSize | 'fit_image';
  onPageSizeChange: (size: PdfPaperSize | 'fit_image') => void;
  allowFitImage?: boolean;
  orientation: 'auto' | PdfOrientation;
  onOrientationChange: (orientation: 'auto' | PdfOrientation) => void;
  allowAutoOrientation?: boolean;
  margin: PdfMarginSize;
  onMarginChange: (margin: PdfMarginSize) => void;
}

export const PageLayoutControls: React.FC<PageLayoutControlsProps> = ({
  pageSize,
  onPageSizeChange,
  allowFitImage = false,
  orientation,
  onOrientationChange,
  allowAutoOrientation = false,
  margin,
  onMarginChange,
}) => {
  const sizes: Array<{ id: PdfPaperSize | 'fit_image'; label: string; meta: string }> = [
    { id: 'a4', label: PDF_PAPER_DIMENSIONS_MM.a4.label, meta: PDF_PAPER_DIMENSIONS_MM.a4.meta },
    { id: 'a5', label: PDF_PAPER_DIMENSIONS_MM.a5.label, meta: PDF_PAPER_DIMENSIONS_MM.a5.meta },
    { id: 'letter', label: PDF_PAPER_DIMENSIONS_MM.letter.label, meta: PDF_PAPER_DIMENSIONS_MM.letter.meta },
  ];
  if (allowFitImage) {
    sizes.push({ id: 'fit_image', label: 'ملائمة الصورة', meta: 'بدون هوامش' });
  }

  return (
    <ControlSection title="إعدادات الورقة والهوامش">
      {/* Paper Size */}
      <div className="space-y-1.5">
        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 block">
          مقاس الورق
        </span>
        <div className={`grid gap-1.5 ${allowFitImage ? 'grid-cols-2' : 'grid-cols-3'}`}>
          {sizes.map((size) => {
            const active = pageSize === size.id;
            return (
              <button
                key={size.id}
                type="button"
                onClick={() => onPageSizeChange(size.id)}
                className={`py-2 px-2 rounded-xl border text-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                  active
                    ? 'border-emerald-600 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200'
                    : 'border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span className="block text-xs font-bold whitespace-nowrap">{size.label}</span>
                <span className="block text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums whitespace-nowrap">
                  {size.meta}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Orientation */}
      {pageSize !== 'fit_image' && (
        <div className="space-y-1.5">
          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 block">
            اتجاه الصفحة
          </span>
          <div className={`grid gap-1.5 ${allowAutoOrientation ? 'grid-cols-3' : 'grid-cols-2'}`}>
            {allowAutoOrientation && (
              <button
                type="button"
                onClick={() => onOrientationChange('auto')}
                className={`h-9 px-2 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                  orientation === 'auto'
                    ? 'border-emerald-600 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200'
                    : 'border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Scan className="w-3.5 h-3.5 shrink-0" />
                <span>تلقائي</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onOrientationChange('portrait')}
              className={`h-9 px-2 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                orientation === 'portrait'
                  ? 'border-emerald-600 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200'
                  : 'border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <RectangleVertical className="w-3.5 h-3.5 shrink-0" />
              <span>عمودي</span>
            </button>
            <button
              type="button"
              onClick={() => onOrientationChange('landscape')}
              className={`h-9 px-2 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                orientation === 'landscape'
                  ? 'border-emerald-600 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200'
                  : 'border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <RectangleHorizontal className="w-3.5 h-3.5 shrink-0" />
              <span>أفقي</span>
            </button>
          </div>
        </div>
      )}

      {/* Margins */}
      {pageSize !== 'fit_image' && (
        <div className="space-y-1.5">
          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 block">
            الهوامش
          </span>
          <div className="grid grid-cols-4 gap-1.5">
            {(['none', 'small', 'normal', 'wide'] as PdfMarginSize[]).map((m) => {
              const active = margin === m;
              const info = PDF_MARGIN_LABEL[m];
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => onMarginChange(m)}
                  className={`py-2 px-1 rounded-xl border text-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                    active
                      ? 'border-emerald-600 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200'
                      : 'border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="block text-xs font-semibold whitespace-nowrap">{info.label}</span>
                  <span className="block text-[10px] text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
                    {info.meta}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </ControlSection>
  );
};
