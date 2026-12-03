import { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { Loader2, AlertCircle } from 'lucide-react';
import { ORIGINAL_PDF_URL } from '../data/verbatimSlides';
import { toArabicDigits } from '../utils/arabicText';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

let cachedPdfPromise: Promise<pdfjsLib.PDFDocumentProxy> | null = null;

function getOriginalPdf(): Promise<pdfjsLib.PDFDocumentProxy> {
  if (!cachedPdfPromise) {
    cachedPdfPromise = pdfjsLib.getDocument({ url: ORIGINAL_PDF_URL }).promise;
  }
  return cachedPdfPromise;
}

interface OriginalPdfSlideCanvasProps {
  pageNumber: number;
}

export function OriginalPdfSlideCanvas({ pageNumber }: OriginalPdfSlideCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    let renderTask: pdfjsLib.RenderTask | null = null;

    async function renderPage() {
      setLoading(true);
      setError(null);
      try {
        const pdf = await getOriginalPdf();
        if (cancelled) return;
        const safePage = Math.max(1, Math.min(pageNumber, pdf.numPages));
        const page = await pdf.getPage(safePage);
        if (cancelled) return;

        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale: 1.5 * dpr });
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        canvas.style.width = '100%';
        canvas.style.height = 'auto';

        renderTask = page.render({ canvasContext: ctx, viewport, canvas });
        await renderTask.promise;
        if (!cancelled) setLoading(false);
      } catch (err) {
        if (!cancelled) {
          const msg = err instanceof Error ? err.message : '';
          if (!msg.toLowerCase().includes('cancel')) {
            setError('تعذر تحميل صورة الشريحة من ملف PDF الأصلي.');
            setLoading(false);
          }
        }
      }
    }

    renderPage();

    return () => {
      cancelled = true;
      if (renderTask) {
        try {
          renderTask.cancel();
        } catch {
          // ignore
        }
      }
    };
  }, [pageNumber]);

  return (
    <div className="relative rounded-xl border border-[#8CD8E3]/60 dark:border-[#38C6D6]/25 bg-white dark:bg-[#0D1A21] overflow-hidden shadow-sm">
      {loading && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-white/85 dark:bg-[#0D1A21]/85 backdrop-blur-xs min-h-[300px]">
          <Loader2 className="w-6 h-6 animate-spin text-[#1497A6]" />
          <span className="text-xs font-bold text-[#4E5D6C] dark:text-[#A8BDC7]">
            جارٍ عرض الشريحة الأصلية رقم {toArabicDigits(pageNumber)}...
          </span>
        </div>
      )}

      {error ? (
        <div className="p-8 text-center space-y-2 text-rose-600 dark:text-rose-400">
          <AlertCircle className="w-6 h-6 mx-auto" />
          <p className="text-sm font-semibold">{error}</p>
        </div>
      ) : (
        <canvas ref={canvasRef} className="block w-full h-auto" />
      )}
    </div>
  );
}
