import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronRight,
  ChevronLeft,
  Maximize2,
  Minimize2,
  Sparkles,
  FileText,
  BookText,
  Type,
  Bookmark,
  X,
  Network,
} from 'lucide-react';
import {
  ALL_VERBATIM_SLIDES,
  ORIGINAL_SECTIONS,
} from '../data/verbatimSlides';
import { getMindMapIdForSlidePage } from '../data/mindMaps';
import { BookmarkItem, VerbatimSlide } from '../types/content';
import { RichArabicText, toArabicDigits } from '../utils/arabicText';
import { WidgetRenderer } from './widgets/WidgetRenderer';
import { OriginalPdfSlideCanvas } from './OriginalPdfSlideCanvas';

interface PresentationDeckProps {
  currentPage: number; // 1..218
  onChangePage: (page: number) => void;
  bookmarkedIds: Set<string>;
  onToggleBookmark: (item: BookmarkItem) => void;
  onJumpToMatnPage: (matnPage: number) => void;
  onOpenMindMap: (mapId: string) => void;
}

type DeckFontScale = 'normal' | 'projector' | 'huge';

// Approximate mapping from slide number (1..218) to corresponding Matn page (1..71)
function estimateMatnPageForSlide(slidePage: number): number {
  if (slidePage <= 1) return 1;
  if (slidePage <= 6) return 11;
  if (slidePage <= 20) return 12;
  if (slidePage <= 28) return 16;
  if (slidePage <= 34) return 18;
  if (slidePage <= 44) return 19;
  if (slidePage <= 56) return 22;
  if (slidePage <= 61) return 24;
  if (slidePage <= 74) return 25;
  if (slidePage <= 79) return 28;
  if (slidePage <= 92) return 29;
  if (slidePage <= 107) return 31;
  if (slidePage <= 139) return 34;
  if (slidePage <= 152) return 44;
  if (slidePage <= 162) return 47;
  if (slidePage <= 190) return 50;
  if (slidePage <= 206) return 60;
  return 65;
}

