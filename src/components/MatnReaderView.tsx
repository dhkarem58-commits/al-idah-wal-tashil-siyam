import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronRight,
  ChevronLeft,
  BookOpen,
  ScrollText,
  Sparkles,
  Bookmark,
  Type,
  MessageSquareText,
  Presentation,
  List,
  Copy,
  Check,
  Trash2,
  X,
  Network,
} from 'lucide-react';
import {
  MATN_PAGES,
  MATN_CHAPTER_GROUPS,
  MATN_TOC_PAGE_70,
  MATN_TOC_PAGE_71,
} from '../data/matnPages';
import { getMindMapIdForMatnPage } from '../data/mindMaps';
import { BookmarkItem, MatnBlock, MatnPage } from '../types/content';
import { RichArabicText, toArabicDigits } from '../utils/arabicText';
import { WidgetRenderer } from './widgets/WidgetRenderer';

type ReaderLayoutMode = 'paginated' | 'continuous';
type MatnFontScale = 'normal' | 'large' | 'xlarge';

interface MatnReaderViewProps {
  currentPage: number;
  onChangePage: (page: number) => void;
  bookmarkedIds: Set<string>;
  onToggleBookmark: (item: BookmarkItem) => void;
  onJumpToSlide: (slidePage: number) => void;
  onOpenMindMap: (mapId: string) => void;
}

const NOTES_STORAGE_KEY = 'siyam_matn_page69_notes_v1';

