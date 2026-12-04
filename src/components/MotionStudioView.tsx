import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, BookText, Presentation, ArrowLeft } from 'lucide-react';
import { MOTION_GRAPHICS_CATALOG } from '../data/verbatimSlides';
import { InteractiveWidgetType } from '../types/content';
import { WidgetRenderer } from './widgets/WidgetRenderer';
import { toArabicDigits } from '../utils/arabicText';

interface MotionStudioViewProps {
  initialWidget?: InteractiveWidgetType;
  onJumpToMatnPage: (page: number) => void;
  onJumpToSlidePage: (page: number) => void;
}

export function MotionStudioView({
  initialWidget,
  onJumpToMatnPage,
  onJumpToSlidePage,
}: MotionStudioViewProps) {
  const [filterBook, setFilterBook] = useState<'all' | 'siyam' | 'itikaf'>('all');
  const [activeId, setActiveId] = useState<InteractiveWidgetType>(
    initialWidget ?? MOTION_GRAPHICS_CATALOG[0].id
  );

  useEffect(() => {
    if (initialWidget) {
      setActiveId(initialWidget);
      setFilterBook('all');
    }
  }, [initialWidget]);

  const filtered = MOTION_GRAPHICS_CATALOG.filter(
    (m) => filterBook === 'all' || m.book === filterBook
  );

  const activeMeta =
    MOTION_GRAPHICS_CATALOG.find((m) => m.id === activeId) ?? MOTION_GRAPHICS_CATALOG[0];

  return (
    <div className="space-y-6 pb-12">
      {/* Studio Header Banner matching Original PDF Identity */}
      <div className="rounded-2xl bg-white dark:bg-[#112028] border border-[#8CD8E3]/60 dark:border-[#38C6D6]/25 overflow-hidden shadow-sm">
        <div className="px-5 py-4 bg-[#E5F6F8] dark:bg-[#152B34] border-r-4 border-[#00A5B8] flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold text-[#8F9919] dark:text-[#C5D142] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>التصوير التفاعلي والموشن جرافيك · ١٣ مشهداً تعليمياً</span>
            </p>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#1497A6] dark:text-[#4AD7E8] mt-0.5">
              استوديو الموشن جرافيك التفاعلي لكتابي الصيام والاعتكاف
            </h1>
          </div>

          <div className="flex items-center gap-1.5 bg-white/85 dark:bg-[#0D1A21] p-1 rounded-xl border border-[#8CD8E3]/50 dark:border-[#38C6D6]/25">
            {[
              { id: 'all', label: 'الكل (١٣)' },
              { id: 'siyam', label: 'كتاب الصيام (١١)' },
              { id: 'itikaf', label: 'كتاب الاعتكاف (٢)' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterBook(tab.id as 'all' | 'siyam' | 'itikaf')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  filterBook === tab.id
                    ? 'bg-[#1497A6] text-white'
                    : 'text-[#4E5D6C] dark:text-[#9CB4BE] hover:text-[#1497A6]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2-Zone Educational Studio Layout: Interactive Scene + Selector Rail */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Scene Selector Rail */}
        <aside className="xl:col-span-4 space-y-2 max-h-[760px] overflow-y-auto pl-1">
          {filtered.map((item, idx) => {
            const isSelected = item.id === activeMeta.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`w-full text-right p-3.5 rounded-xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#E5F6F8] dark:bg-[#15323E] border-[#1497A6] dark:border-[#38C6D6] shadow-xs'
                    : 'bg-white dark:bg-[#112028] border-[#DCE7EC] dark:border-[#1E3540] hover:border-[#8CD8E3]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-bold mb-1">
                  <span className={item.book === 'siyam' ? 'text-[#1497A6] dark:text-[#4AD7E8]' : 'text-[#8F9919] dark:text-[#C5D142]'}>
                    {toArabicDigits(idx + 1)}. {item.book === 'siyam' ? 'كتاب الصيام' : 'كتاب الاعتكاف'}
                  </span>
                  <span className="text-[#5E6B76] dark:text-[#9CB4BE]">
                    ص {toArabicDigits(item.matnPage)} · {item.slideRange}
                  </span>
                </div>
                <p className="text-sm font-bold text-[#24323D] dark:text-[#EDF4F6] leading-snug">
                  {item.title}
                </p>
                <p className="text-xs text-[#5E6B76] dark:text-[#9CB4BE] mt-1 line-clamp-2">
                  {item.subtitle}
                </p>
              </button>
            );
          })}
        </aside>

        {/* Active Interactive Motion Stage */}
        <div className="xl:col-span-8 space-y-4">
          <motion.div
            key={activeMeta.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            <WidgetRenderer type={activeMeta.id} />
          </motion.div>

          {/* Direct Links to Verbatim Matn Page & Verbatim Slide */}
          <div className="rounded-xl bg-white dark:bg-[#112028] border border-[#8CD8E3]/50 dark:border-[#38C6D6]/25 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-bold text-[#8F9919] dark:text-[#C5D142]">
                الربط المباشر بالنص الأصلي دون تعديل:
              </p>
              <p className="text-xs text-[#4E5D6C] dark:text-[#A8BDC7]">
                {activeMeta.concepts.join(' · ')}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onJumpToMatnPage(activeMeta.matnPage)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1497A6] hover:bg-[#0F7E8B] text-white text-xs font-bold cursor-pointer whitespace-nowrap shrink-0"
              >
                <BookText className="w-3.5 h-3.5" />
                <span>افتح المتن ص {toArabicDigits(activeMeta.matnPage)}</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onJumpToSlidePage(activeMeta.startPage)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#F2F5E1] dark:bg-[#1B2A1C] hover:bg-[#E7EECE] text-[#747D12] dark:text-[#C5D142] border border-[#D4E49C] dark:border-[#8F9919]/40 text-xs font-bold cursor-pointer whitespace-nowrap shrink-0"
              >
                <Presentation className="w-3.5 h-3.5" />
                <span>الشريحة {toArabicDigits(activeMeta.startPage)}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