export function PresentationDeck({
  currentPage,
  onChangePage,
  bookmarkedIds,
  onToggleBookmark,
  onJumpToMatnPage,
  onOpenMindMap,
}: PresentationDeckProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [fontScale, setFontScale] = useState<DeckFontScale>('projector');
  const [showMotion, setShowMotion] = useState(false);
  const [showPdfImage, setShowPdfImage] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [jumpInput, setJumpInput] = useState(String(currentPage));

  const totalSlides = ALL_VERBATIM_SLIDES.length;
  const safePage = Math.max(1, Math.min(totalSlides, currentPage));
  const slide: VerbatimSlide =
    ALL_VERBATIM_SLIDES[safePage - 1] ?? ALL_VERBATIM_SLIDES[0];

  const activeSection =
    ORIGINAL_SECTIONS.find(
      (s) => safePage >= s.startPage && safePage <= s.endPage
    ) ?? ORIGINAL_SECTIONS[0];

  useEffect(() => {
    setJumpInput(String(safePage));
  }, [safePage]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLSelectElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key === 'ArrowLeft' && safePage < totalSlides) {
        onChangePage(safePage + 1);
      } else if (e.key === 'ArrowRight' && safePage > 1) {
        onChangePage(safePage - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [safePage, totalSlides, onChangePage]);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && containerRef.current) {
        await containerRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // ignore if blocked in iframe
    }
  };

  const handleJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(jumpInput);
    if (!Number.isNaN(num)) {
      onChangePage(Math.max(1, Math.min(totalSlides, Math.round(num))));
    }
  };

  const bodySizeClass =
    fontScale === 'normal'
      ? 'text-lg sm:text-xl leading-[1.9]'
      : fontScale === 'projector'
      ? 'text-xl sm:text-2xl leading-[1.95]'
      : 'text-2xl sm:text-[28px] leading-[2]';

  const bookmarkId = `slide-${slide.page}`;
  const isBookmarked = bookmarkedIds.has(bookmarkId);
  const matchingMatnPage = estimateMatnPageForSlide(slide.page);

  return (
    <div
      ref={containerRef}
      className={`space-y-4 ${
        isFullscreen ? 'bg-[#F3F7F9] dark:bg-[#0B161B] p-4 sm:p-6 overflow-y-auto' : 'pb-10'
      }`}
    >
      {/* Classroom Control Bar */}
      <div className="rounded-2xl bg-white dark:bg-[#112028] border border-[#8CD8E3]/60 dark:border-[#38C6D6]/25 p-3 shadow-xs flex flex-wrap items-center justify-between gap-2.5">
        {/* Right Group: Section Dropdown + Slide Jumper */}
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <select
            value={activeSection.id}
            onChange={(e) => {
              const sec = ORIGINAL_SECTIONS.find((s) => s.id === e.target.value);
              if (sec) onChangePage(sec.startPage);
            }}
            aria-label="اختيار القسم من العرض الأصلي"
            className="max-w-[230px] sm:max-w-[300px] px-3 py-1.5 rounded-xl bg-[#F3F7F9] dark:bg-[#0D1A21] border border-[#8CD8E3]/70 dark:border-[#38C6D6]/30 text-xs font-bold text-[#24323D] dark:text-[#EDF4F6] focus:outline-none cursor-pointer"
          >
            {ORIGINAL_SECTIONS.map((sec) => (
              <option key={sec.id} value={sec.id}>
                {toArabicDigits(sec.order)}. {sec.title} ({toArabicDigits(sec.startPage)}–
                {toArabicDigits(sec.endPage)})
              </option>
            ))}
          </select>

          <form onSubmit={handleJumpSubmit} className="inline-flex items-center gap-1.5">
            <span className="text-xs font-semibold text-[#5E6B76] dark:text-[#9CB4BE]">شريحة</span>
            <input
              type="number"
              min={1}
              max={totalSlides}
              value={jumpInput}
              onChange={(e) => setJumpInput(e.target.value)}
              aria-label="رقم الشريحة"
              className="w-16 px-2 py-1 rounded-lg bg-[#F3F7F9] dark:bg-[#0D1A21] border border-[#8CD8E3]/70 dark:border-[#38C6D6]/30 text-center text-xs font-bold text-[#1497A6] dark:text-[#4AD7E8] focus:outline-none"
            />
            <span className="text-xs text-[#5E6B76] dark:text-[#9CB4BE]">
              / {toArabicDigits(totalSlides)}
            </span>
          </form>
        </div>

        {/* Left Group: Motion Toggle, PDF Verify Toggle, Matn Jump, Font Scale, Bookmark, Fullscreen */}
        <div className="flex flex-wrap items-center gap-1.5">
          {slide.motionGraphic && (
            <button
              type="button"
              onClick={() => setShowMotion((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                showMotion
                  ? 'bg-[#8F9919] text-white border-[#747D12]'
                  : 'bg-[#F2F5E1] dark:bg-[#1B2A1C] text-[#747D12] dark:text-[#C5D142] border-[#D4E49C] dark:border-[#8F9919]/40 hover:bg-[#E7EECE]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{showMotion ? 'إخفاء الموشن' : 'موشن توضيحي'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowPdfImage((v) => !v)}
            title="معاينة صورة الشريحة من ملف PDF الأصلي"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer whitespace-nowrap shrink-0 ${
              showPdfImage
                ? 'bg-[#1497A6] text-white border-[#0F7E8B]'
                : 'bg-[#F3F7F9] dark:bg-[#182C36] text-[#3B4A59] dark:text-[#DCE8EC] border-[#DCE7EC] dark:border-[#243E4A]'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="hidden md:inline">صورة PDF</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenMindMap(getMindMapIdForSlidePage(slide.page))}
            title="فتح الخريطة الذهنية التفاعلية لهذا الباب"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#ECEFF4] dark:bg-[#1E2B3A] hover:bg-[#DFE5EE] text-[#455168] dark:text-[#C4D2E5] border border-[#C6D0DF] dark:border-[#394E66] text-xs font-bold cursor-pointer whitespace-nowrap shrink-0"
          >
            <Network className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">خريطة الباب</span>
          </button>

          <button
            type="button"
            onClick={() => onJumpToMatnPage(matchingMatnPage)}
            title="فتح الموضع المقابل في المتن الأصلي"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#E5F6F8] dark:bg-[#15313C] text-[#0E7986] dark:text-[#4AD7E8] border border-[#8CD8E3]/70 dark:border-[#38C6D6]/30 text-xs font-bold cursor-pointer whitespace-nowrap shrink-0"
          >
            <BookText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">المتن ص {toArabicDigits(matchingMatnPage)}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setFontScale((s) =>
                s === 'normal' ? 'projector' : s === 'projector' ? 'huge' : 'normal'
              )
            }
            title="تكبير خط القراءة للطلبة"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#F3F7F9] dark:bg-[#182C36] border border-[#DCE7EC] dark:border-[#243E4A] text-xs font-bold text-[#3B4A59] dark:text-[#DCE8EC] cursor-pointer whitespace-nowrap shrink-0"
          >
            <Type className="w-3.5 h-3.5 text-[#1497A6]" />
            <span>{fontScale === 'normal' ? 'عادي' : fontScale === 'projector' ? 'قاعة' : 'كبير'}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              onToggleBookmark({
                id: bookmarkId,
                unitId: slide.unitId,
                unitTitle: slide.bookFooter,
                title: `الشريحة ${toArabicDigits(slide.page)}: ${slide.title}`,
                excerpt: slide.blocks[0]?.text?.slice(0, 90) ?? slide.subtitle ?? slide.title,
                kind: 'slide',
                page: slide.page,
              })
            }
            title={isBookmarked ? 'إزالة من المفضلة' : 'حفظ الشريحة في المفضلة'}
            className={`p-2 rounded-xl border cursor-pointer ${
              isBookmarked
                ? 'bg-[#8F9919] text-white border-[#747D12]'
                : 'bg-[#F3F7F9] dark:bg-[#182C36] text-[#4E5D6C] dark:text-[#B5C6CE] border-[#DCE7EC] dark:border-[#243E4A]'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" fill={isBookmarked ? 'currentColor' : 'none'} />
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            title={isFullscreen ? 'إنهاء ملء الشاشة' : 'عرض بملء الشاشة'}
            className="p-2 rounded-xl bg-[#F3F7F9] dark:bg-[#182C36] border border-[#DCE7EC] dark:border-[#243E4A] text-[#3B4A59] dark:text-[#DCE8EC] cursor-pointer"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Main Stage: Split-Pane when Motion Graphics is open */}
      <div
        className={`grid grid-cols-1 gap-5 items-start ${
          showMotion && slide.motionGraphic ? 'xl:grid-cols-12' : ''
        }`}
      >
        {/* Verbatim Slide Card */}
        <div
          className={
            showMotion && slide.motionGraphic
              ? 'xl:col-span-7 space-y-4'
              : 'max-w-5xl mx-auto w-full space-y-4'
          }
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${slide.page}-${showPdfImage ? 'pdf' : 'text'}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {showPdfImage ? (
                <OriginalPdfSlideCanvas pageNumber={slide.page} />
              ) : (
                <article className="relative bg-white dark:bg-[#112028] pdf-chevron-bg rounded-2xl border border-[#8CD8E3]/70 dark:border-[#38C6D6]/25 shadow-sm overflow-hidden min-h-[460px] flex flex-col justify-between">
                  {/* Top-Left Pastel Lime & Cyan Corner Blocks */}
                  <div className="absolute top-0 left-6 w-10 h-14 bg-[#DCEAB2]/80 dark:bg-[#8F9919]/25 [clip-path:polygon(0_0,100%_0,100%_86%,0_100%)] pointer-events-none" />
                  <div className="absolute top-0 left-0 w-5 h-7 bg-[#C6EDF2]/80 dark:bg-[#1497A6]/30 pointer-events-none" />

                  {/* Running Top Bar */}
                  <div className="relative z-10 px-6 sm:px-10 pt-5 pb-2.5 flex items-center justify-between border-b border-[#8CD8E3]/70 dark:border-[#38C6D6]/25 text-xs">
                    <span className="font-tajawal font-semibold text-[#5E6B76] dark:text-[#9CB4BE]">
                      النص الحرفي للشرائح الأصلية · الإيضاح والتسهيل
                    </span>
                    <span className="font-tajawal font-bold text-[#1497A6] dark:text-[#4AD7E8]">
                      {slide.bookFooter}
                    </span>
                  </div>

                  {/* Slide Body */}
                  <div className="relative z-10 px-6 sm:px-12 py-8 flex-1 flex flex-col justify-center">
                    {slide.kind === 'cover' || slide.kind === 'divider' || slide.kind === 'outro' ? (
                      <div className="text-center space-y-6 my-auto py-4">
                        <div className="flex items-center justify-center gap-3 text-[#1497A6]">
                          <span>❖</span>
                          <span className="h-[1.5px] w-24 sm:w-40 bg-[#1497A6]/60" />
                          <span>✦</span>
                          <span className="h-[1.5px] w-24 sm:w-40 bg-[#1497A6]/60" />
                          <span>❖</span>
                        </div>
                        <h2 className="font-tajawal text-3xl sm:text-5xl font-extrabold text-[#4E5D6C] dark:text-[#EDF4F6] leading-tight">
                          {slide.title}
                        </h2>
                        {slide.subtitle && (
                          <div className="max-w-2xl mx-auto py-3 px-6 bg-[#E5F6F8] dark:bg-[#142F3A] border-y-2 border-[#1497A6]/50 font-tajawal text-base sm:text-xl font-bold text-[#1497A6] dark:text-[#4AD7E8]">
                            {slide.subtitle}
                          </div>
                        )}
                        {slide.blocks.length > 0 && (
                          <div className="space-y-2 pt-2">
                            {slide.blocks.map((blk, i) => (
                              <div key={i} className="space-y-1">
                                <p className="font-tajawal text-lg font-extrabold text-[#8F9919] dark:text-[#C5D142]">
                                  {blk.text}
                                </p>
                                {blk.subBullets?.map((sb, j) => (
                                  <p
                                    key={j}
                                    className="font-tajawal text-base font-bold text-[#4E5D6C] dark:text-[#CBD9DF]"
                                  >
                                    {sb}
                                  </p>
                                ))}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-5">
                        {/* Authentic Slide Title Banner */}
                        <div className="px-5 py-3 bg-[#E5F6F8] dark:bg-[#14303A] border-r-4 border-[#00A5B8] border-b border-[#B2E4EB] dark:border-[#38C6D6]/30">
                          <h2 className="font-tajawal text-xl sm:text-2xl font-extrabold text-[#1497A6] dark:text-[#4AD7E8]">
                            {slide.title}
                          </h2>
                          {slide.subtitle && (
                            <p className="font-tajawal text-sm font-bold text-[#8F9919] dark:text-[#C5D142] mt-1">
                              {slide.subtitle}
                            </p>
                          )}
                        </div>

                        {/* Verbatim Blocks */}
                        <div className="space-y-3.5">
                          {slide.blocks.map((blk, bIdx) => (
                            <div key={bIdx} className="space-y-2">
                              <p
                                className={`font-matn ${bodySizeClass} font-bold text-[#24323D] dark:text-[#EDF4F6] flex items-start gap-2.5`}
                              >
                                <span className="text-[#9BA825] dark:text-[#C5D142] text-sm mt-2.5 shrink-0">
                                  ◆
                                </span>
                                <RichArabicText text={blk.text} />
                              </p>
                              {blk.subBullets && blk.subBullets.length > 0 && (
                                <ul className="pr-7 space-y-2">
                                  {blk.subBullets.map((sb, sIdx) => (
                                    <li
                                      key={sIdx}
                                      className={`font-matn ${bodySizeClass} text-[#24323D] dark:text-[#DCE8EC] flex items-start gap-2`}
                                    >
                                      <span className="text-[#1497A6] dark:text-[#4AD7E8] text-xs mt-2.5 shrink-0">
                                        ▪
                                      </span>
                                      <RichArabicText text={sb} />
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Authentic Bottom Chevron Wave + Centered Badge + Slide Number Ribbon */}
                  <footer className="relative h-12 pdf-bottom-wave flex items-center justify-center px-4">
                    <span className="px-6 py-1 bg-[#E2E7EC] dark:bg-[#1B2F3A] text-[#4E5D6C] dark:text-[#C4D5DC] text-xs font-bold rounded-xs">
                      {slide.bookFooter}
                    </span>
                    <div className="absolute bottom-0 left-0 h-11 w-16 bg-[#D8F2F6] dark:bg-[#143742] [clip-path:polygon(0_0,85%_20%,100%_100%,0_100%)] flex items-end justify-start pr-3 pb-1.5 pl-3">
                      <span className="font-tajawal text-sm font-extrabold text-[#1497A6] dark:text-[#4AD7E8]">
                        {toArabicDigits(slide.page)}
                      </span>
                    </div>
                  </footer>
                </article>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Bottom Prev / Progress / Next Controls */}
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => onChangePage(safePage - 1)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white dark:bg-[#112028] border border-[#8CD8E3]/70 dark:border-[#38C6D6]/30 text-xs sm:text-sm font-bold text-[#1497A6] dark:text-[#4AD7E8] disabled:opacity-35 hover:bg-[#E5F6F8] cursor-pointer whitespace-nowrap"
            >
              <ChevronRight className="w-4 h-4" />
              <span>الشريحة السابقة</span>
            </button>

            <div className="flex-1 max-w-xs hidden sm:block space-y-1 text-center">
              <p className="text-[11px] font-bold text-[#4E5D6C] dark:text-[#9CB4BE]">
                الشريحة {toArabicDigits(safePage)} من {toArabicDigits(totalSlides)}
              </p>
              <div className="h-1.5 rounded-full bg-[#DCE7EC] dark:bg-[#1A2F3A] overflow-hidden">
                <div
                  className="h-full bg-[#1497A6] dark:bg-[#38C6D6] transition-all duration-300"
                  style={{ width: `${(safePage / totalSlides) * 100}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              disabled={safePage >= totalSlides}
              onClick={() => onChangePage(safePage + 1)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1497A6] hover:bg-[#0F7E8B] text-white text-xs sm:text-sm font-bold disabled:opacity-35 cursor-pointer whitespace-nowrap"
            >
              <span>الشريحة التالية</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Non-Destructive Side Motion Graphics Panel */}
        <AnimatePresence>
          {showMotion && slide.motionGraphic && (
            <motion.aside
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              className="xl:col-span-5 xl:sticky xl:top-20 space-y-3"
            >
              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#F2F5E1] dark:bg-[#1B2A1C] border border-[#D4E49C] dark:border-[#8F9919]/40">
                <span className="text-xs font-bold text-[#747D12] dark:text-[#C5D142] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{slide.motionLabel ?? 'موشن جرافيك توضيحي مرافق للشريحة'}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setShowMotion(false)}
                  className="p-1 rounded hover:bg-black/5 dark:hover:bg-white/10 text-[#5E6B76] dark:text-[#C4D5DC] cursor-pointer"
                  aria-label="إغلاق الموشن"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <WidgetRenderer type={slide.motionGraphic} />
            </motion.aside>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
