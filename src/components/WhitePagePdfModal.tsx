import React, { useState } from 'react';
import {
  FileText,
  AlignRight,
  AlignCenter,
  AlignJustify,
  Check,
  RotateCcw,
} from 'lucide-react';
import {
  exportWhitePagePdf,
  createWhitePagePdfBlob,
  downloadBlob,
  sharePdfDirectly,
  copyPdfToClipboard,
  getPdfContrastDefaults,
  getPdfFontCss,
  PDF_FONT_OPTIONS,
  PDF_TEXT_TEMPLATES,
  PDF_PAPER_DIMENSIONS_MM,
  PDF_MARGIN_MM,
  PdfPaperSize,
  PdfOrientation,
  PdfMarginSize,
  PdfFontFamily,
  PdfTextTemplate,
  WhitePagePdfOptions,
} from '../utils/textExport';
import { SharePdfModal } from './SharePdfModal';
import {
  PdfModalShell,
  PdfModalTab,
  ControlSection,
  BackgroundColorGrid,
  PageLayoutControls,
} from './pdf/PdfControlsShared';

interface WhitePagePdfModalProps {
  isOpen: boolean;
  onClose: () => void;
  extractedText: string;
  imageThumbnail?: string | null;
}

export const WhitePagePdfModal: React.FC<WhitePagePdfModalProps> = ({
  isOpen,
  onClose,
  extractedText,
  imageThumbnail,
}) => {
  const [docTitle, setDocTitle] = useState('المستند المستخرج');
  const [activeTemplateId, setActiveTemplateId] = useState<string | null>('classic');
  const [fontFamily, setFontFamily] = useState<PdfFontFamily>('cairo');
  const [fontSize, setFontSize] = useState<'small' | 'medium' | 'large'>('medium');
  const [lineHeight, setLineHeight] = useState<'compact' | 'normal' | 'relaxed'>('normal');
  const [alignment, setAlignment] = useState<'right' | 'center' | 'justify'>('right');
  const [backgroundColor, setBackgroundColor] = useState('#ffffff');
  const [customTextColor, setCustomTextColor] = useState<string | null>(null);
  const [customAccentColor, setCustomAccentColor] = useState<string | null>(null);
  const [pageSize, setPageSize] = useState<PdfPaperSize>('a4');
  const [orientation, setOrientation] = useState<PdfOrientation>('portrait');
  const [margin, setMargin] = useState<PdfMarginSize>('normal');
  const [includeDate, setIncludeDate] = useState(true);
  const [includeHeader, setIncludeHeader] = useState(true);
  const [includeImageThumbnail, setIncludeImageThumbnail] = useState(false);

  const [activeTab, setActiveTab] = useState<PdfModalTab>('settings');
  const [previewZoom, setPreviewZoom] = useState<'fit' | 'actual'>('fit');
  const [isDownloading, setIsDownloading] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [isCopying, setIsCopying] = useState(false);
  const [copiedPdfInModal, setCopiedPdfInModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [shareResult, setShareResult] = useState<{
    blob: Blob | null;
    shareUrl?: string;
    downloadUrl?: string;
    fileName: string;
  } | null>(null);

  if (!isOpen) return null;

  const defaults = getPdfContrastDefaults(backgroundColor);
  const resolvedTextColor = customTextColor || defaults.textColor;
  const resolvedAccentColor = customAccentColor || defaults.accentColor;
  const hasCustomColors = customTextColor !== null || customAccentColor !== null;

  const paperDim = PDF_PAPER_DIMENSIONS_MM[pageSize];
  const orientationLabel = orientation === 'landscape' ? 'أفقي' : 'عمودي';
  const dimLabel =
    orientation === 'landscape'
      ? `${paperDim.height} × ${paperDim.width} مم`
      : paperDim.meta;
  const metaSummary = `${paperDim.label} · ${dimLabel} · ${orientationLabel}`;

  const buildOptions = (): WhitePagePdfOptions => ({
    title: docTitle.trim() || undefined,
    text: extractedText,
    fontFamily,
    fontSize,
    lineHeight,
    alignment,
    textColor: resolvedTextColor,
    accentColor: resolvedAccentColor,
    pageSize,
    orientation,
    margin,
    includeDate,
    includeHeader,
    imageThumbnail: includeImageThumbnail && imageThumbnail ? imageThumbnail : null,
    backgroundColor,
  });

  const handleApplyTemplate = (tpl: PdfTextTemplate) => {
    setActiveTemplateId(tpl.id);
    setBackgroundColor(tpl.backgroundColor);
    setCustomTextColor(tpl.textColor);
    setCustomAccentColor(tpl.accentColor);
    setFontFamily(tpl.fontFamily);
  };

  const handleBackgroundChange = (color: string) => {
    const prevIsDark = defaults.isDark;
    const nextIsDark = getPdfContrastDefaults(color).isDark;
    setBackgroundColor(color);
    setActiveTemplateId(null);
    // Reset custom text/accent colors when crossing light/dark boundary to keep readability
    if (prevIsDark !== nextIsDark) {
      setCustomTextColor(null);
      setCustomAccentColor(null);
    }
  };

  const handleDownloadPdf = async () => {
    setErrorMessage(null);
    setIsDownloading(true);
    try {
      const blob = await createWhitePagePdfBlob(buildOptions());
      const safeTitle = (docTitle.trim() || 'مستند_مستخرج').replace(/[\/\\?%*:|"<>]/g, '_');
      downloadBlob(blob, `${safeTitle}.pdf`);
    } catch (err) {
      console.error('Error downloading PDF:', err);
      setErrorMessage('تعذر إنشاء ملف الـ PDF. حاول مرة أخرى أو استخدم خيار الطباعة.');
    } finally {
      setIsDownloading(false);
    }
  };

  const handlePrintPdf = () => {
    setErrorMessage(null);
    exportWhitePagePdf(buildOptions());
  };

  const handleSharePdf = async () => {
    setErrorMessage(null);
    setIsSharing(true);
    try {
      const blob = await createWhitePagePdfBlob(buildOptions());
      const result = await sharePdfDirectly({
        blob,
        title: docTitle.trim() || 'مستند PDF مستخرج',
        text: extractedText,
        attemptNativeShare: true,
      });

      setShareResult({
        blob: result.blob,
        shareUrl: result.shareUrl,
        downloadUrl: result.downloadUrl,
        fileName: result.fileName,
      });
    } catch (err) {
      console.error('Error sharing PDF directly:', err);
      setErrorMessage('تعذر تجهيز رابط المشاركة حالياً. يرجى المحاولة مرة أخرى.');
    } finally {
      setIsSharing(false);
    }
  };

  const handleCopyPdf = async () => {
    setErrorMessage(null);
    setIsCopying(true);
    try {
      const blob = await createWhitePagePdfBlob(buildOptions());
      const result = await sharePdfDirectly({
        blob,
        title: docTitle.trim() || 'مستند PDF مستخرج',
        text: extractedText,
        attemptNativeShare: false,
      });

      await copyPdfToClipboard(
        blob,
        docTitle.trim() || 'مستند PDF مستخرج',
        result.shareUrl || result.downloadUrl
      );
      setCopiedPdfInModal(true);
      setTimeout(() => setCopiedPdfInModal(false), 3000);
    } catch (err) {
      console.error('Error copying PDF in modal:', err);
      setErrorMessage('تعذر نسخ ملف الـ PDF إلى الحافظة في هذا المتصفح.');
    } finally {
      setIsCopying(false);
    }
  };

  // Visual preview scaling
  const aspectRatio =
    orientation === 'landscape'
      ? `${paperDim.height} / ${paperDim.width}`
      : `${paperDim.width} / ${paperDim.height}`;

  const previewWidthClass =
    previewZoom === 'actual'
      ? orientation === 'landscape'
        ? 'w-[960px] shrink-0'
        : 'w-[760px] shrink-0'
      : orientation === 'landscape'
      ? 'w-full max-w-[680px]'
      : pageSize === 'a5'
      ? 'w-full max-w-[440px]'
      : 'w-full max-w-[540px]';

  const previewPaddingPx =
    margin === 'none'
      ? 14
      : Math.round(PDF_MARGIN_MM[margin] * (previewZoom === 'actual' ? 3.2 : 2.1));

  const getFontSizeClass = () => {
    if (previewZoom === 'actual') {
      return fontSize === 'small' ? 'text-[13px]' : fontSize === 'large' ? 'text-[19px]' : 'text-[16px]';
    }
    return fontSize === 'small' ? 'text-xs' : fontSize === 'large' ? 'text-base sm:text-lg' : 'text-sm sm:text-[15px]';
  };

  const getLineHeightValue = () => {
    switch (lineHeight) {
      case 'compact':
        return 1.55;
      case 'relaxed':
        return 2.25;
      case 'normal':
      default:
        return 1.85;
    }
  };

  const getAlignmentClass = () => {
    switch (alignment) {
      case 'center':
        return 'text-center';
      case 'justify':
        return 'text-justify';
      case 'right':
      default:
        return 'text-right';
    }
  };

  const settingsContent = (
    <>
      {/* Quick Ready-Made Templates */}
      <ControlSection title="قوالب تصميم جاهزة">
        <div className="grid grid-cols-2 gap-2">
          {PDF_TEXT_TEMPLATES.map((tpl) => {
            const active = activeTemplateId === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => handleApplyTemplate(tpl)}
                className={`p-2.5 rounded-xl border text-right transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                  active
                    ? 'border-emerald-600 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200'
                    : 'border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-800/50 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="flex items-center gap-1">
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-slate-300 dark:border-slate-600"
                      style={{ backgroundColor: tpl.backgroundColor }}
                    />
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: tpl.accentColor }}
                    />
                  </div>
                  {active && (
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  )}
                </div>
                <span
                  className="block text-xs font-bold leading-snug"
                  style={{ fontFamily: getPdfFontCss(tpl.fontFamily) }}
                >
                  {tpl.name}
                </span>
              </button>
            );
          })}
        </div>
      </ControlSection>

      {/* Document Title */}
      <ControlSection title="عنوان المستند">
        <input
          type="text"
          value={docTitle}
          onChange={(e) => setDocTitle(e.target.value)}
          placeholder="أدخل عنواناً للصفحة (أو اتركه فارغاً)..."
          className="w-full h-10 text-xs sm:text-sm px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
      </ControlSection>

      {/* Arabic Font & Paragraph Formatting */}
      <ControlSection title="الخط وتنسيق الفقرات">
        {/* Arabic Font Family */}
        <div className="space-y-1.5">
          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 block">
            نوع الخط العربي
          </span>
          <div className="grid grid-cols-2 gap-1.5">
            {PDF_FONT_OPTIONS.map((font) => {
              const active = fontFamily === font.id;
              return (
                <button
                  key={font.id}
                  type="button"
                  onClick={() => {
                    setFontFamily(font.id);
                    setActiveTemplateId(null);
                  }}
                  className={`py-2 px-3 rounded-xl border text-right transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                    active
                      ? 'border-emerald-600 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200'
                      : 'border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-800/50 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span
                    className="block text-sm font-bold leading-tight"
                    style={{ fontFamily: font.cssFamily }}
                  >
                    {font.label}
                  </span>
                  <span className="block text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {font.subtitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Font Size */}
        <div className="space-y-1.5">
          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 block">
            حجم الخط
          </span>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { id: 'small' as const, label: 'صغير' },
              { id: 'medium' as const, label: 'متوسط' },
              { id: 'large' as const, label: 'كبير' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFontSize(opt.id)}
                className={`h-9 rounded-xl border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                  fontSize === opt.id
                    ? 'border-emerald-600 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200'
                    : 'border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Line Spacing */}
        <div className="space-y-1.5">
          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 block">
            تباعد الأسطر
          </span>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { id: 'compact' as const, label: 'مضغوط' },
              { id: 'normal' as const, label: 'عادي' },
              { id: 'relaxed' as const, label: 'مريح' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLineHeight(opt.id)}
                className={`h-9 rounded-xl border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                  lineHeight === opt.id
                    ? 'border-emerald-600 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200'
                    : 'border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Text Alignment */}
        <div className="space-y-1.5">
          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 block">
            محاذاة النص
          </span>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { id: 'right' as const, label: 'يمين', Icon: AlignRight },
              { id: 'center' as const, label: 'وسط', Icon: AlignCenter },
              { id: 'justify' as const, label: 'ضبط', Icon: AlignJustify },
            ].map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setAlignment(id)}
                className={`h-9 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                  alignment === id
                    ? 'border-emerald-600 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200'
                    : 'border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>
      </ControlSection>

      {/* Background Color 2-Column Full-Name Grid */}
      <BackgroundColorGrid
        value={backgroundColor}
        onChange={handleBackgroundChange}
        label="لون خلفية الصفحة"
      />

      {/* Custom Text & Header Accent Colors */}
      <ControlSection
        title="ألوان النص والترويسة"
        trailing={
          hasCustomColors ? (
            <button
              type="button"
              onClick={() => {
                setCustomTextColor(null);
                setCustomAccentColor(null);
                setActiveTemplateId(null);
              }}
              className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>استعادة التلقائي</span>
            </button>
          ) : (
            <span className="text-[11px] text-slate-400 dark:text-slate-500">تباين تلقائي</span>
          )
        }
      >
        <div className="grid grid-cols-2 gap-2">
          <label className="h-10 px-2.5 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-800/50 flex items-center justify-between gap-2 cursor-pointer hover:border-emerald-500 transition-colors">
            <span className="text-xs font-medium text-slate-700 dark:text-slate-200 whitespace-nowrap">
              لون النص
            </span>
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400 uppercase tabular-nums hidden sm:inline">
                {resolvedTextColor}
              </span>
              <input
                type="color"
                value={resolvedTextColor}
                onChange={(e) => {
                  setCustomTextColor(e.target.value);
                  setActiveTemplateId(null);
                }}
                className="w-5 h-5 rounded-sm border-0 bg-transparent p-0 cursor-pointer"
                aria-label="لون النص الأساسي"
              />
            </div>
          </label>

          <label className="h-10 px-2.5 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-800/50 flex items-center justify-between gap-2 cursor-pointer hover:border-emerald-500 transition-colors">
            <span className="text-xs font-medium text-slate-700 dark:text-slate-200 whitespace-nowrap">
              لون الترويسة
            </span>
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400 uppercase tabular-nums hidden sm:inline">
                {resolvedAccentColor}
              </span>
              <input
                type="color"
                value={resolvedAccentColor}
                onChange={(e) => {
                  setCustomAccentColor(e.target.value);
                  setActiveTemplateId(null);
                }}
                className="w-5 h-5 rounded-sm border-0 bg-transparent p-0 cursor-pointer"
                aria-label="لون الترويسة والخط الفاصل"
              />
            </div>
          </label>
        </div>
      </ControlSection>

      {/* Paper Size, Orientation & Margins */}
      <PageLayoutControls
        pageSize={pageSize}
        onPageSizeChange={(size) => {
          if (size !== 'fit_image') setPageSize(size);
        }}
        orientation={orientation}
        onOrientationChange={(o) => {
          if (o !== 'auto') setOrientation(o);
        }}
        margin={margin}
        onMarginChange={setMargin}
      />

      {/* Page Elements */}
      <ControlSection title="عناصر الصفحة">
        <div className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
          <label className="flex items-center gap-2.5 cursor-pointer py-1">
            <input
              type="checkbox"
              checked={includeHeader}
              onChange={(e) => setIncludeHeader(e.target.checked)}
              className="w-4 h-4 rounded accent-emerald-600"
            />
            <span>إظهار الترويسة والخط الفاصل</span>
          </label>

          <label className="flex items-center gap-2.5 cursor-pointer py-1">
            <input
              type="checkbox"
              checked={includeDate}
              onChange={(e) => setIncludeDate(e.target.checked)}
              className="w-4 h-4 rounded accent-emerald-600"
            />
            <span>إظهار تاريخ التصدير</span>
          </label>

          {imageThumbnail && imageThumbnail !== 'text_document' && (
            <label className="flex items-center gap-2.5 cursor-pointer py-1">
              <input
                type="checkbox"
                checked={includeImageThumbnail}
                onChange={(e) => setIncludeImageThumbnail(e.target.checked)}
                className="w-4 h-4 rounded accent-emerald-600"
              />
              <span>إرفاق صورة مصغرة للمستند الأصلي</span>
            </label>
          )}
        </div>
      </ControlSection>
    </>
  );

  const previewContent = (
    <div
      style={{
        backgroundColor,
        color: resolvedTextColor,
        borderColor: defaults.borderColor,
        fontFamily: getPdfFontCss(fontFamily),
        aspectRatio,
        padding: `${previewPaddingPx}px`,
      }}
      className={`${previewWidthClass} rounded-sm border shadow-[0_14px_40px_rgba(15,23,42,0.22)] dark:shadow-[0_16px_48px_rgba(0,0,0,0.6)] flex flex-col justify-between transition-all duration-150`}
    >
      <div>
        {includeHeader && (
          <div
            className="pb-3 mb-5 flex items-end justify-between gap-4 border-b-2"
            style={{ borderColor: resolvedAccentColor }}
          >
            <div className="min-w-0">
              {docTitle && (
                <h2
                  className="text-lg sm:text-2xl font-bold m-0 leading-tight break-words"
                  style={{ color: resolvedAccentColor }}
                >
                  {docTitle}
                </h2>
              )}
              {includeDate && (
                <div
                  className="text-[11px] mt-1 tabular-nums"
                  style={{ color: defaults.metaColor }}
                >
                  تاريخ التصدير: {new Date().toLocaleDateString('ar-SA')}
                </div>
              )}
            </div>
            <span
              className="text-[11px] font-bold shrink-0"
              style={{ color: resolvedAccentColor }}
            >
              بصيرة OCR
            </span>
          </div>
        )}

        {includeImageThumbnail && imageThumbnail && imageThumbnail !== 'text_document' && (
          <div className="mb-4 text-center">
            <img
              src={imageThumbnail}
              alt="صورة المستند الأصلي"
              className="max-h-28 mx-auto object-contain rounded border"
              style={{ borderColor: defaults.dividerColor }}
            />
          </div>
        )}

        <div
          className={`whitespace-pre-wrap break-words ${getFontSizeClass()} ${getAlignmentClass()}`}
          style={{
            color: resolvedTextColor,
            lineHeight: getLineHeightValue(),
          }}
        >
          {extractedText || 'لا يوجد نص مستخرج للعرض حالياً.'}
        </div>
      </div>

      <div
        className="mt-8 pt-2.5 border-t flex items-center justify-between gap-3 text-[10px]"
        style={{
          borderColor: defaults.dividerColor,
          color: defaults.metaColor,
        }}
      >
        <span>مستند رقمي مُصدَّر عبر بصيرة OCR</span>
        <span className="tabular-nums">صفحة 1</span>
      </div>
    </div>
  );

  return (
    <>
      <PdfModalShell
        title="تخصيص وتصدير مستند PDF"
        subtitle={metaSummary}
        icon={<FileText className="w-5 h-5" />}
        iconBgClass="bg-emerald-600 shadow-emerald-600/20"
        onClose={onClose}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        settingsContent={settingsContent}
        previewContent={previewContent}
        previewMeta={metaSummary}
        previewZoom={previewZoom}
        onTogglePreviewZoom={() => setPreviewZoom((z) => (z === 'fit' ? 'actual' : 'fit'))}
        errorMessage={errorMessage}
        onDismissError={() => setErrorMessage(null)}
        onDownload={handleDownloadPdf}
        onShare={handleSharePdf}
        onCopy={handleCopyPdf}
        onPrint={handlePrintPdf}
        isDownloading={isDownloading}
        isSharing={isSharing}
        isCopying={isCopying}
        isCopied={copiedPdfInModal}
        downloadLabel="تحميل PDF"
      />

      {shareResult && (
        <SharePdfModal
          isOpen={true}
          onClose={() => setShareResult(null)}
          pdfBlob={shareResult.blob}
          fileName={shareResult.fileName}
          shareUrl={shareResult.shareUrl}
          downloadUrl={shareResult.downloadUrl}
          title={docTitle.trim() || 'مستند PDF مستخرج'}
        />
      )}
    </>
  );
};
