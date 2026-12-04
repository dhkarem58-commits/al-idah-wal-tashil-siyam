import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Network,
  ChevronLeft,
  Eye,
  EyeOff,
  Focus,
  Maximize2,
  Minimize2,
  ChevronsDownUp,
  ChevronsUpDown,
  RotateCcw,
} from 'lucide-react';
import { InteractiveWidgetType } from '../../types/content';
import { MindMapNode, MindMapSpec } from '../../types/mindmap';
import { ALL_MIND_MAPS, getMindMapById } from '../../data/mindMaps';
import { MindMapCanvas } from './MindMapCanvas';
import { MindMapDetailPanel } from './MindMapDetailPanel';
import { toArabicDigits } from '../../utils/arabicText';

interface MindMapStudioViewProps {
  activeMapId: string;
  onChangeMapId: (mapId: string) => void;
  onJumpToMatnPage: (page: number) => void;
  onJumpToSlidePage: (page: number) => void;
  onOpenMotionWidget: (widget: InteractiveWidgetType) => void;
}

function collectAllMaskableIds(map: MindMapSpec): string[] {
  const ids: string[] = [];
  const walk = (nodes: MindMapNode[], depth: number) => {
    for (const n of nodes) {
      if (depth >= 2) ids.push(n.id);
      if (n.brace?.subItems) {
        n.brace.subItems.forEach((_, idx) => ids.push(`brace-sub-${n.id}-${idx}`));
      }
      if (n.children) walk(n.children, depth + 1);
    }
  };
  walk(map.rightBranches, 1);
  walk(map.leftBranches, 1);
  return ids;
}

function collectAllCollapsibleIds(map: MindMapSpec): string[] {
  const ids: string[] = [];
  const walk = (nodes: MindMapNode[]) => {
    for (const n of nodes) {
      if (n.children && n.children.length > 0) {
        ids.push(n.id);
        walk(n.children);
      }
    }
  };
  walk(map.rightBranches);
  walk(map.leftBranches);
  return ids;
}

