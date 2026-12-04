import { BookOpen, BookText, CheckCircle2, Home, Network, Presentation, Sparkles, X } from 'lucide-react';
import { UnitSection } from '../types/content';
import { MATN_CHAPTER_GROUPS } from '../data/matnPages';
import { toArabicDigits } from '../utils/arabicText';

interface SidebarNavProps {
  units: UnitSection[];
  activeUnitId: string;
  activeViewMode: 'overview' | 'matn' | 'presentation' | 'mindmaps' | 'motion' | 'chapter';
  currentMatnPage: number;
  quizScores: Record<string, { score: number; total: number }>;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onGoOverview: () => void;
  onOpenMatnPage: (page: number) => void;
  onOpenSlidePage: (page: number) => void;
  onOpenMindMaps: (mapId?: string) => void;
  onOpenMotionStudio: () => void;
  onSelectUnit: (unitId: string) => void;
}

export function SidebarNav({
  units,
  activeUnitId,
  activeViewMode,
  currentMatnPage,
  quizScores,
  mobileOpen,
  onCloseMobile,
  onGoOverview,
  onOpenMatnPage,
  onOpenSlidePage,
  onOpenMindMaps,
  onOpenMotionStudio,
  onSelectUnit,
}: SidebarNavProps) {
  const siyamUnits = units.filter((u) => u.book === 'siyam');
  const itikafUnits = units.filter((u) => u.book === 'itikaf');

  const navBody = (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-[#8CD8E3]/50 dark:border-[#38C6D6]/20 flex items-center justify-between">
        <div>
          <p className="text-[11px] font-bold text-[#8F9919] dark:text-[#C5D142]">
            الإيضاح والتسهيل شرح منار السبيل
          </p>
          <p className="text-sm font-extrabold text-[#1497A6] dark:text-[#4AD7E8]">
            التنقل السريع في الكتابين
          </p>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="إغلاق القائمة"
          className="lg:hidden p-1.5 rounded-lg hover:bg-[#E5F6F8] dark:hover:bg-[#182C36] text-[#4E5D6C] dark:text-[#B5C6CE] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Scrollable Links */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-5">
        {/* Top Quick Modes */}
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => {
              onGoOverview();
              onCloseMobile();
            }}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              activeViewMode === 'overview'
                ? 'bg-[#1497A6] text-white'
                : 'text-[#3B4A59] dark:text-[#DCE8EC] hover:bg-[#E5F6F8]/70 dark:hover:bg-[#152D37]'
            }`}
          >
            <Home className="w-4 h-4 shrink-0" />
            <span>الغلاف والفهرس العام</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onOpenMatnPage(currentMatnPage);
              onCloseMobile();
            }}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              activeViewMode === 'matn'
                ? 'bg-[#1497A6] text-white'
                : 'text-[#3B4A59] dark:text-[#DCE8EC] hover:bg-[#E5F6F8]/70 dark:hover:bg-[#152D37]'
            }`}
          >
            <BookText className="w-4 h-4 shrink-0" />
            <span>المتن الأصلي (٧١ صفحة)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onOpenSlidePage(1);
              onCloseMobile();
            }}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              activeViewMode === 'presentation'
                ? 'bg-[#1497A6] text-white'
                : 'text-[#3B4A59] dark:text-[#DCE8EC] hover:bg-[#E5F6F8]/70 dark:hover:bg-[#152D37]'
            }`}
          >
            <Presentation className="w-4 h-4 shrink-0" />
            <span>الشرائح الأصلية (٢١٨ شريحة)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onOpenMindMaps('map-master');
              onCloseMobile();
            }}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              activeViewMode === 'mindmaps'
                ? 'bg-[#5C6985] text-white'
                : 'text-[#455168] dark:text-[#C4D2E5] hover:bg-[#ECEFF4] dark:hover:bg-[#1E2B3A]'
            }`}
          >
            <Network className="w-4 h-4 shrink-0" />
            <span>الخرائط الذهنية (١٠ خرائط)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onOpenMotionStudio();
              onCloseMobile();
            }}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              activeViewMode === 'motion'
                ? 'bg-[#8F9919] text-white'
                : 'text-[#747D12] dark:text-[#C5D142] hover:bg-[#F2F5E1] dark:hover:bg-[#1A291C]'
            }`}
          >
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>استوديو الموشن (١٣ مشهداً)</span>
          </button>
        </div>

        {/* Context-Aware Navigation: Matn Chapters when in Matn Mode, otherwise Review Units */}
        {activeViewMode === 'matn' ? (
          <div className="space-y-1.5">
            <p className="px-2 text-[11px] font-extrabold text-[#1497A6] dark:text-[#4AD7E8]">
              أبواب المتن الأصلي (ص ١–٧١)
            </p>
            {MATN_CHAPTER_GROUPS.map((grp) => {
              const active =
                currentMatnPage >= grp.startPage && currentMatnPage <= grp.endPage;
              return (
                <button
                  key={grp.id}
                  type="button"
                  onClick={() => {
                    onOpenMatnPage(grp.startPage);
                    onCloseMobile();
                  }}
                  className={`w-full text-right px-3 py-2 rounded-xl text-xs transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                    active
                      ? 'bg-[#E5F6F8] dark:bg-[#15323E] text-[#0E7986] dark:text-[#4AD7E8] font-bold border-r-3 border-[#00A5B8]'
                      : 'text-[#3B4A59] dark:text-[#C4D5DC] hover:bg-[#F3F7F9] dark:hover:bg-[#152832] font-medium'
                  }`}
                >
                  <span className="truncate">{grp.title}</span>
                  <span className="text-[10px] font-bold text-[#5E6B76] dark:text-[#8FA5AF] shrink-0">
                    ص {toArabicDigits(grp.startPage)}
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <>
            <div className="space-y-1">
              <p className="px-2 text-[11px] font-extrabold text-[#1497A6] dark:text-[#4AD7E8] flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                <span>أبواب المراجعة — كتاب الصيام</span>
              </p>
              {siyamUnits.map((u) => {
                const isActive = activeViewMode === 'chapter' && activeUnitId === u.id;
                const done = Boolean(quizScores[u.id]);
                return (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => {
                      onSelectUnit(u.id);
                      onCloseMobile();
                    }}
                    className={`w-full text-right px-3 py-2 rounded-xl text-xs transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                      isActive
                        ? 'bg-[#E5F6F8] dark:bg-[#15323E] text-[#0E7986] dark:text-[#4AD7E8] font-bold border-r-3 border-[#00A5B8]'
                        : 'text-[#3B4A59] dark:text-[#C4D5DC] hover:bg-[#F3F7F9] dark:hover:bg-[#152832] font-medium'
                    }`}
                  >
                    <span className="truncate">
                      {toArabicDigits(u.order)}. {u.title}
                    </span>
                    {done && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1497A6] dark:text-[#4AD7E8] shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="space-y-1">
              <p className="px-2 text-[11px] font-extrabold text-[#8F9919] dark:text-[#C5D142] flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                <span>أبواب المراجعة — كتاب الاعتكاف</span>
              </p>
              {itikafUnits.map((u) => {
                const isActive = activeViewMode === 'chapter' && activeUnitId === u.id;
                const done = Boolean(quizScores[u.id]);
                return (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => {
                      onSelectUnit(u.id);
                      onCloseMobile();
                    }}
                    className={`w-full text-right px-3 py-2 rounded-xl text-xs transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                      isActive
                        ? 'bg-[#F2F5E1] dark:bg-[#1B2B1C] text-[#747D12] dark:text-[#C5D142] font-bold border-r-3 border-[#9BA825]'
                        : 'text-[#3B4A59] dark:text-[#C4D5DC] hover:bg-[#F3F7F9] dark:hover:bg-[#152832] font-medium'
                    }`}
                  >
                    <span className="truncate">
                      {toArabicDigits(u.order)}. {u.title}
                    </span>
                    {done && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#8F9919] dark:text-[#C5D142] shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </nav>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block w-72 shrink-0 border-l border-[#8CD8E3]/50 dark:border-[#38C6D6]/20 bg-white/90 dark:bg-[#112028]/90 sticky top-16 h-[calc(100vh-4rem)]">
        {navBody}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            onClick={onCloseMobile}
            className="fixed inset-0 bg-[#0B161B]/50 backdrop-blur-xs"
          />
          <aside className="relative z-10 w-80 max-w-[85vw] bg-white dark:bg-[#112028] h-full shadow-xl border-l border-[#8CD8E3]/50 dark:border-[#38C6D6]/25">
            {navBody}
          </aside>
        </div>
      )}
    </>
  );
}
