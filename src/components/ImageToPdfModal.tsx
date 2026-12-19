import React, { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import {
  convertImageToPdfBlob,
  downloadBlob,
  sharePdfDirectly,
  copyPdfToClipboard,
  getPdfContrastDefaults,
  PDF_PAPER_DIMENSIONS_MM,
  PDF_MARGIN_MM,
  PdfPaperSize,
  PdfOrientation,
  PdfMarginSize,
} from '../utils/textExport';
import { SharePdfModal } from './SharePdfModal';
import {
  PdfModalShell,
  PdfModalTab,
  ControlSection,
  BackgroundColorGrid,
  PageLayoutControls,
} from './pdf/PdfControlsShared';

interface ImageToPdfModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
  rotation?: number;
  contrastFilter?: 'normal' | 'high_contrast' | 'grayscale' | 'invert';
  defaultTitle?: string;
}

export const ImageToPdfModal: React.FC<ImageToPdfModalProps> = ({
  isOpen,
  onClose,
  imageSrc,
  rotation = 0,
  contrastFilter = 'normal',
  defaultTitle,
}) => {
  const [docTitle, setDocTitle] = useState(
    defaultTitle ? defaultTitle.replace(/\.[^/.]+$/, '') : 'صورة_مستند'
  );
  const [pageSize, setPageSize] = useState<PdfPaperSize | 'fit_image'>('a4');
  const [orientation, setOrientation] = useState<'auto' | PdfOrientation>('auto');
  const [margin, setMargin] = useState<PdfMarginSize>('small');
  const [quality, setQuality] = useState<'high' | 'standard' | 'compressed'>('high');
  const [backgroundColor, setBackgroundColor] = useState('#ffffff');

  const [activeTab, setActiveTab] = useState<PdfModalTab>('settings');
  const [previewZoom, setPreviewZoom] = useState<'fit' | 'actual'>('fit');
  const [isDownloading, setIsDownloading] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [isCopying, setIsCopying] = useState(false);
  const [copiedSuccess, setCopiedSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [shareData, setShareData] = useState<{
    blob: Blob;
    fileName: string;
    shareUrl?: string;
    downloadUrl?: string;
    title: string;
  } | null>(null);

  if (!isOpen) return null;

  const defaults = getPdfContrastDefaults(backgroundColor);

  const getPdfBlob = async (): Promise<Blob> => {
    return await convertImageToPdfBlob({
      imageSrc,
      rotation,
      contrastFilter,
      pageSize,
      orientation,
      margin,
      quality,
      docTitle,
      backgroundColor,
    });
  };

  const handleDownload = async () => {
    setErrorMessage(null);
    setIsDownloading(true);
    try {
      const blob = await getPdfBlob();
      const safeTitle = (docTitle.trim() || 'صورة_مستند').replace(/[\/\\?%*:|"<>]/g, '_');
      downloadBlob(blob, `${safeTitle}.pdf`);
    } catch (err) {
      console.error('Error creating image PDF:', err);
      setErrorMessage('تعذر تحويل الصورة إلى ملف PDF. يرجى المحاولة مرة أخرى.');
    } finally {
      setIsDownloading(false);
    }
  };

  const handleShareDirectly = async () => {
    setErrorMessage(null);
    setIsSharing(true);
    try {
      const blob = await getPdfBlob();
      const safeTitle = (docTitle.trim() || 'صورة_مستند').replace(/[\/\\?%*:|"<>]/g, '_');
      const res = await sharePdfDirectly({
        blob,
        title: safeTitle,
        text: 'مستند PDF تم تحويله من صورة عبر تطبيق بصيرة OCR',
        attemptNativeShare: true,
      });

      setShareData({
        blob: res.blob,
        fileName: res.fileName,
        shareUrl: res.shareUrl,
        downloadUrl: res.downloadUrl,
        title: safeTitle,
      });
    } catch (err) {
      console.error('Error sharing image PDF:', err);
      setErrorMessage('تعذر تجهيز رابط المشاركة حالياً. يرجى المحاولة مرة أخرى.');
    } finally {
      setIsSharing(false);
    }
  };

  const handleCopyPdf = async () => {
    setErrorMessage(null);
    setIsCopying(true);
    try {
      const blob = await getPdfBlob();
      const safeTitle = (docTitle.trim() || 'صورة_مستند').replace(/[\/\\?%*:|"<>]/g, '_');
      const shareRes = await sharePdfDirectly({
        blob,
        title: safeTitle,
        text: 'مستند PDF محول من صورة',
        attemptNativeShare: false,
      });

      await copyPdfToClipboard(blob, safeTitle, shareRes.shareUrl || shareRes.downloadUrl);
      setCopiedSuccess(true);
      setTimeout(() => setCopiedSuccess(false), 3000);
    } catch (err) {
      console.error('Error copying PDF file:', err);
      setErrorMessage('تعذر نسخ ملف الـ PDF إلى الحافظة في هذا المتصفح.');
    } finally {
      setIsCopying(false);
    }
  };

  const handlePrint = async () => {
    setErrorMessage(null);
    setIsDownloading(true);
    try {
      const blob = await getPdfBlob();
      const blobUrl = URL.createObjectURL(blob);
      const printIframe = document.createElement('iframe');
      printIframe.style.position = 'fixed';
      printIframe.style.top = '-9999px';
      printIframe.style.left = '-9999px';
      printIframe.src = blobUrl;
      document.body.appendChild(printIframe);
      printIframe.onload = () => {
        setTimeout(() => {
          printIframe.contentWindow?.focus();
          printIframe.contentWindow?.print();
          setTimeout(() => {
            if (document.body.contains(printIframe)) {
              document.body.removeChild(printIframe);
            }
            URL.revokeObjectURL(blobUrl);
          }, 60000);
        }, 300);
      };
    } catch (err) {
      console.error('Error printing PDF:', err);
      setErrorMessage('تعذر فتح نافذة الطباعة لهذا الملف.');
    } finally {
      setIsDownloading(false);
    }
  };

  const getFilterStyle = () => {
    switch (contrastFilter) {
      case 'high_contrast':
        return 'contrast(160%) brightness(105%)';
      case 'grayscale':
        return 'grayscale(100%) contrast(120%)';
      case 'invert':
        return 'invert(100%)';
      default:
        return 'none';
    }
  };

  const orientationLabel =
    orientation === 'auto' ? 'تلقائي' : orientation === 'landscape' ? 'أفقي' : 'عمودي';
  const metaSummary =
    pageSize === 'fit_image'
      ? 'ملائمة الصورة · بدون هوامش'
      : `${PDF_PAPER_DIMENSIONS_MM[pageSize].label} · ${
          orientation === 'landscape'
            ? `${PDF_PAPER_DIMENSIONS_MM[pageSize].height} × ${PDF_PAPER_DIMENSIONS_MM[pageSize].width} مم`
            : PDF_PAPER_DIMENSIONS_MM[pageSize].meta
        } · ${orientationLabel}`;

  const previewAspectRatio =
    pageSize === 'fit_image'
      ? undefined
      : orientation === 'landscape'
      ? `${PDF_PAPER_DIMENSIONS_MM[pageSize].height} / ${PDF_PAPER_DIMENSIONS_MM[pageSize].width}`
      : `${PDF_PAPER_DIMENSIONS_MM[pageSize].width} / ${PDF_PAPER_DIMENSIONS_MM[pageSize].height}`;

  const previewWidthClass =
    previewZoom === 'actual'
      ? orientation === 'landscape'
        ? 'w-[860px] shrink-0'
        : 'w-[680px] shrink-0'
      : orientation === 'landscape'
      ? 'w-full max-w-[640px]'
      : pageSize === 'a5'
      ? 'w-full max-w-[400px]'
      : 'w-full max-w-[500px]';

  const previewPaddingPx =
    pageSize === 'fit_image' || margin === 'none'
      ? 0
      : Math.round(PDF_MARGIN_MM[margin] * (previewZoom === 'actual' ? 2.8 : 1.9));

  const settingsContent = (
    <>
      {/* File Name */}
      <ControlSection title="اسم ملف الـ PDF">
        <div className="relative">
          <input
            type="text"
            value={docTitle}
            onChange={(e) => setDocTitle(e.target.value)}
            placeholder="اسم الملف..."
            className="w-full h-10 text-xs sm:text-sm px-3 pl-12 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-mono font-semibold text-slate-400 pointer-events-none">
            .pdf
          </span>
        </div>
      </ControlSection>

      {/* Shared Page Size, Orientation & Margins */}
      <PageLayoutControls
        pageSize={pageSize}
        onPageSizeChange={setPageSize}
        allowFitImage={true}
        orientation={orientation}
        onOrientationChange={setOrientation}
        allowAutoOrientation={true}
        margin={margin}
        onMarginChange={setMargin}
      />

      {/* Shared 2-Column Full-Name Background Color Grid */}
      <BackgroundColorGrid
        value={backgroundColor}
        onChange={setBackgroundColor}
        label="لون خلفية الصفحة"
      />

      {/* Image Compression / Quality */}
      <ControlSection title="جودة الصورة داخل الملف">
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { id: 'high' as const, label: 'عالية', meta: '95%' },
            { id: 'standard' as const, label: 'متوازنة', meta: '85%' },
            { id: 'compressed' as const, label: 'صغيرة', meta: '65%' },
          ].map((opt) => {
            const active = quality === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setQuality(opt.id)}
                className={`py-2 px-2 rounded-xl border text-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                  active
                    ? 'border-emerald-600 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200'
                    : 'border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span className="block text-xs font-semibold whitespace-nowrap">{opt.label}</span>
                <span className="block text-[10px] text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
                  {opt.meta}
                </span>
              </button>
            );
          })}
        </div>
      </ControlSection>
    </>
  );

  const previewContent = (
    <div
      style={{
        backgroundColor,
        borderColor: defaults.borderColor,
        aspectRatio: previewAspectRatio,
        padding: `${previewPaddingPx}px`,
      }}
      className={`${previewWidthClass} rounded-sm border shadow-[0_14px_40px_rgba(15,23,42,0.22)] dark:shadow-[0_16px_48px_rgba(0,0,0,0.6)] flex items-center justify-center overflow-hidden relative transition-all duration-150`}
    >
      <img
        src={imageSrc}
        alt="معاينة الصورة داخل ملف PDF"
        style={{
          transform: `rotate(${rotation}deg)`,
          filter: getFilterStyle(),
        }}
        className="max-h-full max-w-full object-contain transition-transform duration-150"
      />
    </div>
  );

  return (
    <>
      <PdfModalShell
        title="تحويل الصورة إلى ملف PDF"
        subtitle={metaSummary}
        icon={<ImageIcon className="w-5 h-5" />}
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
        onDownload={handleDownload}
        onShare={handleShareDirectly}
        onCopy={handleCopyPdf}
        onPrint={handlePrint}
        isDownloading={isDownloading}
        isSharing={isSharing}
        isCopying={isCopying}
        isCopied={copiedSuccess}
        downloadLabel="تحميل PDF"
      />

      {shareData && (
        <SharePdfModal
          isOpen={true}
          onClose={() => setShareData(null)}
          pdfBlob={shareData.blob}
          fileName={shareData.fileName}
          shareUrl={shareData.shareUrl}
          downloadUrl={shareData.downloadUrl}
          title={shareData.title}
        />
      )}
    </>
  );
};