export function MindMapStudioView({
  activeMapId,
  onChangeMapId,
  onJumpToMatnPage,
  onJumpToSlidePage,
  onOpenMotionWidget,
}: MindMapStudioViewProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [historyStack, setHistoryStack] = useState<string[]>([]);
  const [selectedNode, setSelectedNode] = useState<MindMapNode | null>(null);
  const [selectedRootBranchId, setSelectedRootBranchId] = useState<string | null>(null);
  const [focusedBranchId, setFocusedBranchId] = useState<string | null>(null);
  const [collapsedIds, setCollapsedIds] = useState<Set<string>>(new Set());
  const [recallMode, setRecallMode] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Set<string>>(new Set());
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [bookFilter, setBookFilter] = useState<'all' | 'siyam' | 'itikaf'>('all');

  const activeMap = useMemo(() => getMindMapById(activeMapId), [activeMapId]);

  const maskableIds = useMemo(() => collectAllMaskableIds(activeMap), [activeMap]);
  const collapsibleIds = useMemo(() => collectAllCollapsibleIds(activeMap), [activeMap]);

  // Reset per-map transient state when map switches
  useEffect(() => {
    setSelectedNode(null);
    setSelectedRootBranchId(null);
    setFocusedBranchId(null);
    setCollapsedIds(new Set());
    setRevealedIds(new Set());
  }, [activeMap.id]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const handleDrillDown = (targetMapId: string) => {
    if (targetMapId === activeMap.id) return;
    setHistoryStack((prev) => [...prev, activeMap.id]);
    onChangeMapId(targetMapId);
  };

  const handleGoBack = () => {
    if (historyStack.length > 0) {
      const prevId = historyStack[historyStack.length - 1];
      setHistoryStack((prev) => prev.slice(0, -1));
      onChangeMapId(prevId);
    } else if (activeMap.parentMapId) {
      onChangeMapId(activeMap.parentMapId);
    }
  };

  const handleDirectSelectMap = (mapId: string) => {
    setHistoryStack([]);
    onChangeMapId(mapId);
  };

  const handleToggleCollapse = (nodeId: string) => {
    setCollapsedIds((prev) => {
      const next = new Set(prev);
      if (next.has(nodeId)) next.delete(nodeId);
      else next.add(nodeId);
      return next;
    });
  };

  const handleToggleAllBranches = () => {
    if (collapsedIds.size > 0) {
      setCollapsedIds(new Set());
    } else {
      // Collapse Level-1 branches cleanly so teacher can reveal one by one
      const level1Ids = [
        ...activeMap.rightBranches,
        ...activeMap.leftBranches,
      ]
        .filter((n) => n.children && n.children.length > 0)
        .map((n) => n.id);
      setCollapsedIds(new Set(level1Ids));
    }
  };

  const handleRevealNode = (nodeId: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      next.add(nodeId);
      return next;
    });
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && containerRef.current) {
        await containerRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // ignore if blocked by iframe policy
    }
  };

  const revealedCount = maskableIds.filter((id) => revealedIds.has(id)).length;
  const canGoBack = historyStack.length > 0 || Boolean(activeMap.parentMapId);

  const filteredMaps = ALL_MIND_MAPS.filter((m) => {
    if (bookFilter === 'all') return true;
    return m.book === bookFilter || m.book === 'both';
  });

  return (
    <div
      ref={containerRef}
      className={`space-y-5 ${
        isFullscreen
          ? 'bg-[#F3F7F9] dark:bg-[#0B161B] p-4 sm:p-6 overflow-y-auto'
          : 'pb-12'
      }`}
    >
      {/* Top Studio Header & Interactive Controls Bar */}
      <section className="rounded-2xl bg-white dark:bg-[#112028] border border-[#8CD8E3]/70 dark:border-[#38C6D6]/25 overflow-hidden shadow-xs">
        {/* Title & Breadcrumb Row */}
        <div className="px-4 sm:px-5 py-3.5 bg-[#E5F6F8]/80 dark:bg-[#152B34] border-b border-[#8CD8E3]/50 dark:border-[#38C6D6]/20 flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1 min-w-0">
            {/* Breadcrumb Trail */}
            <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
              <button
                type="button"
                onClick={() => handleDirectSelectMap('map-master')}
                className={`inline-flex items-center gap-1 cursor-pointer hover:underline ${
                  activeMap.id === 'map-master'
                    ? 'text-[#1497A6] dark:text-[#4AD7E8]'
                    : 'text-[#5C6985] dark:text-[#9CB4BE]'
                }`}
              >
                <Network className="w-3.5 h-3.5" />
                <span>الخريطة الجامعة للكتابين</span>
              </button>
              {activeMap.id !== 'map-master' && (
                <>
                  <ChevronLeft className="w-3.5 h-3.5 text-[#8A949E]" />
                  <span className="text-[#1497A6] dark:text-[#4AD7E8]">
                    {activeMap.title}
                  </span>
                </>
              )}
              <span aria-hidden="true" className="text-[#8CD8E3] mx-1">·</span>
              <span className="text-[#8F9919] dark:text-[#C5D142]">
                {activeMap.matnRange}
              </span>
            </div>

            <h1 className="font-tajawal text-lg sm:text-xl font-extrabold text-[#24323D] dark:text-[#EDF4F6]">
              {activeMap.title}
            </h1>
          </div>

          {/* Map Switcher Dropdown + Fullscreen */}
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={activeMap.id}
              onChange={(e) => handleDirectSelectMap(e.target.value)}
              aria-label="اختيار الخريطة الذهنية"
              className="max-w-[260px] sm:max-w-[320px] px-3 py-2 rounded-xl bg-white dark:bg-[#0D1A21] border border-[#8CD8E3]/80 dark:border-[#38C6D6]/35 text-xs font-bold text-[#24323D] dark:text-[#EDF4F6] focus:outline-none cursor-pointer"
            >
              {ALL_MIND_MAPS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.order === 0 ? '★ ' : `${toArabicDigits(m.order)}. `}
                  {m.title} ({m.matnRange})
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'إنهاء ملء الشاشة' : 'عرض ملء الشاشة للطلبة'}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-[#0D1A21] hover:bg-[#F3F7F9] dark:hover:bg-[#182C36] text-[#3B4A59] dark:text-[#EDF4F6] border border-[#8CD8E3]/70 dark:border-[#38C6D6]/30 text-xs font-bold cursor-pointer whitespace-nowrap shrink-0"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" />
                  <span>تصغير</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">ملء الشاشة</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Interactive Classroom & Study Controls Strip */}
        <div className="px-4 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2.5 bg-[#F8FBFC] dark:bg-[#0E1C24]">
          <div className="flex flex-wrap items-center gap-2">
            {/* Active Recall Study Mode Toggle */}
            <button
              type="button"
              onClick={() => {
                setRecallMode((prev) => !prev);
                setRevealedIds(new Set());
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                recallMode
                  ? 'bg-[#8F9919] text-white border-[#8F9919] shadow-xs'
                  : 'bg-white dark:bg-[#112028] text-[#4E5D6C] dark:text-[#CFE0E6] border-[#DCE7EC] dark:border-[#243E4A] hover:border-[#8F9919]'
              }`}
            >
              {recallMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{recallMode ? 'إيقاف وضع الاستذكار' : 'وضع الاستذكار والمراجعة'}</span>
            </button>

            {/* Recall Live Progress & Reveal All / Hide All */}
            {recallMode && maskableIds.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="font-bold text-[#747D12] dark:text-[#C5D142] tabular-nums px-1">
                  كُشف {toArabicDigits(revealedCount)} من {toArabicDigits(maskableIds.length)}
                </span>
                <button
                  type="button"
                  onClick={() => setRevealedIds(new Set(maskableIds))}
                  className="px-2.5 py-1 rounded-lg bg-[#F2F5E1] dark:bg-[#1B2B1C] text-[#747D12] dark:text-[#C5D142] font-bold hover:bg-[#E7EECE] cursor-pointer whitespace-nowrap"
                >
                  كشف الكل
                </button>
                <button
                  type="button"
                  onClick={() => setRevealedIds(new Set())}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-[#112028] border border-[#DCE7EC] dark:border-[#243E4A] text-[#4E5D6C] dark:text-[#B5C6CE] font-bold cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>إخفاء الكل</span>
                </button>
              </div>
            )}

            {/* Collapse / Expand All Branches (Step-by-step classroom teaching) */}
            {collapsibleIds.length > 0 && (
              <button
                type="button"
                onClick={handleToggleAllBranches}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#112028] border border-[#DCE7EC] dark:border-[#243E4A] hover:border-[#1497A6] text-xs font-bold text-[#4E5D6C] dark:text-[#CFE0E6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {collapsedIds.size > 0 ? (
                  <>
                    <ChevronsUpDown className="w-3.5 h-3.5 text-[#1497A6]" />
                    <span>فتح جميع الفروع</span>
                  </>
                ) : (
                  <>
                    <ChevronsDownUp className="w-3.5 h-3.5 text-[#5C6985]" />
                    <span>طي الفروع للعرض التدريجي</span>
                  </>
                )}
              </button>
            )}

            {/* Active Focus Spotlight Indicator */}
            {focusedBranchId && (
              <button
                type="button"
                onClick={() => setFocusedBranchId(null)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#5C6985] text-white text-xs font-bold cursor-pointer whitespace-nowrap shrink-0"
              >
                <Focus className="w-3.5 h-3.5" />
                <span>إلغاء التركيز على الفرع</span>
              </button>
            )}
          </div>

          {/* 4-Color Key (Clean Unboxed Typographic Legend) */}
          <div className="hidden lg:flex items-center gap-3 text-[11px] font-bold text-[#5E6B76] dark:text-[#9CB4BE]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#5C6985]" />
              الأركان والشروط
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#94AD2E]" />
              السنن والآثار
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#1497A6]" />
              المسائل والتفصيل
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#96A0AA]" />
              المحرمات والمبطلات
            </span>
          </div>
        </div>
      </section>

      {/* Two-Zone Educational Sandbox: Interactive Radial Canvas + Contextual Detail Panel */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        <div className="xl:col-span-8 2xl:col-span-9 min-w-0">
          <MindMapCanvas
            map={activeMap}
            selectedNodeId={selectedNode?.id ?? null}
            focusedBranchId={focusedBranchId}
            collapsedIds={collapsedIds}
            recallMode={recallMode}
            revealedIds={revealedIds}
            canGoBack={canGoBack}
            onSelectNode={(node, rootBranchId) => {
              setSelectedNode(node);
              setSelectedRootBranchId(rootBranchId);
            }}
            onToggleCollapse={handleToggleCollapse}
            onDrillDown={handleDrillDown}
            onRevealNode={handleRevealNode}
            onGoBack={handleGoBack}
          />
        </div>

        <div className="xl:col-span-4 2xl:col-span-3 min-w-0">
          <MindMapDetailPanel
            activeMap={activeMap}
            selectedNode={selectedNode}
            focusedBranchId={focusedBranchId}
            selectedRootBranchId={selectedRootBranchId}
            onToggleFocusBranch={(branchId) =>
              setFocusedBranchId((prev) => (prev === branchId ? null : branchId))
            }
            onDrillDown={handleDrillDown}
            onJumpToMatnPage={onJumpToMatnPage}
            onJumpToSlidePage={onJumpToSlidePage}
            onOpenMotionWidget={onOpenMotionWidget}
            onClearSelection={() => {
              setSelectedNode(null);
              setSelectedRootBranchId(null);
            }}
          />
        </div>
      </section>

      {/* Complete 10-Map Atlas Index Strip (Hidden in Fullscreen) */}
      {!isFullscreen && (
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-tajawal text-base sm:text-lg font-extrabold text-[#24323D] dark:text-[#EDF4F6]">
                فهرس الخرائط الذهنية للكتابين ({toArabicDigits(ALL_MIND_MAPS.length)} خرائط مترابطة)
              </h2>
              <p className="text-xs text-[#5E6B76] dark:text-[#9CB4BE]">
                انتقل مباشرة إلى خريطة أي باب أو انقر على شارة (+) داخل الخريطة الجامعة
              </p>
            </div>

            <div className="flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#112028] border border-[#DCE7EC] dark:border-[#1E3540]">
              {[
                { id: 'all', label: 'الكل (١٠)' },
                { id: 'siyam', label: 'الصيام (٨)' },
                { id: 'itikaf', label: 'الاعتكاف (١)' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setBookFilter(tab.id as typeof bookFilter)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    bookFilter === tab.id
                      ? 'bg-[#1497A6] text-white'
                      : 'text-[#4E5D6C] dark:text-[#9CB4BE] hover:text-[#1497A6]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
            {filteredMaps.map((m) => {
              const isCurrent = m.id === activeMap.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    handleDirectSelectMap(m.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`text-right p-3.5 rounded-xl border transition-all flex flex-col justify-between gap-2 cursor-pointer ${
                    isCurrent
                      ? 'bg-[#E5F6F8] dark:bg-[#15323E] border-[#1497A6] dark:border-[#38C6D6] shadow-xs'
                      : 'bg-white dark:bg-[#112028] border-[#DCE7EC] dark:border-[#1E3540] hover:border-[#1497A6]'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                      <span
                        className={
                          m.book === 'itikaf'
                            ? 'text-[#8F9919] dark:text-[#C5D142]'
                            : m.book === 'both'
                            ? 'text-[#5C6985] dark:text-[#9CB0CE]'
                            : 'text-[#1497A6] dark:text-[#4AD7E8]'
                        }
                      >
                        {m.order === 0
                          ? 'الخريطة الجامعة'
                          : `${toArabicDigits(m.order)}. ${
                              m.book === 'itikaf' ? 'الاعتكاف' : 'الصيام'
                            }`}
                      </span>
                      <span className="text-[#5E6B76] dark:text-[#9CB4BE]">
                        {m.matnRange}
                      </span>
                    </div>
                    <p className="font-tajawal text-sm font-extrabold text-[#24323D] dark:text-[#EDF4F6] leading-snug">
                      {m.title}
                    </p>
                  </div>
                  <p className="text-[11px] text-[#5E6B76] dark:text-[#9CB4BE] line-clamp-2">
                    {m.subtitle}
                  </p>
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