export function MatnReaderView({
  currentPage,
  onChangePage,
  bookmarkedIds,
  onToggleBookmark,
  onJumpToSlide,
  onOpenMindMap,
}: MatnReaderViewProps) {
  const [layoutMode, setLayoutMode] = useState<ReaderLayoutMode>('paginated');
  const [fontScale, setFontScale] = useState<MatnFontScale>('normal');
  const [showFootnotes, setShowFootnotes] = useState(true);
  const [showMotion, setShowMotion] = useState(false);
  const [activeFootnote, setActiveFootnote] = useState<string | null>(null);
  const [pageInput, setPageInput] = useState(String(currentPage));
  const [tocOpen, setTocOpen] = useState(false);

  // Page 69 persistent notes
  const [notesText, setNotesText] = useState<string>(() => {
    try {
      return localStorage.getItem(NOTES_STORAGE_KEY) ?? '';
    } catch {
      return '';
    }
  });
  const [copiedNotes, setCopiedNotes] = useState(false);

  useEffect(() => {
    setPageInput(String(currentPage));
    setActiveFootnote(null);
  }, [currentPage]);

  useEffect(() => {
    try {
      localStorage.setItem(NOTES_STORAGE_KEY, notesText);
    } catch {
      // ignore
    }
  }, [notesText]);

  const activePageObj: MatnPage =
    MATN_PAGES.find((p) => p.page === currentPage) ?? MATN_PAGES[0];

  // Auto-hide motion drawer if current page has no motion graphic
  const activeMotionGraphic = activePageObj.motionGraphic;

  const activeChapterGroup = useMemo(() => {
    return (
      MATN_CHAPTER_GROUPS.find(
        (g) => currentPage >= g.startPage && currentPage <= g.endPage
      ) ?? MATN_CHAPTER_GROUPS[0]
    );
  }, [currentPage]);

  const continuousPages = useMemo(() => {
    return MATN_PAGES.filter(
      (p) =>
        p.page >= activeChapterGroup.startPage &&
        p.page <= activeChapterGroup.endPage
    );
  }, [activeChapterGroup]);

  // Keyboard navigation in paginated mode
  useEffect(() => {
    if (layoutMode !== 'paginated') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (e.key === 'ArrowLeft' && currentPage < 71) {
        onChangePage(currentPage + 1);
      } else if (e.key === 'ArrowRight' && currentPage > 1) {
        onChangePage(currentPage - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [layoutMode, currentPage, onChangePage]);

  const matnSizeClass =
    fontScale === 'normal'
      ? 'text-[19px] sm:text-[21px] leading-[1.95]'
      : fontScale === 'large'
      ? 'text-[22px] sm:text-[24px] leading-[2]'
      : 'text-[25px] sm:text-[27px] leading-[2.05]';

  const handleJumpInputSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Number(pageInput);
    if (!Number.isNaN(parsed)) {
      const clamped = Math.max(1, Math.min(71, Math.round(parsed)));
      onChangePage(clamped);
    }
  };

  const handleCopyNotes = async () => {
    try {
      await navigator.clipboard.writeText(notesText);
      setCopiedNotes(true);
      window.setTimeout(() => setCopiedNotes(false), 1800);
    } catch {
      // ignore
    }
  };

  const bookmarkId = `matn-page-${activePageObj.page}`;
  const isBookmarked = bookmarkedIds.has(bookmarkId);

  const renderBlock = (block: MatnBlock, idx: number, pageObj: MatnPage) => {
    const onFnClick = (num: string) => {
      setShowFootnotes(true);
      setActiveFootnote(num);
      const el = document.getElementById(`fn-p${pageObj.page}-${num}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };

    switch (block.kind) {
      case 'bismillah':
        return (
          <p
            key={idx}
            className="text-center font-matn text-xl sm:text-2xl font-bold text-[#4E5D6C] dark:text-[#C4D5DC] my-2"
          >
            {block.text}
          </p>
        );

      case 'chapter-banner':
        return (
          <div
            key={idx}
            className="my-4 px-5 py-3 bg-[#E5F6F8] dark:bg-[#14303A] border-r-4 border-[#00A5B8] border-b border-[#B2E4EB] dark:border-[#38C6D6]/30 text-center"
          >
            <h2 className="font-tajawal text-xl sm:text-2xl font-extrabold text-[#1497A6] dark:text-[#4AD7E8]">
              {block.text}
            </h2>
          </div>
        );

      case 'sub-banner':
        return (
          <div
            key={idx}
            className="my-4 px-5 py-2.5 bg-[#F2F5E1] dark:bg-[#1A2A1C] border-r-4 border-[#9BA825] border-b border-[#DCE7B0] dark:border-[#8F9919]/35 text-center"
          >
            <h3 className="font-tajawal text-lg sm:text-xl font-extrabold text-[#7D8710] dark:text-[#C5D142]">
              {block.text}
            </h3>
          </div>
        );

      case 'issue-banner':
        return (
          <div
            key={idx}
            className="my-4 px-4 py-3 bg-[#EFF9FA] dark:bg-[#122932] border-r-4 border-[#00A5B8] rounded-l-lg"
          >
            <p className={`font-matn ${matnSizeClass} text-[#24323D] dark:text-[#EDF4F6]`}>
              {block.label && (
                <strong className="font-tajawal font-extrabold text-[#1497A6] dark:text-[#4AD7E8] ml-1.5">
                  {block.label}
                </strong>
              )}
              <RichArabicText
                text={block.text}
                onFootnoteClick={onFnClick}
                activeFootnote={activeFootnote}
              />
            </p>
          </div>
        );

      case 'diamond':
        return (
          <p
            key={idx}
            className={`font-matn ${matnSizeClass} font-bold text-[#24323D] dark:text-[#EDF4F6] mt-3 mb-1.5 flex items-start gap-2`}
          >
            <span className="text-[#9BA825] dark:text-[#C5D142] text-sm mt-2 shrink-0">◆</span>
            <span>
              {block.label && (
                <strong className="font-tajawal font-extrabold text-[#24323D] dark:text-[#EDF4F6] ml-1">
                  {block.label}
                </strong>
              )}
              <RichArabicText
                text={block.text}
                onFootnoteClick={onFnClick}
                activeFootnote={activeFootnote}
              />
            </span>
          </p>
        );

      case 'opinion':
        return (
          <p
            key={idx}
            className={`font-matn ${matnSizeClass} font-bold text-[#24323D] dark:text-[#EDF4F6] mt-3 mb-1.5 flex items-start gap-2`}
          >
            <span className="text-[#8F9919] dark:text-[#C5D142] text-base mt-1.5 shrink-0">◈</span>
            <span>
              {block.label && (
                <strong className="font-tajawal font-extrabold text-[#8F9919] dark:text-[#C5D142] ml-1.5">
                  {block.label}
                </strong>
              )}
              <RichArabicText
                text={block.text}
                onFootnoteClick={onFnClick}
                activeFootnote={activeFootnote}
              />
            </span>
          </p>
        );

      case 'ruling':
        return (
          <p
            key={idx}
            className={`font-matn ${matnSizeClass} font-bold text-[#24323D] dark:text-[#EDF4F6] my-2 flex items-start gap-2`}
          >
            <span className="text-[#1497A6] dark:text-[#4AD7E8] text-xs mt-2.5 shrink-0">▪</span>
            <span>
              {block.label && (
                <strong className="font-tajawal font-extrabold text-[#1497A6] dark:text-[#4AD7E8] ml-1.5">
                  {block.label}
                </strong>
              )}
              <RichArabicText
                text={block.text}
                onFootnoteClick={onFnClick}
                activeFootnote={activeFootnote}
              />
            </span>
          </p>
        );

      case 'evidence-label':
        return (
          <p
            key={idx}
            className={`font-matn ${matnSizeClass} text-[#24323D] dark:text-[#E5F0F3] my-2 flex items-start gap-2`}
          >
            <span className="text-[#8F9919] dark:text-[#C5D142] text-xs mt-2.5 shrink-0">▪</span>
            <span>
              {block.label && (
                <strong className="font-tajawal font-extrabold text-[#8F9919] dark:text-[#C5D142] ml-1.5">
                  {block.label}
                </strong>
              )}
              {block.text && (
                <RichArabicText
                  text={block.text}
                  onFootnoteClick={onFnClick}
                  activeFootnote={activeFootnote}
                />
              )}
            </span>
          </p>
        );

      case 'rationale':
      case 'example':
        return (
          <p
            key={idx}
            className={`font-matn ${matnSizeClass} text-[#24323D] dark:text-[#E5F0F3] my-2 flex items-start gap-2`}
          >
            <span className="text-[#4E5D6C] dark:text-[#9CB4BE] text-xs mt-2.5 shrink-0">▪</span>
            <span>
              {block.label && (
                <strong className="font-tajawal font-bold text-[#3B4A59] dark:text-[#CBD9DF] ml-1.5">
                  {block.label}
                </strong>
              )}
              <RichArabicText
                text={block.text}
                onFootnoteClick={onFnClick}
                activeFootnote={activeFootnote}
              />
            </span>
          </p>
        );

      case 'verse-poem':
        return (
          <div
            key={idx}
            className="my-5 py-4 px-5 rounded-xl bg-[#F4F8FA] dark:bg-[#0E1E26] border border-[#DCE7EC] dark:border-[#203845] flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-8 text-center font-matn text-xl sm:text-2xl font-bold text-[#24323D] dark:text-[#EDF4F6]"
          >
            <span>{block.text}</span>
            <span className="text-[#9BA825] dark:text-[#C5D142] text-base">✦</span>
            <span>{block.subText}</span>
          </div>
        );

      case 'signature':
        return (
          <div key={idx} className="my-5 space-y-1">
            {block.label && (
              <p className="font-tajawal text-lg font-extrabold text-[#1497A6] dark:text-[#4AD7E8]">
                {block.label}
              </p>
            )}
            <p className="font-tajawal text-sm font-semibold text-[#8F9919] dark:text-[#C5D142] whitespace-pre-line">
              {block.text}
            </p>
          </div>
        );

      case 'separator':
        return (
          <div
            key={idx}
            className="my-5 flex items-center justify-center gap-3 text-[#1497A6] dark:text-[#4AD7E8] select-none"
          >
            <span className="text-xs">❖</span>
            <span className="h-[1.5px] w-16 bg-[#8CD8E3] dark:bg-[#38C6D6]/40" />
            <span className="text-sm">❁</span>
            <span className="h-[1.5px] w-16 bg-[#8CD8E3] dark:bg-[#38C6D6]/40" />
            <span className="text-xs">❖</span>
          </div>
        );

      case 'prose':
      default:
        return (
          <p
            key={idx}
            className={`font-matn ${matnSizeClass} text-[#24323D] dark:text-[#E5F0F3] my-2 text-justify`}
          >
            <RichArabicText
              text={block.text}
              onFootnoteClick={onFnClick}
              activeFootnote={activeFootnote}
            />
          </p>
        );
    }
  };

  const renderAuthenticBookPage = (pageObj: MatnPage) => {
    // Special Page 1: Authentic Book Cover
    if (pageObj.kind === 'cover') {
      return (
        <article
          key={pageObj.page}
          className="relative bg-white dark:bg-[#112028] pdf-chevron-bg rounded-2xl border border-[#8CD8E3]/70 dark:border-[#38C6D6]/25 shadow-sm overflow-hidden min-h-[680px] flex flex-col justify-between"
        >
          {/* Decorative top geometric blocks */}
          <div className="absolute top-0 left-8 w-8 h-24 bg-[#E2E9EE]/60 dark:bg-[#1C3340]/60 pointer-events-none" />
          <div className="absolute top-0 left-20 w-5 h-16 bg-[#EEF3F6]/80 dark:bg-[#162933]/80 pointer-events-none" />

          <div className="relative z-10 px-6 sm:px-14 pt-12 pb-20 text-center space-y-6 my-auto">
            <p className="font-matn text-xl font-bold text-[#4E5D6C] dark:text-[#B5C6CE]">
              بسم الله الرحمن الرحيم
            </p>
            <div className="flex items-center justify-center gap-3 text-[#1497A6]">
              <span>❖</span>
              <span className="h-[1.5px] w-28 sm:w-44 bg-[#1497A6]/60" />
              <span>✦</span>
              <span className="h-[1.5px] w-28 sm:w-44 bg-[#1497A6]/60" />
              <span>❖</span>
            </div>

            <div className="space-y-3 py-2">
              <h1 className="font-tajawal text-3xl sm:text-5xl font-extrabold text-[#4E5D6C] dark:text-[#EDF4F6] tracking-tight">
                الإيضاح والتسهيل
              </h1>
              <p className="font-tajawal text-2xl sm:text-3xl font-extrabold text-[#4E5D6C] dark:text-[#D1E2E8]">
                شرح منار السبيل
              </p>
              <p className="font-tajawal text-lg sm:text-xl font-bold text-[#1497A6] dark:text-[#4AD7E8]">
                (بصيغة مدرسية معاصرة)
              </p>
            </div>

            <div className="max-w-lg mx-auto py-3 px-5 bg-[#E5F6F8] dark:bg-[#142F3A] border-y-2 border-[#1497A6]/60 text-sm sm:text-base font-bold text-[#24323D] dark:text-[#E5F0F3]">
              التقديم والمقدمة · كتاب الصيام · كتاب الاعتكاف
            </div>

            <div className="pt-4 space-y-5">
              <div className="space-y-1">
                <p className="text-xs font-bold text-[#1497A6] dark:text-[#4AD7E8]">تأليف</p>
                <p className="text-lg font-extrabold text-[#8F9919] dark:text-[#C5D142]">
                  خادمة العلم الشريف
                </p>
                <p className="text-xl sm:text-2xl font-extrabold text-[#4E5D6C] dark:text-[#EDF4F6]">
                  د. كاملة بنت محمد الكواري
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-xs font-bold text-[#1497A6] dark:text-[#4AD7E8]">تقديم</p>
                <p className="text-base sm:text-lg font-extrabold text-[#8F9919] dark:text-[#C5D142]">
                  الأستاذ الدكتور تركي بن عبيد آل مهران المري
                </p>
              </div>

              <p className="text-base font-extrabold text-[#4E5D6C] dark:text-[#B5C6CE] pt-2">
                دار ابن حزم
              </p>
            </div>
          </div>

          {/* Authentic Bottom-Left Architectural Cyan+Lime Corner Motif */}
          <div className="absolute bottom-0 left-0 w-36 h-40 pointer-events-none">
            <div className="w-full h-full bg-[#8AD7E2]/80 dark:bg-[#1497A6]/40 [clip-path:polygon(0_22%,100%_0,100%_100%,0_100%)]" />
            <div className="absolute bottom-0 left-0 w-24 h-28 bg-white dark:bg-[#112028] [clip-path:polygon(0_22%,100%_0,100%_100%,0_100%)]" />
            <div className="absolute bottom-0 left-0 w-20 h-24 bg-[#D7E79F]/90 dark:bg-[#8F9919]/45 [clip-path:polygon(0_22%,100%_0,100%_100%,0_100%)]" />
          </div>

          <div className="h-9 pdf-bottom-wave relative z-10" />
        </article>
      );
    }

    // Special Pages 10 & 59: Book Section Divider
    if (pageObj.kind === 'divider') {
      return (
        <article
          key={pageObj.page}
          className="relative bg-white dark:bg-[#112028] pdf-chevron-bg rounded-2xl border border-[#8CD8E3]/70 dark:border-[#38C6D6]/25 shadow-sm overflow-hidden min-h-[620px] flex flex-col justify-between"
        >
          <div className="relative z-10 px-6 sm:px-14 py-16 text-center space-y-8 my-auto">
            <div className="flex items-center justify-center gap-3 text-[#1497A6]">
              <span>❖</span>
              <span className="h-[1.5px] w-28 sm:w-44 bg-[#1497A6]/60" />
              <span>✦</span>
              <span className="h-[1.5px] w-28 sm:w-44 bg-[#1497A6]/60" />
              <span>❖</span>
            </div>

            <h2 className="font-tajawal text-4xl sm:text-5xl font-extrabold text-[#4E5D6C] dark:text-[#EDF4F6]">
              {pageObj.dividerTitle}
            </h2>

            {pageObj.dividerTopics && (
              <div className="max-w-xl mx-auto py-6 px-6 bg-[#F2F5E1] dark:bg-[#19281B] border-y-2 border-[#9BA825]/70 text-[#747D12] dark:text-[#C5D142] font-tajawal text-base sm:text-lg font-extrabold leading-loose">
                {pageObj.dividerTopics.join(' · ')}
              </div>
            )}

            <div className="flex items-center justify-center gap-3 text-[#9BA825]">
              <span>❖</span>
              <span className="h-[1.5px] w-16 bg-[#9BA825]/60" />
              <span>❖</span>
            </div>
          </div>

          {/* Architectural Cyan+Lime Corner */}
          <div className="absolute bottom-0 left-0 w-32 h-36 pointer-events-none">
            <div className="w-full h-full bg-[#8AD7E2]/80 dark:bg-[#1497A6]/40 [clip-path:polygon(0_22%,100%_0,100%_100%,0_100%)]" />
            <div className="absolute bottom-0 left-0 w-22 h-24 bg-white dark:bg-[#112028] [clip-path:polygon(0_22%,100%_0,100%_100%,0_100%)]" />
            <div className="absolute bottom-0 left-0 w-18 h-20 bg-[#D7E79F]/90 dark:bg-[#8F9919]/45 [clip-path:polygon(0_22%,100%_0,100%_100%,0_100%)]" />
          </div>

          <div className="relative z-10 h-11 pdf-bottom-wave flex items-center justify-between px-4">
            <span className="text-xs font-bold text-[#1497A6] dark:text-[#4AD7E8]">
              ص {toArabicDigits(pageObj.page)}
            </span>
          </div>
        </article>
      );
    }

    // Standard Content / Notes / TOC Authentic Book Page
    return (
      <article
        key={pageObj.page}
        id={`matn-p-${pageObj.page}`}
        className="relative bg-white dark:bg-[#112028] pdf-chevron-bg rounded-2xl border border-[#8CD8E3]/70 dark:border-[#38C6D6]/25 shadow-sm overflow-hidden flex flex-col justify-between"
      >
        {/* Top-Left Pastel Lime & Cyan Corner Blocks matching original PDF */}
        <div className="absolute top-0 left-6 w-10 h-14 bg-[#DCEAB2]/80 dark:bg-[#8F9919]/25 [clip-path:polygon(0_0,100%_0,100%_86%,0_100%)] pointer-events-none" />
        <div className="absolute top-0 left-0 w-5 h-7 bg-[#C6EDF2]/80 dark:bg-[#1497A6]/30 pointer-events-none" />

        {/* Running Header */}
        <div className="relative z-10 px-6 sm:px-10 pt-5 pb-2.5 flex items-center justify-between border-b border-[#8CD8E3]/70 dark:border-[#38C6D6]/25 text-xs">
          <span className="font-tajawal font-semibold text-[#5E6B76] dark:text-[#9CB4BE]">
            الإيضاح والتسهيل شرح منار السبيل
          </span>
          <span className="font-tajawal font-bold text-[#1497A6] dark:text-[#4AD7E8]">
            {pageObj.runningLabel}
          </span>
        </div>

        {/* Main Page Body */}
        <div className="relative z-10 px-6 sm:px-10 py-6 flex-1">
          {pageObj.kind === 'notes' ? (
            <div className="space-y-4">
              <div className="px-5 py-3 bg-[#E5F6F8] dark:bg-[#14303A] border-r-4 border-[#00A5B8] border-b border-[#B2E4EB] dark:border-[#38C6D6]/30 text-center">
                <h2 className="font-tajawal text-xl font-extrabold text-[#1497A6] dark:text-[#4AD7E8]">
                  ملاحظات (دفتر فوائد تفاعلي محفوظ تلقائيًا)
                </h2>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5E6B76] dark:text-[#9CB4BE]">
                <span>دوّن فوائدك وتنبيهات الدرس هنا، وتُحفظ تلقائيًا على جهازك.</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleCopyNotes}
                    disabled={!notesText.trim()}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#E5F6F8] dark:bg-[#173540] text-[#1497A6] dark:text-[#4AD7E8] font-bold disabled:opacity-40 cursor-pointer"
                  >
                    {copiedNotes ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedNotes ? 'تم النسخ' : 'نسخ'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setNotesText('')}
                    disabled={!notesText.trim()}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300 font-bold disabled:opacity-40 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>مسح</span>
                  </button>
                </div>
              </div>

              <textarea
                value={notesText}
                onChange={(e) => setNotesText(e.target.value)}
                rows={16}
                placeholder="اكتب ملاحظاتك وفوائدك العلمية وتلخيص المسائل هنا..."
                className="w-full p-4 rounded-xl bg-[#FAFCFD] dark:bg-[#0D1A21] border border-[#8CD8E3]/70 dark:border-[#38C6D6]/30 font-matn text-xl leading-[2.2] text-[#24323D] dark:text-[#EDF4F6] focus:outline-none focus:ring-2 focus:ring-[#1497A6]/40 resize-y"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(to bottom, transparent, transparent 43px, rgba(20,151,166,0.16) 44px)',
                }}
              />
            </div>
          ) : pageObj.kind === 'toc' ? (
            <div className="space-y-4">
              {pageObj.page === 70 && (
                <div className="px-5 py-3 bg-[#E5F6F8] dark:bg-[#14303A] border-r-4 border-[#00A5B8] border-b border-[#B2E4EB] dark:border-[#38C6D6]/30 text-center">
                  <h2 className="font-tajawal text-xl font-extrabold text-[#1497A6] dark:text-[#4AD7E8]">
                    فهرس الموضوعات (اضغط للانتقال المباشر)
                  </h2>
                </div>
              )}
              <div className="space-y-1.5 pt-1">
                {(pageObj.page === 70 ? MATN_TOC_PAGE_70 : MATN_TOC_PAGE_71).map(
                  (item, i) => (
                    <button
                      key={`${item.page}-${i}`}
                      type="button"
                      onClick={() => {
                        setLayoutMode('paginated');
                        onChangePage(item.page);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`w-full flex items-baseline gap-2 py-2 px-3 rounded-lg hover:bg-[#E5F6F8]/70 dark:hover:bg-[#16313C] transition-colors text-right cursor-pointer ${
                        item.level === 1
                          ? 'font-extrabold text-base text-[#1497A6] dark:text-[#4AD7E8]'
                          : item.level === 2
                          ? 'pr-6 font-bold text-sm text-[#24323D] dark:text-[#EDF4F6]'
                          : 'pr-12 font-medium text-sm text-[#5E6B76] dark:text-[#A8BDC7]'
                      }`}
                    >
                      <span className="shrink-0">{item.title}</span>
                      <span className="flex-1 border-b border-dotted border-[#8CD8E3] dark:border-[#38C6D6]/35 mx-1" />
                      <span className="font-bold text-[#1497A6] dark:text-[#4AD7E8] shrink-0">
                        {toArabicDigits(item.page)}
                      </span>
                    </button>
                  )
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-1">
              {pageObj.blocks.map((block, bIdx) =>
                renderBlock(block, bIdx, pageObj)
              )}
            </div>
          )}

          {/* Authentic Page-Bottom Footnotes (الحواشي والتخريجات) */}
          {showFootnotes && pageObj.footnotes && pageObj.footnotes.length > 0 && (
            <aside className="mt-8 pt-4 border-t border-[#1497A6]/45 dark:border-[#38C6D6]/35 space-y-1.5">
              {pageObj.footnotes.map((fn, fIdx) => {
                const highlighted = activeFootnote === fn.num;
                return (
                  <p
                    key={`${pageObj.page}-fn-${fIdx}`}
                    id={`fn-p${pageObj.page}-${fn.num}`}
                    className={`font-matn text-[15px] sm:text-[16px] leading-[1.75] px-2 py-1 rounded transition-colors ${
                      highlighted
                        ? 'bg-[#E5F6F8] dark:bg-[#173642] text-[#0D6773] dark:text-[#EDF4F6]'
                        : 'text-[#4E5D6C] dark:text-[#B3C5CE]'
                    }`}
                  >
                    <strong className="font-tajawal text-xs font-bold text-[#1497A6] dark:text-[#4AD7E8] ml-1.5">
                      ({fn.num})
                    </strong>
                    <RichArabicText text={fn.text} />
                  </p>
                );
              })}
            </aside>
          )}
        </div>

        {/* Authentic Bottom Chevron Wave + Centered Slate Badge + Cyan Diagonal Page Ribbon */}
        <footer className="relative h-12 pdf-bottom-wave flex items-center justify-center px-4 mt-2">
          <span className="px-6 py-1 bg-[#E2E7EC] dark:bg-[#1B2F3A] text-[#4E5D6C] dark:text-[#C4D5DC] text-xs font-bold rounded-xs">
            {pageObj.runningLabel}
          </span>

          <div
            title={`الصفحة ${toArabicDigits(pageObj.page)} من ٧١`}
            className="absolute bottom-0 left-0 h-11 w-14 bg-[#D8F2F6] dark:bg-[#143742] [clip-path:polygon(0_0,85%_20%,100%_100%,0_100%)] flex items-end justify-start pr-3 pb-1.5 pl-3"
          >
            <span className="font-tajawal text-sm font-extrabold text-[#1497A6] dark:text-[#4AD7E8]">
              {toArabicDigits(pageObj.page)}
            </span>
          </div>
        </footer>
      </article>
    );
  };

  return (
    <div className="space-y-4 pb-12">
      {/* Unified Reader Control Toolbar (Single Clean Row + Wrapping Only on Narrow Mobile) */}
      <div className="rounded-2xl bg-white dark:bg-[#112028] border border-[#8CD8E3]/60 dark:border-[#38C6D6]/25 p-3 shadow-xs flex flex-wrap items-center justify-between gap-2.5">
        {/* Right Group: Paginated vs Continuous Toggle + Chapter TOC */}
        <div className="flex flex-wrap items-center gap-2">
          <div
            role="tablist"
            aria-label="نمط قراءة المتن"
            className="inline-flex items-center p-0.5 rounded-xl bg-[#F3F7F9] dark:bg-[#0D1A21] border border-[#DCE7EC] dark:border-[#1E3540]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={layoutMode === 'paginated'}
              onClick={() => setLayoutMode('paginated')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                layoutMode === 'paginated'
                  ? 'bg-[#1497A6] text-white shadow-xs'
                  : 'text-[#4E5D6C] dark:text-[#9CB4BE] hover:text-[#1497A6]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>صفحي (١–٧١)</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={layoutMode === 'continuous'}
              onClick={() => setLayoutMode('continuous')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                layoutMode === 'continuous'
                  ? 'bg-[#1497A6] text-white shadow-xs'
                  : 'text-[#4E5D6C] dark:text-[#9CB4BE] hover:text-[#1497A6]'
              }`}
            >
              <ScrollText className="w-3.5 h-3.5" />
              <span>مستمر بالأبواب</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setTocOpen((o) => !o)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F3F7F9] dark:bg-[#182C36] border border-[#DCE7EC] dark:border-[#243E4A] text-xs font-bold text-[#3B4A59] dark:text-[#DCE8EC] hover:border-[#1497A6] cursor-pointer whitespace-nowrap shrink-0"
          >
            <List className="w-3.5 h-3.5 text-[#1497A6]" />
            <span>فهرس الأبواب</span>
          </button>

          {/* Page Jump Form */}
          {layoutMode === 'paginated' && (
            <form onSubmit={handleJumpInputSubmit} className="inline-flex items-center gap-1.5">
              <span className="text-xs text-[#5E6B76] dark:text-[#9CB4BE] font-semibold">صفحة</span>
              <input
                type="number"
                min={1}
                max={71}
                value={pageInput}
                onChange={(e) => setPageInput(e.target.value)}
                aria-label="رقم الصفحة"
                className="w-14 px-2 py-1 rounded-lg bg-[#F3F7F9] dark:bg-[#0D1A21] border border-[#8CD8E3]/70 dark:border-[#38C6D6]/30 text-center text-xs font-bold text-[#1497A6] dark:text-[#4AD7E8] focus:outline-none"
              />
              <span className="text-xs text-[#5E6B76] dark:text-[#9CB4BE]">/ ٧١</span>
            </form>
          )}
        </div>

        {/* Left Group: Font Scale, Footnotes Toggle, Motion Toggle, Slide Jump, Bookmark */}
        <div className="flex flex-wrap items-center gap-1.5">
          {activeMotionGraphic && (
            <button
              type="button"
              onClick={() => setShowMotion((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                showMotion
                  ? 'bg-[#8F9919] text-white border-[#747D12]'
                  : 'bg-[#F2F5E1] dark:bg-[#1B2B1C] text-[#747D12] dark:text-[#C5D142] border-[#D4E49C] dark:border-[#8F9919]/40 hover:bg-[#E8F0CD]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{showMotion ? 'إخفاء الموشن' : 'موشن توضيحي'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onOpenMindMap(getMindMapIdForMatnPage(activePageObj.page))}
            title="فتح الخريطة الذهنية التفاعلية لهذا الباب"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#ECEFF4] dark:bg-[#1E2B3A] hover:bg-[#DFE5EE] text-[#455168] dark:text-[#C4D2E5] border border-[#C6D0DF] dark:border-[#394E66] text-xs font-bold cursor-pointer whitespace-nowrap shrink-0"
          >
            <Network className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">خريطة الباب</span>
          </button>

          {activePageObj.slidePage && (
            <button
              type="button"
              onClick={() => onJumpToSlide(activePageObj.slidePage!)}
              title="فتح الشريحة المقابلة في العرض التقديمي"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#E5F6F8] dark:bg-[#15313C] text-[#0E7986] dark:text-[#4AD7E8] border border-[#8CD8E3]/70 dark:border-[#38C6D6]/30 text-xs font-bold cursor-pointer whitespace-nowrap shrink-0"
            >
              <Presentation className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">الشريحة {toArabicDigits(activePageObj.slidePage)}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowFootnotes((s) => !s)}
            title="إظهار أو إخفاء الحواشي والتخريجات"
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer whitespace-nowrap shrink-0 ${
              showFootnotes
                ? 'bg-[#E5F6F8] dark:bg-[#15313C] text-[#1497A6] dark:text-[#4AD7E8] border-[#8CD8E3]/70 dark:border-[#38C6D6]/30'
                : 'bg-[#F3F7F9] dark:bg-[#182C36] text-[#5E6B76] dark:text-[#9CB4BE] border-[#DCE7EC] dark:border-[#243E4A]'
            }`}
          >
            <MessageSquareText className="w-3.5 h-3.5" />
            <span className="hidden md:inline">الحواشي</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setFontScale((f) =>
                f === 'normal' ? 'large' : f === 'large' ? 'xlarge' : 'normal'
              )
            }
            title="تغيير حجم خط المتن"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#F3F7F9] dark:bg-[#182C36] border border-[#DCE7EC] dark:border-[#243E4A] text-xs font-bold text-[#3B4A59] dark:text-[#DCE8EC] hover:border-[#1497A6] cursor-pointer whitespace-nowrap shrink-0"
          >
            <Type className="w-3.5 h-3.5 text-[#1497A6]" />
            <span>{fontScale === 'normal' ? 'أ' : fontScale === 'large' ? 'أ+' : 'أ++'}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              onToggleBookmark({
                id: bookmarkId,
                unitId: activePageObj.chapterId,
                unitTitle: activePageObj.runningLabel,
                title: `المتن ص ${toArabicDigits(activePageObj.page)}: ${activePageObj.chapterTitle}`,
                excerpt: activePageObj.blocks[0]?.text?.slice(0, 90) ?? activePageObj.runningLabel,
                kind: 'matn-page',
                page: activePageObj.page,
              })
            }
            title={isBookmarked ? 'إزالة من المفضلة' : 'حفظ الصفحة في المفضلة'}
            className={`p-2 rounded-xl border cursor-pointer ${
              isBookmarked
                ? 'bg-[#8F9919] text-white border-[#747D12]'
                : 'bg-[#F3F7F9] dark:bg-[#182C36] text-[#4E5D6C] dark:text-[#B5C6CE] border-[#DCE7EC] dark:border-[#243E4A]'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" fill={isBookmarked ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>

      {/* Expandable Chapter Quick-Jump Panel */}
      <AnimatePresence>
        {tocOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="rounded-2xl bg-white dark:bg-[#112028] border border-[#8CD8E3]/60 dark:border-[#38C6D6]/25 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-[#1497A6] dark:text-[#4AD7E8]">
                  أبواب المتن الأصلي (٧١ صفحة) — اضغط للانتقال
                </p>
                <button
                  type="button"
                  onClick={() => setTocOpen(false)}
                  className="p-1 rounded-lg hover:bg-[#F3F7F9] dark:hover:bg-[#182C36] text-[#5E6B76] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                {MATN_CHAPTER_GROUPS.map((grp) => {
                  const active = grp.id === activeChapterGroup.id;
                  return (
                    <button
                      key={grp.id}
                      type="button"
                      onClick={() => {
                        onChangePage(grp.startPage);
                        setTocOpen(false);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`p-2.5 rounded-xl border text-right transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#E5F6F8] dark:bg-[#15323E] border-[#1497A6] text-[#0E7986] dark:text-[#4AD7E8]'
                          : 'bg-[#F8FBFC] dark:bg-[#0D1A21] border-[#DCE7EC] dark:border-[#1E3540] text-[#3B4A59] dark:text-[#C5D5DC] hover:border-[#8CD8E3]'
                      }`}
                    >
                      <p className="text-xs font-bold leading-snug">{grp.title}</p>
                      <p className="text-[11px] text-[#5E6B76] dark:text-[#9CB4BE] mt-0.5">
                        ص {toArabicDigits(grp.startPage)}
                        {grp.endPage > grp.startPage ? ` – ${toArabicDigits(grp.endPage)}` : ''}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area: Optional Split-Pane with Non-Destructive Motion Graphics */}
      <div
        className={`grid grid-cols-1 gap-5 items-start ${
          showMotion && activeMotionGraphic ? 'xl:grid-cols-12' : ''
        }`}
      >
        {/* Book Page(s) Column */}
        <div
          className={
            showMotion && activeMotionGraphic
              ? 'xl:col-span-7 space-y-5'
              : 'max-w-4xl mx-auto w-full space-y-5'
          }
        >
          {layoutMode === 'paginated' ? (
            <>
              <motion.div
                key={activePageObj.page}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22 }}
              >
                {renderAuthenticBookPage(activePageObj)}
              </motion.div>

              {/* Paginated Bottom Navigation */}
              <div className="flex items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => {
                    onChangePage(currentPage - 1);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white dark:bg-[#112028] border border-[#8CD8E3]/70 dark:border-[#38C6D6]/30 text-xs sm:text-sm font-bold text-[#1497A6] dark:text-[#4AD7E8] disabled:opacity-35 hover:bg-[#E5F6F8] cursor-pointer whitespace-nowrap"
                >
                  <ChevronRight className="w-4 h-4" />
                  <span>الصفحة السابقة</span>
                </button>

                <span className="text-xs font-bold text-[#4E5D6C] dark:text-[#9CB4BE]">
                  صفحة {toArabicDigits(currentPage)} من {toArabicDigits(71)} · {activePageObj.runningLabel}
                </span>

                <button
                  type="button"
                  disabled={currentPage >= 71}
                  onClick={() => {
                    onChangePage(currentPage + 1);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1497A6] hover:bg-[#0F7E8B] text-white text-xs sm:text-sm font-bold disabled:opacity-35 cursor-pointer whitespace-nowrap"
                >
                  <span>الصفحة التالية</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            </>
          ) : (
            /* Continuous Chapter Reading Mode */
            <div className="space-y-5">
              {/* Active Chapter Selector Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 rounded-xl bg-[#E5F6F8] dark:bg-[#142F3A] border-r-4 border-[#00A5B8]">
                <div>
                  <p className="text-[11px] font-bold text-[#8F9919] dark:text-[#C5D142]">
                    القراءة المستمرة حسب الأبواب · الصفحات {toArabicDigits(activeChapterGroup.startPage)}–
                    {toArabicDigits(activeChapterGroup.endPage)}
                  </p>
                  <h2 className="text-base font-extrabold text-[#1497A6] dark:text-[#4AD7E8]">
                    {activeChapterGroup.title}
                  </h2>
                </div>
                <div className="flex items-center gap-1.5">
                  {MATN_CHAPTER_GROUPS.findIndex((g) => g.id === activeChapterGroup.id) > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        const i = MATN_CHAPTER_GROUPS.findIndex((g) => g.id === activeChapterGroup.id);
                        onChangePage(MATN_CHAPTER_GROUPS[i - 1].startPage);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#112028] text-xs font-bold text-[#1497A6] dark:text-[#4AD7E8] cursor-pointer"
                    >
                      الباب السابق
                    </button>
                  )}
                  {MATN_CHAPTER_GROUPS.findIndex((g) => g.id === activeChapterGroup.id) <
                    MATN_CHAPTER_GROUPS.length - 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        const i = MATN_CHAPTER_GROUPS.findIndex((g) => g.id === activeChapterGroup.id);
                        onChangePage(MATN_CHAPTER_GROUPS[i + 1].startPage);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#1497A6] text-white text-xs font-bold cursor-pointer"
                    >
                      الباب التالي
                    </button>
                  )}
                </div>
              </div>

              {continuousPages.map((pg) => renderAuthenticBookPage(pg))}
            </div>
          )}
        </div>

        {/* Non-Destructive Side Motion Graphics Panel */}
        <AnimatePresence>
          {showMotion && activeMotionGraphic && (
            <motion.aside
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              className="xl:col-span-5 xl:sticky xl:top-20 space-y-3"
            >
              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#F2F5E1] dark:bg-[#1B2A1C] border border-[#D4E49C] dark:border-[#8F9919]/40">
                <span className="text-xs font-bold text-[#747D12] dark:text-[#C5D142] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{activePageObj.motionLabel ?? 'موشن توضيحي مرافق للنص'}</span>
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
              <WidgetRenderer type={activeMotionGraphic} />
            </motion.aside>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
