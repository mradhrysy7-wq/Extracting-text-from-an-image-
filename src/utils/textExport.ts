// Helper functions for copying, downloading, printing, and direct PDF generation/sharing
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export function copyToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text).then(() => true).catch(() => fallbackCopy(text));
  }
  return Promise.resolve(fallbackCopy(text));
}

function fallbackCopy(text: string): boolean {
  try {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    const successful = document.execCommand('copy');
    document.body.removeChild(textArea);
    return successful;
  } catch (err) {
    console.error('Fallback copy failed', err);
    return false;
  }
}

export function downloadTextFile(text: string, filename: string, mimeType = 'text/plain;charset=utf-8') {
  const blob = new Blob([text], { type: mimeType });
  downloadBlob(blob, filename);
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadDocFile(text: string, title = 'المستند المستخرج') {
  const htmlContent = `
    <!DOCTYPE html>
    <html dir="rtl" lang="ar">
    <head>
      <meta charset="utf-8">
      <title>${title}</title>
      <style>
        body { font-family: 'Arial', 'Segoe UI', Tahoma, sans-serif; line-height: 1.8; direction: rtl; padding: 40px; font-size: 15pt; }
        h1, h2, h3 { color: #0f766e; }
        pre { white-space: pre-wrap; font-family: inherit; }
        table { border-collapse: collapse; width: 100%; margin: 20px 0; }
        th, td { border: 1px solid #ddd; padding: 10px; text-align: right; }
        th { background-color: #f1f5f9; }
      </style>
    </head>
    <body>
      <h2>${title}</h2>
      <hr style="border: 1px solid #0f766e; margin-bottom: 20px;"/>
      <div style="white-space: pre-wrap;">${escapeHtml(text)}</div>
    </body>
    </html>
  `;
  const blob = new Blob(['\ufeff', htmlContent], { type: 'application/msword;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${title.replace(/\s+/g, '_')}.doc`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export type PdfPaperSize = 'a4' | 'a5' | 'letter';
export type PdfOrientation = 'portrait' | 'landscape';
export type PdfMarginSize = 'none' | 'small' | 'normal' | 'wide';
export type PdfFontFamily = 'cairo' | 'ibm' | 'tajawal' | 'amiri';

export interface PdfBackgroundPreset {
  id: string;
  name: string;
  color: string;
  isDark?: boolean;
}

export const PDF_BACKGROUND_PRESETS: PdfBackgroundPreset[] = [
  { id: 'white', name: 'أبيض ناصع', color: '#ffffff', isDark: false },
  { id: 'parchment', name: 'ورق بردي دافئ', color: '#fef9c3', isDark: false },
  { id: 'sepia', name: 'بيج كلاسيكي', color: '#fbf7ee', isDark: false },
  { id: 'amber', name: 'عاجي ناعم', color: '#fef3c7', isDark: false },
  { id: 'gray', name: 'رمادي مكتبي', color: '#f1f5f9', isDark: false },
  { id: 'ice', name: 'ثلجي سماوي', color: '#e0f2fe', isDark: false },
  { id: 'night', name: 'ليلي داكن', color: '#1e293b', isDark: true },
  { id: 'black', name: 'أسود فاحم', color: '#090d16', isDark: true },
];

export const PDF_PAPER_DIMENSIONS_MM: Record<
  PdfPaperSize,
  { width: number; height: number; label: string; meta: string }
> = {
  a4: { width: 210, height: 297, label: 'A4', meta: '210 × 297 مم' },
  a5: { width: 148, height: 210, label: 'A5', meta: '148 × 210 مم' },
  letter: { width: 216, height: 279, label: 'Letter', meta: '216 × 279 مم' },
};

export const PDF_MARGIN_MM: Record<PdfMarginSize, number> = {
  none: 0,
  small: 6,
  normal: 14,
  wide: 22,
};

export const PDF_MARGIN_LABEL: Record<PdfMarginSize, { label: string; meta: string }> = {
  none: { label: 'بدون', meta: '0 مم' },
  small: { label: 'صغيرة', meta: '6 مم' },
  normal: { label: 'عادية', meta: '14 مم' },
  wide: { label: 'واسعة', meta: '22 مم' },
};

export const PDF_FONT_OPTIONS: Array<{
  id: PdfFontFamily;
  label: string;
  subtitle: string;
  cssFamily: string;
}> = [
  { id: 'cairo', label: 'Cairo', subtitle: 'عصري واضح', cssFamily: "'Cairo', 'Segoe UI', Tahoma, sans-serif" },
  { id: 'ibm', label: 'IBM Plex', subtitle: 'أعمال وتقارير', cssFamily: "'IBM Plex Sans Arabic', 'Cairo', sans-serif" },
  { id: 'tajawal', label: 'Tajawal', subtitle: 'هندسي خفيف', cssFamily: "'Tajawal', 'Cairo', sans-serif" },
  { id: 'amiri', label: 'Amiri', subtitle: 'نسخي للكتب', cssFamily: "'Amiri', 'Traditional Arabic', serif" },
];

export function getPdfFontCss(fontFamily: PdfFontFamily = 'cairo'): string {
  return PDF_FONT_OPTIONS.find((f) => f.id === fontFamily)?.cssFamily || PDF_FONT_OPTIONS[0].cssFamily;
}

export interface PdfTextTemplate {
  id: string;
  name: string;
  backgroundColor: string;
  textColor: string;
  accentColor: string;
  fontFamily: PdfFontFamily;
}

export const PDF_TEXT_TEMPLATES: PdfTextTemplate[] = [
  {
    id: 'classic',
    name: 'كلاسيكي رسمي',
    backgroundColor: '#ffffff',
    textColor: '#1e293b',
    accentColor: '#065f46',
    fontFamily: 'cairo',
  },
  {
    id: 'book',
    name: 'دافئ للكتب',
    backgroundColor: '#fbf7ee',
    textColor: '#2c1d11',
    accentColor: '#92400e',
    fontFamily: 'amiri',
  },
  {
    id: 'modern',
    name: 'عصري هادئ',
    backgroundColor: '#f1f5f9',
    textColor: '#0f172a',
    accentColor: '#0f766e',
    fontFamily: 'ibm',
  },
  {
    id: 'night',
    name: 'ليلي فاخر',
    backgroundColor: '#1e293b',
    textColor: '#f1f5f9',
    accentColor: '#2dd4bf',
    fontFamily: 'tajawal',
  },
];

export function isDarkColor(hexColor: string): boolean {
  if (!hexColor) return false;
  let hex = hexColor.replace('#', '');
  if (hex.length === 3) {
    hex = hex.split('').map((c) => c + c).join('');
  }
  const r = parseInt(hex.substring(0, 2), 16) || 0;
  const g = parseInt(hex.substring(2, 4), 16) || 0;
  const b = parseInt(hex.substring(4, 6), 16) || 0;
  // Perceived luminance (YIQ)
  const yiq = (r * 299 + g * 587 + b * 114) / 1000;
  return yiq < 128;
}

export function getPdfContrastDefaults(backgroundColor: string) {
  const isDark = isDarkColor(backgroundColor);
  return {
    isDark,
    textColor: isDark ? '#f1f5f9' : '#1e293b',
    accentColor: isDark ? '#2dd4bf' : '#065f46',
    metaColor: isDark ? '#94a3b8' : '#64748b',
    borderColor: isDark ? '#334155' : '#cbd5e1',
    dividerColor: isDark ? '#334155' : '#e2e8f0',
  };
}

export interface WhitePagePdfOptions {
  title?: string;
  text: string;
  fontSize?: 'small' | 'medium' | 'large';
  lineHeight?: 'compact' | 'normal' | 'relaxed';
  alignment?: 'right' | 'center' | 'justify';
  fontFamily?: PdfFontFamily;
  textColor?: string;
  accentColor?: string;
  pageSize?: PdfPaperSize;
  orientation?: PdfOrientation;
  margin?: PdfMarginSize;
  includeDate?: boolean;
  includeHeader?: boolean;
  imageThumbnail?: string | null;
  backgroundColor?: string;
}

export function exportWhitePagePdf(options: WhitePagePdfOptions) {
  const {
    title = 'المستند المستخرج',
    text,
    fontSize = 'medium',
    lineHeight = 'normal',
    alignment = 'right',
    fontFamily = 'cairo',
    textColor: customTextColor,
    accentColor: customAccentColor,
    pageSize = 'a4',
    orientation = 'portrait',
    margin = 'normal',
    includeDate = true,
    includeHeader = true,
    imageThumbnail = null,
    backgroundColor = '#ffffff',
  } = options;

  const defaults = getPdfContrastDefaults(backgroundColor);
  const bodyTextColor = customTextColor || defaults.textColor;
  const headerBrandColor = customAccentColor || defaults.accentColor;
  const metaColor = defaults.metaColor;
  const borderColor = defaults.dividerColor;
  const fontCss = getPdfFontCss(fontFamily);

  const paperDim = PDF_PAPER_DIMENSIONS_MM[pageSize] || PDF_PAPER_DIMENSIONS_MM.a4;
  const pageSizeCss = `${pageSize === 'letter' ? 'letter' : pageSize.toUpperCase()} ${orientation}`;
  const marginMm = margin === 'none' ? 4 : PDF_MARGIN_MM[margin];
  const containerMaxWidth = orientation === 'landscape' ? '1060px' : `${Math.round((paperDim.width / 210) * 800)}px`;

  const fontSizes = {
    small: '12.5pt',
    medium: '14.5pt',
    large: '17.5pt',
  };

  const lineHeights = {
    compact: '1.55',
    normal: '1.9',
    relaxed: '2.3',
  };

  const htmlContent = `
    <!DOCTYPE html>
    <html dir="rtl" lang="ar">
    <head>
      <meta charset="utf-8">
      <title>${escapeHtml(title || 'مستند PDF')}</title>
      <link rel="preconnect" href="https://fonts.googleapis.com">
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
      <link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Cairo:wght@400;600;700;800&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Tajawal:wght@400;500;700;800&display=swap" rel="stylesheet">
      <style>
        @page {
          size: ${pageSizeCss};
          margin: ${marginMm}mm;
        }
        @media print {
          html, body {
            background-color: ${backgroundColor} !important;
            color: ${bodyTextColor} !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .no-print {
            display: none !important;
          }
          .page-container {
            box-shadow: none !important;
            border: none !important;
            padding: 0 !important;
            margin: 0 !important;
            max-width: none !important;
            background: ${backgroundColor} !important;
          }
        }
        * {
          box-sizing: border-box;
        }
        body {
          background-color: ${backgroundColor};
          color: ${bodyTextColor};
          font-family: ${fontCss};
          margin: 0;
          padding: ${Math.max(marginMm * 1.4, 16)}px;
          direction: rtl;
          -webkit-font-smoothing: antialiased;
        }
        .page-container {
          max-width: ${containerMaxWidth};
          margin: 0 auto;
          background: ${backgroundColor};
          min-height: ${orientation === 'landscape' ? '680px' : '960px'};
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .header {
          border-bottom: 2px solid ${headerBrandColor};
          padding-bottom: 12px;
          margin-bottom: 24px;
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 16px;
        }
        .doc-title {
          font-size: 22pt;
          font-weight: 800;
          color: ${headerBrandColor};
          margin: 0 0 6px 0;
        }
        .meta-date {
          font-size: 10pt;
          color: ${metaColor};
        }
        .thumbnail-container {
          margin-bottom: 20px;
          text-align: center;
        }
        .thumbnail-img {
          max-height: 160px;
          max-width: 100%;
          border: 1px solid ${borderColor};
          border-radius: 6px;
        }
        .content {
          font-size: ${fontSizes[fontSize]};
          line-height: ${lineHeights[lineHeight]};
          text-align: ${alignment};
          white-space: pre-wrap;
          word-break: break-word;
          color: ${bodyTextColor};
        }
        .footer {
          margin-top: 40px;
          padding-top: 10px;
          border-top: 1px solid ${borderColor};
          display: flex;
          justify-content: space-between;
          font-size: 9pt;
          color: ${metaColor};
        }
      </style>
    </head>
    <body>
      <div class="page-container">
        <div>
          ${
            includeHeader
              ? `
            <div class="header">
              <div>
                ${title ? `<h1 class="doc-title">${escapeHtml(title)}</h1>` : ''}
                ${includeDate ? `<div class="meta-date">تاريخ الاستخراج: ${new Date().toLocaleDateString('ar-SA')}</div>` : ''}
              </div>
              <div style="font-size: 10pt; font-weight: bold; color: ${headerBrandColor};">بصيرة OCR</div>
            </div>
          `
              : ''
          }

          ${
            imageThumbnail && imageThumbnail !== 'text_document'
              ? `
            <div class="thumbnail-container">
              <img src="${imageThumbnail}" alt="المستند الأصلي" class="thumbnail-img" />
            </div>
          `
              : ''
          }

          <div class="content">${escapeHtml(text)}</div>
        </div>

        <div class="footer">
          <span>مستند رقمي مُصدَّر عبر بصيرة OCR</span>
          <span>صفحة 1</span>
        </div>
      </div>

      <script>
        window.onload = function() {
          setTimeout(function() {
            window.print();
          }, 350);
        };
      </script>
    </body>
    </html>
  `;

  // Use hidden iframe for reliable printing inside sandboxed iframes/popups
  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.write(htmlContent);
    printWindow.document.close();
  } else {
    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);
    iframe.contentDocument?.write(htmlContent);
    iframe.contentDocument?.close();
    iframe.contentWindow?.focus();
    setTimeout(() => {
      iframe.contentWindow?.print();
      setTimeout(() => document.body.removeChild(iframe), 2000);
    }, 500);
  }
}

export function printDocument(text: string, title = 'المستند المستخرج') {
  exportWhitePagePdf({
    title,
    text,
    fontSize: 'medium',
    lineHeight: 'normal',
    alignment: 'right',
    includeDate: true,
    includeHeader: true,
  });
}

export interface PdfBlobPageOptions {
  pageSize?: PdfPaperSize;
  orientation?: PdfOrientation;
  backgroundColor?: string;
}

/**
 * Generates an authentic binary PDF Blob (application/pdf) from a rendered DOM element
 * using high-resolution html2canvas and jsPDF for perfect Arabic typography.
 */
export async function generatePdfBlobFromElement(
  element: HTMLElement,
  pageOptions?: PdfBlobPageOptions
): Promise<Blob> {
  const pageSize = pageOptions?.pageSize || 'a4';
  const orientation = pageOptions?.orientation || 'portrait';
  const backgroundColor = pageOptions?.backgroundColor || '#ffffff';

  const canvas = await html2canvas(element, {
    scale: 2, // 2x DPI for ultra-sharp Arabic letters and diacritics
    useCORS: true,
    logging: false,
    backgroundColor: backgroundColor,
  });

  const pdf = new jsPDF({
    orientation,
    unit: 'mm',
    format: pageSize,
  });

  const imgData = canvas.toDataURL('image/jpeg', 0.95);
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  // Fill background across page so dark/colored PDFs have zero white bands
  pdf.setFillColor(backgroundColor);
  pdf.rect(0, 0, pageWidth, pageHeight, 'F');

  const imgWidth = pageWidth;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;

  let heightLeft = imgHeight;
  let position = 0;

  pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
  heightLeft -= pageHeight;

  while (heightLeft > 1) {
    position = heightLeft - imgHeight;
    pdf.addPage();
    pdf.setFillColor(backgroundColor);
    pdf.rect(0, 0, pageWidth, pageHeight, 'F');
    pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;
  }

  return pdf.output('blob');
}

/**
 * Creates a complete PDF Blob on-the-fly from WhitePagePdfOptions without needing an open modal.
 */
export async function createWhitePagePdfBlob(options: WhitePagePdfOptions): Promise<Blob> {
  const {
    title = 'المستند المستخرج',
    text,
    fontSize = 'medium',
    lineHeight = 'normal',
    alignment = 'right',
    fontFamily = 'cairo',
    textColor: customTextColor,
    accentColor: customAccentColor,
    pageSize = 'a4',
    orientation = 'portrait',
    margin = 'normal',
    includeDate = true,
    includeHeader = true,
    imageThumbnail = null,
    backgroundColor = '#ffffff',
  } = options;

  const defaults = getPdfContrastDefaults(backgroundColor);
  const bodyTextColor = customTextColor || defaults.textColor;
  const headerBrandColor = customAccentColor || defaults.accentColor;
  const metaColor = defaults.metaColor;
  const borderColor = defaults.dividerColor;
  const fontCss = getPdfFontCss(fontFamily);

  const dim = PDF_PAPER_DIMENSIONS_MM[pageSize] || PDF_PAPER_DIMENSIONS_MM.a4;
  const widthMm = orientation === 'landscape' ? dim.height : dim.width;
  const heightMm = orientation === 'landscape' ? dim.width : dim.height;
  // Convert mm to 96dpi px (1mm ≈ 3.7795px)
  const containerWidthPx = Math.round(widthMm * 3.78);
  const minHeightPx = Math.round(heightMm * 3.78);
  const marginPx = margin === 'none' ? 14 : Math.round(PDF_MARGIN_MM[margin] * 3.78);

  const fontSizes = {
    small: '13.5px',
    medium: '16px',
    large: '19.5px',
  };

  const lineHeights = {
    compact: '1.55',
    normal: '1.9',
    relaxed: '2.3',
  };

  const container = document.createElement('div');
  container.style.position = 'fixed';
  container.style.top = '-99999px';
  container.style.left = '-99999px';
  container.style.width = `${containerWidthPx}px`;
  container.style.minHeight = `${minHeightPx}px`;
  container.style.backgroundColor = backgroundColor;
  container.style.color = bodyTextColor;
  container.style.padding = `${marginPx}px`;
  container.style.direction = 'rtl';
  container.style.fontFamily = fontCss;
  container.style.boxSizing = 'border-box';
  container.style.display = 'flex';
  container.style.flexDirection = 'column';
  container.style.justifyContent = 'space-between';

  let headerHtml = '';
  if (includeHeader) {
    headerHtml = `
      <div style="border-bottom: 2px solid ${headerBrandColor}; padding-bottom: 12px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: flex-end; gap: 16px;">
        <div>
          ${title ? `<h1 style="font-size: 24px; font-weight: 800; color: ${headerBrandColor}; margin: 0 0 6px 0;">${escapeHtml(title)}</h1>` : ''}
          ${includeDate ? `<div style="font-size: 13px; color: ${metaColor};">تاريخ الاستخراج: ${new Date().toLocaleDateString('ar-SA')}</div>` : ''}
        </div>
        <div style="font-size: 14px; font-weight: bold; color: ${headerBrandColor};">بصيرة OCR</div>
      </div>
    `;
  }

  let thumbnailHtml = '';
  if (imageThumbnail && imageThumbnail !== 'text_document') {
    thumbnailHtml = `
      <div style="margin-bottom: 20px; text-align: center;">
        <img src="${imageThumbnail}" alt="Thumbnail" style="max-height: 160px; max-width: 100%; border: 1px solid ${borderColor}; border-radius: 6px;" />
      </div>
    `;
  }

  container.innerHTML = `
    <div>
      ${headerHtml}
      ${thumbnailHtml}
      <div style="font-size: ${fontSizes[fontSize]}; line-height: ${lineHeights[lineHeight]}; text-align: ${alignment}; white-space: pre-wrap; word-break: break-word; color: ${bodyTextColor};">
        ${escapeHtml(text)}
      </div>
    </div>
    <div style="margin-top: 40px; padding-top: 10px; border-top: 1px solid ${borderColor}; display: flex; justify-content: space-between; font-size: 11px; color: ${metaColor};">
      <span>مستند رقمي مُصدَّر عبر بصيرة OCR</span>
      <span>صفحة 1</span>
    </div>
  `;

  document.body.appendChild(container);

  try {
    const blob = await generatePdfBlobFromElement(container, {
      pageSize,
      orientation,
      backgroundColor,
    });
    return blob;
  } finally {
    document.body.removeChild(container);
  }
}

export interface ImageToPdfOptions {
  imageSrc: string;
  rotation?: number;
  contrastFilter?: 'normal' | 'high_contrast' | 'grayscale' | 'invert';
  pageSize?: PdfPaperSize | 'fit_image';
  orientation?: 'auto' | PdfOrientation;
  margin?: PdfMarginSize;
  quality?: 'high' | 'standard' | 'compressed';
  docTitle?: string;
  backgroundColor?: string;
}

/**
 * Converts any image into a high-quality PDF blob with rotation, contrast filters, background color, and page format options.
 */
export async function convertImageToPdfBlob(options: ImageToPdfOptions): Promise<Blob> {
  const {
    imageSrc,
    rotation = 0,
    contrastFilter = 'normal',
    pageSize = 'a4',
    orientation = 'auto',
    margin = 'small',
    quality = 'high',
    backgroundColor = '#ffffff',
  } = options;

  // 1. Load image and bake rotation & filters onto a temporary canvas
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const i = new Image();
    i.crossOrigin = 'anonymous';
    i.onload = () => resolve(i);
    i.onerror = () => reject(new Error('فشل تحميل الصورة للتحويل إلى PDF'));
    i.src = imageSrc;
  });

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not create canvas context');

  const normalizedRotation = ((rotation % 360) + 360) % 360;
  const isOrthogonal = normalizedRotation === 90 || normalizedRotation === 270;

  canvas.width = isOrthogonal ? img.naturalHeight : img.naturalWidth;
  canvas.height = isOrthogonal ? img.naturalWidth : img.naturalHeight;

  // Filter application
  let filterStr = 'none';
  if (contrastFilter === 'high_contrast') {
    filterStr = 'contrast(160%) brightness(105%)';
  } else if (contrastFilter === 'grayscale') {
    filterStr = 'grayscale(100%) contrast(120%)';
  } else if (contrastFilter === 'invert') {
    filterStr = 'invert(100%)';
  }
  ctx.filter = filterStr;

  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate((normalizedRotation * Math.PI) / 180);
  ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);

  const qualityMap = {
    high: 0.95,
    standard: 0.85,
    compressed: 0.65,
  };
  const imgData = canvas.toDataURL('image/jpeg', qualityMap[quality] || 0.95);

  // 2. Setup jsPDF page
  const imgAspect = canvas.width / canvas.height;
  let finalOrientation: PdfOrientation = 'portrait';
  if (orientation === 'auto') {
    finalOrientation = canvas.width > canvas.height ? 'landscape' : 'portrait';
  } else {
    finalOrientation = orientation;
  }

  let pdf: jsPDF;

  if (pageSize === 'fit_image') {
    // Custom page size matching exact image aspect ratio (0 margins)
    const baseWidth = finalOrientation === 'landscape' ? 297 : 210;
    const computedHeight = baseWidth / imgAspect;
    pdf = new jsPDF({
      orientation: finalOrientation,
      unit: 'mm',
      format: [baseWidth, computedHeight],
    });

    if (backgroundColor && backgroundColor.toLowerCase() !== '#ffffff') {
      pdf.setFillColor(backgroundColor);
      pdf.rect(0, 0, baseWidth, computedHeight, 'F');
    }

    pdf.addImage(imgData, 'JPEG', 0, 0, baseWidth, computedHeight);
  } else {
    // Standard A4, A5, or Letter
    pdf = new jsPDF({
      orientation: finalOrientation,
      unit: 'mm',
      format: pageSize,
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    if (backgroundColor) {
      pdf.setFillColor(backgroundColor);
      pdf.rect(0, 0, pageWidth, pageHeight, 'F');
    }

    const marginMm = PDF_MARGIN_MM[margin] ?? 6;
    const availW = pageWidth - marginMm * 2;
    const availH = pageHeight - marginMm * 2;

    const scale = Math.min(availW / canvas.width, availH / canvas.height);
    const renderW = canvas.width * scale;
    const renderH = canvas.height * scale;

    const posX = marginMm + (availW - renderW) / 2;
    const posY = marginMm + (availH - renderH) / 2;

    pdf.addImage(imgData, 'JPEG', posX, posY, renderW, renderH);
  }

  return pdf.output('blob');
}

/**
 * Converts a Blob to a Base64 string for transmission
 */
export function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

export interface SharePdfResult {
  sharedViaNative: boolean;
  shareUrl?: string;
  downloadUrl?: string;
  blob: Blob;
  fileName: string;
}

/**
 * Uploads PDF to server cache for instant sharing link & optionally triggers Native Web Share
 */
export async function sharePdfDirectly(options: {
  blob: Blob;
  title: string;
  text?: string;
  attemptNativeShare?: boolean;
}): Promise<SharePdfResult> {
  const { blob, title, text = '', attemptNativeShare = true } = options;
  const safeTitle = (title.trim() || 'مستند_مستخرج').replace(/[\/\\?%*:|"<>]/g, '_');
  const fileName = `${safeTitle}.pdf`;

  const pdfFile = new File([blob], fileName, { type: 'application/pdf' });
  let sharedViaNative = false;

  // 1. If requested & supported, trigger OS Native Share Sheet (WhatsApp, Telegram, Mail, AirDrop, etc.)
  if (attemptNativeShare && typeof navigator !== 'undefined' && navigator.canShare && navigator.canShare({ files: [pdfFile] })) {
    try {
      await navigator.share({
        files: [pdfFile],
        title: title || 'مستند PDF مستخرج',
        text: `مستند مستخرج عبر تطبيق بصيرة OCR: ${title}`,
      });
      sharedViaNative = true;
    } catch (e: any) {
      // User cancelled share dialog or dismissed - not a fatal error
      if (e?.name !== 'AbortError') {
        console.warn('Native share error:', e);
      }
    }
  }

  // 2. Upload to server cache to get an instant public view & download link
  let shareUrl: string | undefined;
  let downloadUrl: string | undefined;

  try {
    const base64 = await blobToBase64(blob);
    const res = await fetch('/api/share-pdf', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title,
        pdfBase64: base64,
        text,
      }),
    });
    const json = await res.json();
    if (json.success) {
      shareUrl = json.viewUrl;
      downloadUrl = json.downloadUrl;
    }
  } catch (err) {
    console.warn('Could not upload PDF to share cache:', err);
  }

    return {
      sharedViaNative,
      shareUrl,
      downloadUrl,
      blob,
      fileName,
    };
  }

  /**
   * Copies the PDF file or rich shareable document link to clipboard
   */
  export async function copyPdfToClipboard(
    blob: Blob,
    title = 'المستند المستخرج',
    shareUrl?: string
  ): Promise<{ success: boolean; mode: 'file' | 'link' }> {
    const safeTitle = (title.trim() || 'مستند_مستخرج').replace(/[\/\\?%*:|"<>]/g, '_');
    const fileName = `${safeTitle}.pdf`;

    // 1. Try copying binary PDF blob using modern ClipboardItem
    if (typeof ClipboardItem !== 'undefined' && navigator.clipboard && window.isSecureContext) {
      try {
        const item = new ClipboardItem({
          'application/pdf': blob,
        });
        await navigator.clipboard.write([item]);
        return { success: true, mode: 'file' };
      } catch {
        // Application/pdf in clipboard.write may be restricted by some browser security policies
      }
    }

    // 2. Rich fallback: Copy clean document link and title formatted for pasting anywhere
    const targetUrl = shareUrl || (typeof window !== 'undefined' ? window.location.href : '');
    const plainText = `${title}\nرابط ملف الـ PDF المباشر:\n${targetUrl}`;

    if (typeof ClipboardItem !== 'undefined' && navigator.clipboard && window.isSecureContext) {
      try {
        const htmlText = `<p><strong>${escapeHtml(title)}</strong></p><p><a href="${targetUrl}">رابط مستند الـ PDF</a></p>`;
        const item = new ClipboardItem({
          'text/plain': new Blob([plainText], { type: 'text/plain' }),
          'text/html': new Blob([htmlText], { type: 'text/html' }),
        });
        await navigator.clipboard.write([item]);
        return { success: true, mode: 'link' };
      } catch {
        // Fall back to standard copy
      }
    }

    const ok = await copyToClipboard(plainText);
    return { success: ok, mode: 'link' };
  }


// Speech synthesis helper
export class TextSpeechPlayer {
  private static synth: SpeechSynthesis | null = typeof window !== 'undefined' ? window.speechSynthesis : null;
  private static currentUtterance: SpeechSynthesisUtterance | null = null;

  public static speak(
    text: string,
    onEnd?: () => void,
    onError?: () => void
  ) {
    if (!this.synth) return;
    this.stop();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Attempt to find Arabic voice if text contains Arabic
    const isArabic = /[\u0600-\u06FF]/.test(text);
    const voices = this.synth.getVoices();
    if (isArabic) {
      const arVoice = voices.find(v => v.lang.startsWith('ar') || v.lang.includes('SA') || v.lang.includes('EG'));
      if (arVoice) {
        utterance.voice = arVoice;
      }
      utterance.lang = 'ar-SA';
    } else {
      utterance.lang = 'en-US';
    }

    utterance.rate = 0.95; // slightly deliberate for clarity
    utterance.onend = () => {
      this.currentUtterance = null;
      if (onEnd) onEnd();
    };
    utterance.onerror = () => {
      this.currentUtterance = null;
      if (onError) onError();
    };

    this.currentUtterance = utterance;
    this.synth.speak(utterance);
  }

  public static stop() {
    if (this.synth) {
      this.synth.cancel();
      this.currentUtterance = null;
    }
  }

  public static isSpeaking(): boolean {
    return this.synth ? this.synth.speaking : false;
  }
}
