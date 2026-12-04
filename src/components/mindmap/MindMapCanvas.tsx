import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Plus,
  Minus,
  Maximize,
  RotateCcw,
  Eye,
  CornerUpRight,
  ChevronDown,
} from 'lucide-react';
import { MindMapNode, MindMapSpec, MindMapTone } from '../../types/mindmap';
import { computeMindMapLayout, PositionedNode } from './mindMapLayout';
import { toArabicDigits } from '../../utils/arabicText';

interface MindMapCanvasProps {
  map: MindMapSpec;
  selectedNodeId: string | null;
  focusedBranchId: string | null;
  collapsedIds: Set<string>;
  recallMode: boolean;
  revealedIds: Set<string>;
  canGoBack: boolean;
  onSelectNode: (node: MindMapNode, rootBranchId: string) => void;
  onToggleCollapse: (nodeId: string) => void;
  onDrillDown: (mapId: string) => void;
  onRevealNode: (nodeId: string) => void;
  onGoBack: () => void;
}

const STROKE_COLORS: Record<MindMapTone, string> = {
  slate: '#5C6985',
  olive: '#94AD2E',
  cyan: '#1497A6',
  gray: '#9CA6B0',
};

const LEVEL1_CLASSES: Record<MindMapTone, string> = {
  slate:
    'bg-[#5C6985] dark:bg-[#4A5978] text-white border-[#4D5973] dark:border-[#7B8EB3] shadow-sm',
  olive:
    'bg-[#94AD2E] dark:bg-[#7E9622] text-white border-[#7F9622] dark:border-[#B6CF46] shadow-sm',
  cyan:
    'bg-[#1497A6] dark:bg-[#118695] text-white border-[#0F7E8B] dark:border-[#4AD7E8] shadow-sm',
  gray:
    'bg-[#96A0AA] dark:bg-[#5E6D7A] text-white border-[#7E8994] dark:border-[#94A5B5] shadow-sm',
};

const CHILD_CLASSES: Record<MindMapTone, string> = {
  slate:
    'bg-[#F1F3F8] dark:bg-[#1A2636] text-[#2B3748] dark:text-[#E2EAF4] border-[#5C6985]/80 dark:border-[#7B8EB3]/75',
  olive:
    'bg-[#F4F8E6] dark:bg-[#1C2A17] text-[#354014] dark:text-[#E3EFA8] border-[#94AD2E]/85 dark:border-[#B6CF46]/75',
  cyan:
    'bg-[#E8F7F9] dark:bg-[#102B34] text-[#124B54] dark:text-[#C7F1F6] border-[#1497A6]/85 dark:border-[#4AD7E8]/75',
  gray:
    'bg-[#F3F5F7] dark:bg-[#19252E] text-[#33414E] dark:text-[#D4DFE7] border-[#96A0AA]/85 dark:border-[#8C9AA8]/75',
};

const MASKED_CLASSES: Record<MindMapTone, string> = {
  slate:
    'bg-[#ECEFF5] dark:bg-[#1E2B3B] text-[#5C6985] dark:text-[#9CB0CE] border-dashed border-[#5C6985]',
  olive:
    'bg-[#F2F6E4] dark:bg-[#1E2C18] text-[#747D12] dark:text-[#C5D142] border-dashed border-[#8F9919]',
  cyan:
    'bg-[#E5F6F8] dark:bg-[#112E37] text-[#1497A6] dark:text-[#4AD7E8] border-dashed border-[#1497A6]',
  gray:
    'bg-[#F0F3F5] dark:bg-[#1C2831] text-[#5E6B76] dark:text-[#A4B3BF] border-dashed border-[#8A949E]',
};

