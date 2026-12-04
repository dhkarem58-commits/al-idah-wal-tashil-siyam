import { useEffect, useMemo, useState } from 'react';
import {
  Menu,
  Search,
  Bookmark,
  Sun,
  Moon,
  BookText,
  Presentation,
  Sparkles,
  GraduationCap,
  Home,
  Type,
  BookOpenCheck,
  Network,
} from 'lucide-react';
import { ALL_UNITS, BOOK_METADATA } from './data';
import { ALL_VERBATIM_SLIDES } from './data/verbatimSlides';
import { BookmarkItem, InteractiveWidgetType } from './types/content';
import { OverviewLanding } from './components/OverviewLanding';
import { SidebarNav } from './components/SidebarNav';
import { MatnReaderView } from './components/MatnReaderView';
import { PresentationDeck } from './components/PresentationDeck';
import { MindMapStudioView } from './components/mindmap/MindMapStudioView';
import { MotionStudioView } from './components/MotionStudioView';
import { ChapterView } from './components/ChapterView';
import { SearchModal } from './components/SearchModal';
import { BookmarksDrawer } from './components/BookmarksDrawer';

type ViewMode = 'overview' | 'matn' | 'presentation' | 'mindmaps' | 'motion' | 'chapter';
type FontScale = 'normal' | 'large' | 'xlarge';

const STORAGE_KEYS = {
  theme: 'siyam_theme_v2',
  bookmarks: 'siyam_bookmarks_v2',
  quizzes: 'siyam_quizzes_v1',
  activeUnit: 'siyam_active_unit_v1',
  matnPage: 'siyam_matn_page_v1',
  slidePage: 'siyam_slide_page_v1',
  mindMapId: 'siyam_mindmap_id_v1',
};

export default function App() {
  // Default to authentic light visual identity of the original PDF, with optional Dark Mode toggle
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.theme) === 'dark';
    } catch {
      return false;
    }
  });

  const [viewMode, setViewMode] = useState<ViewMode>('overview');

  const [matnPage, setMatnPage] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem(STORAGE_KEYS.matnPage));
      if (saved >= 1 && saved <= 71) return saved;
    } catch {
      // ignore
    }
    return 1;
  });

  const [slidePage, setSlidePage] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem(STORAGE_KEYS.slidePage));
      if (saved >= 1 && saved <= ALL_VERBATIM_SLIDES.length) return saved;
    } catch {
      // ignore
    }
    return 1;
  });

  const [activeUnitId, setActiveUnitId] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.activeUnit);
      if (saved && ALL_UNITS.some((u) => u.id === saved)) return saved;
    } catch {
      // ignore
    }
    return ALL_UNITS[0].id;
  });

  const [activeMindMapId, setActiveMindMapId] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.mindMapId) || 'map-master';
    } catch {
      return 'map-master';
    }
  });

  const [activeMotionWidget, setActiveMotionWidget] = useState<InteractiveWidgetType | undefined>(
    undefined
  );

  const [fontScale, setFontScale] = useState<FontScale>('normal');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [bookmarksOpen, setBookmarksOpen] = useState(false);

  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.bookmarks);
      return raw ? (JSON.parse(raw) as BookmarkItem[]) : [];
    } catch {
      return [];
    }
  });

  const [quizScores, setQuizScores] = useState<Record<string, { score: number; total: number }>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.quizzes);
      return raw ? (JSON.parse(raw) as Record<string, { score: number; total: number }>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      localStorage.setItem(STORAGE_KEYS.theme, darkMode ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(bookmarks));
    } catch {
      // ignore
    }
  }, [bookmarks]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.quizzes, JSON.stringify(quizScores));
    } catch {
      // ignore
    }
  }, [quizScores]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.activeUnit, activeUnitId);
    } catch {
      // ignore
    }
  }, [activeUnitId]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.matnPage, String(matnPage));
    } catch {
      // ignore
    }
  }, [matnPage]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.slidePage, String(slidePage));
    } catch {
      // ignore
    }
  }, [slidePage]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.mindMapId, activeMindMapId);
    } catch {
      // ignore
    }
  }, [activeMindMapId]);

  // Global "/" shortcut for search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        !(
          e.target instanceof HTMLInputElement ||
          e.target instanceof HTMLTextAreaElement ||
          e.target instanceof HTMLSelectElement
        )
      ) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const activeUnitIndex = Math.max(
    0,
    ALL_UNITS.findIndex((u) => u.id === activeUnitId)
  );
  const activeUnit = ALL_UNITS[activeUnitIndex] ?? ALL_UNITS[0];
  const bookmarkedIds = useMemo(() => new Set(bookmarks.map((b) => b.id)), [bookmarks]);

  const handleToggleBookmark = (item: BookmarkItem) => {
    setBookmarks((prev) => {
      if (prev.some((b) => b.id === item.id)) {
        return prev.filter((b) => b.id !== item.id);
      }
      return [item, ...prev];
    });
  };

  const handleOpenMatnPage = (page: number) => {
    const clamped = Math.max(1, Math.min(71, page));
    setMatnPage(clamped);
    setViewMode('matn');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSlidePage = (page: number) => {
    const clamped = Math.max(1, Math.min(ALL_VERBATIM_SLIDES.length, page));
    setSlidePage(clamped);
    setViewMode('presentation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSlideAtUnit = (unitId: string) => {
    const found = ALL_VERBATIM_SLIDES.find((s) => s.unitId === unitId);
    handleOpenSlidePage(found ? found.page : 1);
  };

  const handleOpenMindMaps = (mapId?: string) => {
    if (mapId) setActiveMindMapId(mapId);
    setViewMode('mindmaps');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenMotionWidget = (widget: InteractiveWidgetType) => {
    setActiveMotionWidget(widget);
    setViewMode('motion');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectUnit = (unitId: string, issueId?: string) => {
    setActiveUnitId(unitId);
    setViewMode('chapter');
    if (issueId) {
      window.setTimeout(() => {
        const el = document.getElementById(issueId);
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 140);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBookmarkJump = (item: BookmarkItem) => {
    if (item.kind === 'matn-page' && item.page) {
      handleOpenMatnPage(item.page);
    } else if (item.kind === 'slide' && item.page) {
      handleOpenSlidePage(item.page);
    } else {
      handleSelectUnit(item.unitId, item.kind === 'issue' ? item.id : undefined);
    }
  };

  const handleCompleteQuiz = (unitId: string, score: number, total: number) => {
    setQuizScores((prev) => ({ ...prev, [unitId]: { score, total } }));
  };

  const fontSizeClass =
    fontScale === 'normal' ? 'text-base' : fontScale === 'large' ? 'text-[17.5px]' : 'text-[19px]';

  // Top progress hairline calculation
  const progressPercent =
    viewMode === 'matn'
      ? Math.round((matnPage / 71) * 100)
      : viewMode === 'presentation'
      ? Math.round((slidePage / ALL_VERBATIM_SLIDES.length) * 100)
      : viewMode === 'chapter'
      ? Math.round(((activeUnitIndex + 1) / ALL_UNITS.length) * 100)
      : viewMode === 'motion' || viewMode === 'mindmaps'
      ? 100
      : Math.round((Object.keys(quizScores).length / ALL_UNITS.length) * 100);

  const showSidebar = viewMode === 'overview' || viewMode === 'matn' || viewMode === 'chapter';

  return (
    <div className="min-h-screen bg-[#F3F7F9] dark:bg-[#0B161B] text-[#24323D] dark:text-[#EDF4F6] transition-colors duration-300 flex flex-col">
      {/* Unified Single-Row Top Bar (Original PDF Cyan/Olive/Slate Identity) */}
      <header className="sticky top-0 z-40 h-16 bg-white/95 dark:bg-[#112028]/95 backdrop-blur-md border-b border-[#8CD8E3]/65 dark:border-[#38C6D6]/20">
        <div className="h-full max-w-[1600px] mx-auto px-3 sm:px-5 flex items-center justify-between gap-2">
          {/* Right Zone: Mobile Menu + Wordmark */}
          <div className="flex items-center gap-2 min-w-0 shrink-0">
            {showSidebar && (
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="فتح قائمة التنقل"
                className="lg:hidden p-2 rounded-xl bg-[#E5F6F8] dark:bg-[#152D37] text-[#1497A6] dark:text-[#4AD7E8] border border-[#8CD8E3]/60 dark:border-[#38C6D6]/25 cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setViewMode('overview');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2.5 text-right min-w-0 cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-[#1497A6] dark:bg-[#38C6D6] text-white dark:text-[#0B161B] flex items-center justify-center shrink-0 shadow-xs">
                <BookOpenCheck className="w-5 h-5" />
              </div>
              <div className="min-w-0 hidden xl:block">
                <p className="font-tajawal text-sm font-extrabold text-[#4E5D6C] dark:text-[#EDF4F6] truncate leading-tight">
                  الإيضاح والتسهيل شرح منار السبيل
                </p>
                <p className="text-[11px] font-semibold text-[#1497A6] dark:text-[#4AD7E8] truncate">
                  كتابا الصيام والاعتكاف
                </p>
              </div>
            </button>
          </div>

          {/* Center Zone: 5 Core Modes Single-Line Switcher */}
          <nav
            role="tablist"
            aria-label="أوضاع العرض"
            className="flex items-center p-1 rounded-xl bg-[#F3F7F9] dark:bg-[#0D1A21] border border-[#DCE7EC] dark:border-[#1E3540] overflow-x-auto max-w-full"
          >
            {[
              { id: 'overview', label: 'الغلاف', icon: Home },
              { id: 'matn', label: 'المتن ٧١ص', icon: BookText },
              { id: 'presentation', label: 'الشرائح ٢١٨', icon: Presentation },
              { id: 'mindmaps', label: 'الخرائط ١٠', icon: Network },
              { id: 'motion', label: 'الموشن ١٣', icon: Sparkles },
              { id: 'chapter', label: 'المراجعة', icon: GraduationCap },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = viewMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setViewMode(tab.id as ViewMode);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? tab.id === 'motion'
                        ? 'bg-[#8F9919] text-white shadow-xs'
                        : tab.id === 'mindmaps'
                        ? 'bg-[#5C6985] text-white shadow-xs'
                        : 'bg-[#1497A6] text-white shadow-xs'
                      : 'text-[#4E5D6C] hover:text-[#1497A6] dark:text-[#9CB4BE] dark:hover:text-[#EDF4F6]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span className="sm:hidden">{tab.label.split(' ')[0]}</span>
                </button>
              );
            })}
          </nav>

          {/* Left Zone: Search, Bookmarks, Font Scale (Review), Theme Toggle */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="البحث الفوري"
              title="البحث الشامل (/)"
              className="p-2 rounded-xl bg-[#F3F7F9] dark:bg-[#182C36] text-[#3B4A59] dark:text-[#EDF4F6] border border-[#DCE7EC] dark:border-[#243E4A] hover:border-[#1497A6] cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setBookmarksOpen(true)}
              aria-label="المفضلة"
              title="المفضلة والمحفوظات"
              className="relative p-2 rounded-xl bg-[#F3F7F9] dark:bg-[#182C36] text-[#3B4A59] dark:text-[#EDF4F6] border border-[#DCE7EC] dark:border-[#243E4A] hover:border-[#1497A6] cursor-pointer"
            >
              <Bookmark className="w-4 h-4" />
              {bookmarks.length > 0 && (
                <span className="absolute -top-1 -left-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#8F9919] text-white text-[10px] font-bold flex items-center justify-center">
                  {bookmarks.length}
                </span>
              )}
            </button>

            {viewMode === 'chapter' && (
              <button
                type="button"
                onClick={() =>
                  setFontScale((prev) =>
                    prev === 'normal' ? 'large' : prev === 'large' ? 'xlarge' : 'normal'
                  )
                }
                aria-label="تغيير حجم الخط"
                title="تكبير / تصغير الخط"
                className="hidden sm:inline-flex items-center p-2 rounded-xl bg-[#F3F7F9] dark:bg-[#182C36] text-[#3B4A59] dark:text-[#EDF4F6] border border-[#DCE7EC] dark:border-[#243E4A] hover:border-[#1497A6] cursor-pointer"
              >
                <Type className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-label={darkMode ? 'العودة للهوية الفاتحة للأصل' : 'تفعيل الوضع الليلي'}
              title={darkMode ? 'الوضع الفاتح (هوية الأصل)' : 'الوضع الليلي'}
              className="p-2 rounded-xl bg-[#E5F6F8] dark:bg-[#15313C] text-[#1497A6] dark:text-[#4AD7E8] border border-[#8CD8E3]/70 dark:border-[#38C6D6]/30 hover:border-[#1497A6] cursor-pointer"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Hairline Cyan Progress Bar */}
        <div className="h-[2.5px] w-full bg-[#E5F6F8] dark:bg-[#142832] overflow-hidden">
          <div
            className="h-full bg-gradient-to-l from-[#1497A6] to-[#9BA825] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      {/* Main Content Shell */}
      {viewMode === 'presentation' ? (
        <main className="flex-1 max-w-[1480px] w-full mx-auto p-3 sm:p-5 pdf-chevron-bg">
          <PresentationDeck
            currentPage={slidePage}
            onChangePage={setSlidePage}
            bookmarkedIds={bookmarkedIds}
            onToggleBookmark={handleToggleBookmark}
            onJumpToMatnPage={handleOpenMatnPage}
            onOpenMindMap={(mapId) => handleOpenMindMaps(mapId)}
          />
        </main>
      ) : viewMode === 'mindmaps' ? (
        <main className="flex-1 max-w-[1560px] w-full mx-auto p-3 sm:p-5 pdf-chevron-bg">
          <MindMapStudioView
            activeMapId={activeMindMapId}
            onChangeMapId={setActiveMindMapId}
            onJumpToMatnPage={handleOpenMatnPage}
            onJumpToSlidePage={handleOpenSlidePage}
            onOpenMotionWidget={handleOpenMotionWidget}
          />
        </main>
      ) : viewMode === 'motion' ? (
        <main className="flex-1 max-w-[1440px] w-full mx-auto p-4 sm:p-6 pdf-chevron-bg">
          <MotionStudioView
            initialWidget={activeMotionWidget}
            onJumpToMatnPage={handleOpenMatnPage}
            onJumpToSlidePage={handleOpenSlidePage}
          />
        </main>
      ) : (
        <div className="flex-1 max-w-[1600px] w-full mx-auto flex">
          <SidebarNav
            units={ALL_UNITS}
            activeUnitId={activeUnitId}
            activeViewMode={viewMode}
            currentMatnPage={matnPage}
            quizScores={quizScores}
            mobileOpen={mobileMenuOpen}
            onCloseMobile={() => setMobileMenuOpen(false)}
            onGoOverview={() => {
              setViewMode('overview');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenMatnPage={handleOpenMatnPage}
            onOpenSlidePage={handleOpenSlidePage}
            onOpenMindMaps={handleOpenMindMaps}
            onOpenMotionStudio={() => {
              setViewMode('motion');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectUnit={(id) => handleSelectUnit(id)}
          />

          <main className="flex-1 min-w-0 pdf-chevron-bg">
            <div
              className={`${
                viewMode === 'matn' ? 'max-w-[1280px]' : 'max-w-5xl'
              } mx-auto px-3 sm:px-6 lg:px-8 pt-5 sm:pt-7`}
            >
              {viewMode === 'overview' ? (
                <OverviewLanding
                  units={ALL_UNITS}
                  quizScores={quizScores}
                  onOpenMatnPage={handleOpenMatnPage}
                  onOpenSlidePage={handleOpenSlidePage}
                  onOpenMindMaps={handleOpenMindMaps}
                  onOpenMotionStudio={() => {
                    setViewMode('motion');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onSelectUnit={(id) => handleSelectUnit(id)}
                />
              ) : viewMode === 'matn' ? (
                <MatnReaderView
                  currentPage={matnPage}
                  onChangePage={setMatnPage}
                  bookmarkedIds={bookmarkedIds}
                  onToggleBookmark={handleToggleBookmark}
                  onJumpToSlide={handleOpenSlidePage}
                  onOpenMindMap={(mapId) => handleOpenMindMaps(mapId)}
                />
              ) : (
                <ChapterView
                  unit={activeUnit}
                  unitIndex={activeUnitIndex}
                  totalUnits={ALL_UNITS.length}
                  fontSizeClass={fontSizeClass}
                  bookmarkedIds={bookmarkedIds}
                  onToggleBookmark={handleToggleBookmark}
                  onPrevUnit={() => {
                    if (activeUnitIndex > 0) handleSelectUnit(ALL_UNITS[activeUnitIndex - 1].id);
                  }}
                  onNextUnit={() => {
                    if (activeUnitIndex < ALL_UNITS.length - 1) handleSelectUnit(ALL_UNITS[activeUnitIndex + 1].id);
                  }}
                  onOpenPresentationAtUnit={(unitId) => handleOpenSlideAtUnit(unitId)}
                  quizScore={quizScores[activeUnit.id]?.score}
                  onCompleteQuiz={handleCompleteQuiz}
                />
              )}

              <footer className="py-7 mt-6 border-t border-[#8CD8E3]/50 dark:border-[#38C6D6]/20 text-center space-y-1 text-xs text-[#5E6B76] dark:text-[#9CB4BE]">
                <p className="font-tajawal text-sm font-extrabold text-[#1497A6] dark:text-[#4AD7E8]">
                  {BOOK_METADATA.closingNote}
                </p>
                <p>
                  {BOOK_METADATA.author} · تقديم أ.د. تركي آل مهران المري · {BOOK_METADATA.publisher}
                </p>
              </footer>
            </div>
          </main>
        </div>
      )}

      {/* Instant Comprehensive Search Modal */}
      <SearchModal
        open={searchOpen}
        units={ALL_UNITS}
        onClose={() => setSearchOpen(false)}
        onSelectUnit={(unitId, issueId) => handleSelectUnit(unitId, issueId)}
        onSelectMatnPage={handleOpenMatnPage}
        onSelectSlidePage={handleOpenSlidePage}
        onSelectMindMap={(mapId) => handleOpenMindMaps(mapId)}
      />

      {/* Saved Bookmarks Drawer */}
      <BookmarksDrawer
        open={bookmarksOpen}
        bookmarks={bookmarks}
        onClose={() => setBookmarksOpen(false)}
        onJump={handleBookmarkJump}
        onRemove={(id) => setBookmarks((prev) => prev.filter((b) => b.id !== id))}
      />
    </div>
  );
}