export function MindMapCanvas({
  map,
  selectedNodeId,
  focusedBranchId,
  collapsedIds,
  recallMode,
  revealedIds,
  canGoBack,
  onSelectNode,
  onToggleCollapse,
  onDrillDown,
  onRevealNode,
  onGoBack,
}: MindMapCanvasProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState({ x: 0, y: 0, scale: 0.9 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ px: number; py: number; tx: number; ty: number } | null>(null);
  const [hoveredBranchId, setHoveredBranchId] = useState<string | null>(null);

  const layout = useMemo(
    () => computeMindMapLayout(map, collapsedIds),
    [map, collapsedIds]
  );

  const fitToStage = useCallback(() => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width < 50 || rect.height < 50) return;

    const availW = rect.width - 28;
    const availH = rect.height - 36;
    const scaleX = availW / layout.width;
    const scaleY = availH / layout.height;
    const nextScale = Math.max(0.42, Math.min(1.06, Math.min(scaleX, scaleY)));
    const nextX = (rect.width - layout.width * nextScale) / 2;
    const nextY = (rect.height - layout.height * nextScale) / 2;
    setTransform({ x: nextX, y: nextY, scale: nextScale });
  }, [layout.width, layout.height]);

  // Fit on map switch or stage resize
  useEffect(() => {
    fitToStage();
    const el = stageRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => {
      fitToStage();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [map.id, fitToStage]);

  const zoomBy = (factor: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.width / 2;
    const cy = rect.height / 2;

    setTransform((prev) => {
      const nextScale = Math.max(0.4, Math.min(1.8, prev.scale * factor));
      const ratio = nextScale / prev.scale;
      return {
        scale: nextScale,
        x: cx - (cx - prev.x) * ratio,
        y: cy - (cy - prev.y) * ratio,
      };
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Ignore pointer down on interactive buttons/nodes
    if ((e.target as HTMLElement).closest('button')) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore if capture unavailable
    }
    setIsDragging(true);
    dragStartRef.current = {
      px: e.clientX,
      py: e.clientY,
      tx: transform.x,
      ty: transform.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current;
    if (!isDragging || !start) return;
    const nextX = start.tx + (e.clientX - start.px);
    const nextY = start.ty + (e.clientY - start.py);
    setTransform((prev) => ({
      ...prev,
      x: nextX,
      y: nextY,
    }));
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.12 : 0.9;
    zoomBy(factor);
  };

  const isDimmed = (branchId: string) => {
    if (focusedBranchId) return focusedBranchId !== branchId;
    return false;
  };

  const isHighlighted = (branchId: string) => {
    return focusedBranchId === branchId || hoveredBranchId === branchId;
  };

  const renderNodeCard = (pNode: PositionedNode) => {
    const { node, depth, side, rootBranchId, hasChildren, isCollapsed, descendantCount } = pNode;
    const isSelected = selectedNodeId === node.id;
    const dimmed = isDimmed(rootBranchId);
    const isMasked = recallMode && depth >= 2 && !revealedIds.has(node.id);
    const hasDrill = Boolean(node.drillDownMapId);

    const handleCardClick = () => {
      if (isMasked) {
        onRevealNode(node.id);
        onSelectNode(node, rootBranchId);
        return;
      }
      onSelectNode(node, rootBranchId);
    };

    const styleClass = isMasked
      ? MASKED_CLASSES[node.tone]
      : depth === 1
      ? LEVEL1_CLASSES[node.tone]
      : CHILD_CLASSES[node.tone];

    return (
      <div
        key={node.id}
        style={{
          position: 'absolute',
          left: pNode.x,
          top: pNode.y,
          width: pNode.w,
          height: pNode.h,
          opacity: dimmed ? 0.18 : 1,
          transition: 'opacity 180ms ease, transform 180ms ease',
        }}
        className="group"
        onMouseEnter={() => setHoveredBranchId(rootBranchId)}
        onMouseLeave={() => setHoveredBranchId(null)}
      >
        <button
          type="button"
          onClick={handleCardClick}
          dir="rtl"
          className={`w-full h-full px-3 py-1.5 rounded-xl border-[1.75px] font-tajawal text-center flex items-center justify-center leading-snug transition-all cursor-pointer select-none ${styleClass} ${
            depth === 1 ? 'text-[13.5px] font-extrabold' : 'text-[12.5px] font-bold'
          } ${
            isSelected
              ? 'ring-2 ring-offset-2 ring-[#1497A6] dark:ring-[#4AD7E8] dark:ring-offset-[#0D1A21] scale-[1.03]'
              : 'hover:scale-[1.02]'
          }`}
        >
          {isMasked ? (
            <span className="inline-flex items-center gap-1.5 text-[11.5px] font-extrabold">
              <Eye className="w-3.5 h-3.5 shrink-0" />
              <span>؟ انقر للكشف</span>
            </span>
          ) : (
            <span className="line-clamp-3">{node.label}</span>
          )}
        </button>

        {/* Collapse / Expand micro-pill on outer edge if node has children */}
        {hasChildren && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleCollapse(node.id);
            }}
            title={isCollapsed ? 'إظهار الفروع' : 'طي الفروع'}
            aria-label={isCollapsed ? 'إظهار الفروع' : 'طي الفروع'}
            style={{
              position: 'absolute',
              top: '50%',
              transform: 'translateY(-50%)',
              [side === 'right' ? 'right' : 'left']: -11,
            }}
            className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-extrabold border shadow-xs transition-transform hover:scale-110 cursor-pointer z-20 ${
              isCollapsed
                ? 'bg-[#8F9919] text-white border-white dark:border-[#112028]'
                : 'bg-white dark:bg-[#112028] text-[#5C6985] dark:text-[#B5C6CE] border-[#C7D3DC] dark:border-[#2C4754]'
            }`}
          >
            {isCollapsed ? (
              <span>{toArabicDigits(descendantCount)}</span>
            ) : (
              <ChevronDown className="w-3 h-3" />
            )}
          </button>
        )}

        {/* Iconic Circular (+) Drill-Down Sub-Map Portal (matching Page 4 of reference PDF) */}
        {hasDrill && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDrillDown(node.drillDownMapId!);
            }}
            title="الغوص للخريطة التفصيلية لهذا الباب"
            aria-label={`فتح الخريطة التفصيلية لـ ${node.label}`}
            style={{
              position: 'absolute',
              top: '50%',
              transform: 'translateY(-50%)',
              [side === 'right' ? 'right' : 'left']: hasChildren ? -40 : -34,
            }}
            className="w-7 h-7 rounded-full bg-white dark:bg-[#112028] border-2 border-[#8A949E] hover:border-[#1497A6] text-[#5C6985] hover:text-[#1497A6] dark:text-[#B5C6CE] dark:hover:text-[#4AD7E8] shadow-sm flex items-center justify-center transition-all hover:scale-110 cursor-pointer z-20"
          >
            <Plus className="w-4 h-4 stroke-[2.6]" />
          </button>
        )}
      </div>
    );
  };

  return (
    <div className="relative rounded-2xl bg-white dark:bg-[#112028] border border-[#8CD8E3]/70 dark:border-[#38C6D6]/25 overflow-hidden shadow-sm select-none flex flex-col">
      {/* Authentic Ithraa AlMotoon Top-Right Slanted Cyan & Olive Ribbons */}
      <div className="pointer-events-none absolute top-0 right-5 z-10 flex items-start gap-2 opacity-90">
        <div className="w-6 sm:w-8 h-16 sm:h-20 bg-[#C7ECF2]/80 dark:bg-[#1497A6]/30 [clip-path:polygon(0_0,100%_0,100%_86%,0_100%)]" />
        <div className="w-6 sm:w-8 h-20 sm:h-24 bg-[#DCEAB2]/80 dark:bg-[#8F9919]/30 [clip-path:polygon(0_0,100%_0,100%_88%,0_100%)]" />
      </div>

      {/* Interactive Pan/Zoom Stage (dir="ltr" internally so Cartesian x/y coordinates map 1:1!) */}
      <div
        ref={stageRef}
        dir="ltr"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onWheel={handleWheel}
        className={`relative w-full h-[540px] sm:h-[620px] xl:h-[660px] overflow-hidden pdf-chevron-bg touch-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {/* Transformed World Container */}
        <div
          style={{
            width: layout.width,
            height: layout.height,
            transform: `translate3d(${transform.x}px, ${transform.y}px, 0) scale(${transform.scale})`,
            transformOrigin: '0 0',
            transition: isDragging ? 'none' : 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="relative"
        >
          {/* SVG Connectors & Curly Braces Layer */}
          <svg
            width={layout.width}
            height={layout.height}
            viewBox={`0 0 ${layout.width} ${layout.height}`}
            className="absolute inset-0 pointer-events-none overflow-visible"
          >
            {/* Organic Cubic Bezier Branches */}
            {layout.edges.map((edge) => {
              const dx = (edge.toX - edge.fromX) * 0.54;
              const d = `M ${edge.fromX} ${edge.fromY} C ${edge.fromX + dx} ${edge.fromY}, ${edge.toX - dx} ${edge.toY}, ${edge.toX} ${edge.toY}`;
              const dimmed = isDimmed(edge.rootBranchId);
              const hi = isHighlighted(edge.rootBranchId);
              const baseStroke = edge.depth === 1 ? 3.5 : 2.1;

              return (
                <path
                  key={edge.id}
                  d={d}
                  fill="none"
                  stroke={STROKE_COLORS[edge.tone]}
                  strokeWidth={hi ? baseStroke + 0.9 : baseStroke}
                  strokeLinecap="round"
                  opacity={dimmed ? 0.16 : hi ? 1 : 0.88}
                  style={{ transition: 'opacity 180ms ease, stroke-width 180ms ease' }}
                />
              );
            })}

            {/* Authentic Curly Grouping Braces (matching Pages 7 & 8 of reference PDF) */}
            {layout.braces.map((brace) => {
              const dimmed = isDimmed(brace.rootBranchId);
              const color = STROKE_COLORS[brace.tone];
              return (
                <g
                  key={brace.id}
                  opacity={dimmed ? 0.16 : 0.92}
                  style={{ transition: 'opacity 180ms ease' }}
                >
                  <path
                    d={brace.bracePath}
                    fill="none"
                    stroke={color}
                    strokeWidth={2.2}
                    strokeLinecap="round"
                  />
                  {brace.subItems.map((sub) => {
                    const dx = (sub.edgeToX - sub.edgeFromX) * 0.55;
                    const d = `M ${sub.edgeFromX} ${sub.edgeFromY} C ${sub.edgeFromX + dx} ${sub.edgeFromY}, ${sub.edgeToX - dx} ${sub.edgeToY}, ${sub.edgeToX} ${sub.edgeToY}`;
                    return (
                      <path
                        key={`edge-${sub.id}`}
                        d={d}
                        fill="none"
                        stroke={color}
                        strokeWidth={2}
                        strokeLinecap="round"
                      />
                    );
                  })}
                </g>
              );
            })}
          </svg>

          {/* Iconic Triple-Bordered Central Node (Ithraa AlMotoon Signature) */}
          <div
            style={{
              position: 'absolute',
              left: layout.center.x,
              top: layout.center.y,
              width: layout.center.w,
              height: layout.center.h,
            }}
            dir="rtl"
            className="z-10 flex items-center justify-center"
          >
            <div className="w-full h-full rounded-[20px] p-[3px] border-[2.5px] border-[#5C6985] dark:border-[#7E92B5] bg-white dark:bg-[#112028] shadow-md">
              <div className="w-full h-full rounded-[15px] p-[2.5px] border-[2px] border-[#1497A6] dark:border-[#4AD7E8]">
                <div className="w-full h-full rounded-[11px] border-[2px] border-[#94AD2E] dark:border-[#C5D142] bg-white dark:bg-[#112028] flex items-center justify-center px-3 text-center">
                  <span className="font-tajawal text-[17px] font-extrabold text-[#24323D] dark:text-[#EDF4F6] leading-snug whitespace-pre-line">
                    {map.centerLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* All Branch & Leaf Nodes */}
          {layout.nodes.map(renderNodeCard)}

          {/* Curly Brace Label Capsules & Their Sub-Conditions */}
          {layout.braces.map((brace) => {
            const dimmed = isDimmed(brace.rootBranchId);
            return (
              <div
                key={`brace-ui-${brace.id}`}
                style={{
                  opacity: dimmed ? 0.18 : 1,
                  transition: 'opacity 180ms ease',
                }}
              >
                <div
                  dir="rtl"
                  style={{
                    position: 'absolute',
                    left: brace.capsuleX,
                    top: brace.capsuleY,
                    width: brace.capsuleW,
                    height: brace.capsuleH,
                  }}
                  className={`rounded-xl border-[1.75px] px-2.5 py-1 font-tajawal text-[12px] font-extrabold flex items-center justify-center text-center leading-tight ${CHILD_CLASSES[brace.tone]}`}
                >
                  {brace.label}
                </div>

                {brace.subItems.map((sub) => {
                  const isMasked = recallMode && !revealedIds.has(sub.id);
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      dir="rtl"
                      onClick={() => {
                        if (isMasked) onRevealNode(sub.id);
                      }}
                      style={{
                        position: 'absolute',
                        left: sub.x,
                        top: sub.y,
                        width: sub.w,
                        height: sub.h,
                      }}
                      className={`rounded-xl border-[1.75px] px-2.5 py-1 font-tajawal text-[12px] font-bold flex items-center justify-center text-center leading-tight cursor-pointer transition-all ${
                        isMasked ? MASKED_CLASSES[brace.tone] : CHILD_CLASSES[brace.tone]
                      }`}
                    >
                      {isMasked ? '؟ انقر للكشف' : sub.label}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* Floating Zoom & Fit Controls (Bottom-Right) */}
        <div
          dir="rtl"
          className="absolute bottom-4 right-4 z-20 flex items-center gap-1 p-1 rounded-xl bg-white/95 dark:bg-[#0D1A21]/95 backdrop-blur-sm border border-[#8CD8E3]/70 dark:border-[#38C6D6]/30 shadow-sm"
        >
          <button
            type="button"
            onClick={() => zoomBy(1.16)}
            title="تكبير"
            aria-label="تكبير الخريطة"
            className="p-1.5 rounded-lg hover:bg-[#E5F6F8] dark:hover:bg-[#16313C] text-[#24323D] dark:text-[#EDF4F6] cursor-pointer"
          >
            <Plus className="w-4 h-4" />
          </button>
          <span className="px-1.5 text-[11px] font-extrabold tabular-nums text-[#1497A6] dark:text-[#4AD7E8]">
            {toArabicDigits(Math.round(transform.scale * 100))}٪
          </span>
          <button
            type="button"
            onClick={() => zoomBy(0.86)}
            title="تصغير"
            aria-label="تصغير الخريطة"
            className="p-1.5 rounded-lg hover:bg-[#E5F6F8] dark:hover:bg-[#16313C] text-[#24323D] dark:text-[#EDF4F6] cursor-pointer"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="w-[1px] h-4 bg-[#DCE7EC] dark:bg-[#243E4A] mx-0.5" />
          <button
            type="button"
            onClick={fitToStage}
            title="احتواء الخريطة في الشاشة"
            aria-label="احتواء الخريطة"
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-[#E5F6F8] dark:hover:bg-[#16313C] text-[#4E5D6C] dark:text-[#B5C6CE] text-[11px] font-bold cursor-pointer whitespace-nowrap"
          >
            <Maximize className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">احتواء</span>
          </button>
          <button
            type="button"
            onClick={() => setTransform({ x: 30, y: 20, scale: 1 })}
            title="الحجم الطبيعي ١٠٠٪"
            aria-label="الحجم الطبيعي"
            className="p-1.5 rounded-lg hover:bg-[#E5F6F8] dark:hover:bg-[#16313C] text-[#4E5D6C] dark:text-[#B5C6CE] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Bottom-Left Curved Return Arrow (echoing reference PDF return arrow) */}
        {canGoBack && (
          <button
            type="button"
            dir="rtl"
            onClick={onGoBack}
            className="absolute bottom-4 left-4 z-20 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/95 dark:bg-[#0D1A21]/95 hover:bg-[#E5F6F8] dark:hover:bg-[#15323E] text-[#4E5D6C] dark:text-[#EDF4F6] border border-[#8CD8E3]/70 dark:border-[#38C6D6]/30 shadow-sm text-xs font-bold transition-colors cursor-pointer"
          >
            <CornerUpRight className="w-4 h-4 text-[#1497A6] dark:text-[#4AD7E8]" />
            <span>العودة للخريطة الجامعة</span>
          </button>
        )}

        {/* Quiet Hint Legend (Top-Left) */}
        <div
          dir="rtl"
          className="hidden md:flex absolute top-3 left-3 z-10 items-center gap-2 text-[11px] font-semibold text-[#5E6B76] dark:text-[#9CB4BE] bg-white/85 dark:bg-[#0D1A21]/85 px-2.5 py-1 rounded-lg border border-[#DCE7EC]/80 dark:border-[#1E3540]"
        >
          <span>اسحب للتحريك</span>
          <span aria-hidden="true">·</span>
          <span>انقر على أي عقدة للشرح</span>
          <span aria-hidden="true">·</span>
          <span>شارة (+) تفتح خريطة تفصيلية</span>
        </div>
      </div>

      {/* Authentic Double-Chevron Bottom Wave */}
      <div className="h-7 pdf-bottom-wave shrink-0" />
    </div>
  );
}
