import {
  BookText,
  Presentation,
  Sparkles,
  Focus,
  PlusCircle,
  BookOpen,
  ArrowLeft,
  Layers,
  X,
} from 'lucide-react';
import { InteractiveWidgetType } from '../../types/content';
import { MindMapNode, MindMapSpec } from '../../types/mindmap';
import { RichArabicText, toArabicDigits } from '../../utils/arabicText';
import { getMindMapById } from '../../data/mindMaps';

interface MindMapDetailPanelProps {
  activeMap: MindMapSpec;
  selectedNode: MindMapNode | null;
  focusedBranchId: string | null;
  selectedRootBranchId: string | null;
  onToggleFocusBranch: (branchId: string) => void;
  onDrillDown: (mapId: string) => void;
  onJumpToMatnPage: (page: number) => void;
  onJumpToSlidePage: (page: number) => void;
  onOpenMotionWidget: (widget: InteractiveWidgetType) => void;
  onClearSelection?: () => void;
}

const TONE_ACCENT = {
  slate: {
    bar: 'bg-[#5C6985] dark:bg-[#7A8EAE]',
    soft: 'bg-[#ECEFF4] dark:bg-[#1E2B3A] text-[#455168] dark:text-[#C4D2E5]',
  },
  olive: {
    bar: 'bg-[#8F9919] dark:bg-[#B8C632]',
    soft: 'bg-[#F2F6E4] dark:bg-[#1F2C18] text-[#6B7411] dark:text-[#D1DF54]',
  },
  cyan: {
    bar: 'bg-[#1497A6] dark:bg-[#38C6D6]',
    soft: 'bg-[#E5F6F8] dark:bg-[#122D36] text-[#0E7986] dark:text-[#5CD8E6]',
  },
  gray: {
    bar: 'bg-[#7D8894] dark:bg-[#8C9AA8]',
    soft: 'bg-[#F1F3F5] dark:bg-[#1C2831] text-[#4E5D6C] dark:text-[#B9C6D1]',
  },
} as const;

export function MindMapDetailPanel({
  activeMap,
  selectedNode,
  focusedBranchId,
  selectedRootBranchId,
  onToggleFocusBranch,
  onDrillDown,
  onJumpToMatnPage,
  onJumpToSlidePage,
  onOpenMotionWidget,
  onClearSelection,
}: MindMapDetailPanelProps) {
  if (!selectedNode) {
    return (
      <aside className="rounded-2xl bg-white dark:bg-[#112028] border border-[#8CD8E3]/60 dark:border-[#38C6D6]/25 p-5 flex flex-col justify-between gap-5 shadow-xs h-full">
        <div className="space-y-4">
          <div className="space-y-1.5">
            <p className="text-xs font-bold text-[#8F9919] dark:text-[#C5D142]">
              {activeMap.book === 'both'
                ? 'كتابا الصيام والاعتكاف'
                : activeMap.book === 'siyam'
                ? 'كتاب الصيام'
                : 'كتاب الاعتكاف'}{' '}
              · {activeMap.matnRange} · {activeMap.slideRange}
            </p>
            <h2 className="font-tajawal text-lg font-extrabold text-[#24323D] dark:text-[#EDF4F6]">
              {activeMap.title}
            </h2>
            <p className="font-matn text-[16.5px] leading-relaxed text-[#4E5D6C] dark:text-[#B5C6CE]">
              {activeMap.subtitle}
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F3F7F9] dark:bg-[#0D1A21] border border-[#DCE7EC] dark:border-[#1E3540] space-y-2 text-xs text-[#4E5D6C] dark:text-[#A8BDC7]">
            <p className="font-bold text-[#1497A6] dark:text-[#4AD7E8] flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              <span>دليل التفاعل السريع مع الخريطة</span>
            </p>
            <ul className="space-y-1.5 pr-4 list-disc">
              <li>انقر على أي عقدة لعرض خلاصتها الفقهية والدليل وروابط المتن.</li>
              <li>انقر على شارة (+) للغوص مباشرة في الخريطة التفصيلية للباب.</li>
              <li>اسحب اللوحة للتحريك أو استخدم أزرار التكبير والتركيز والاستذكار.</li>
            </ul>
          </div>
        </div>

        {/* Direct Links for the active map */}
        <div className="space-y-2 pt-3 border-t border-[#DCE7EC] dark:border-[#1E3540]">
          <p className="text-[11px] font-bold text-[#5E6B76] dark:text-[#9CB4BE]">
            الانتقال المباشر لموضع هذه الخريطة:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-2">
            <button
              type="button"
              onClick={() => onJumpToMatnPage(activeMap.defaultMatnPage)}
              className="w-full inline-flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#1497A6] hover:bg-[#0F7E8B] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <BookText className="w-4 h-4" />
                <span>افتح المتن الأصلي (ص {toArabicDigits(activeMap.defaultMatnPage)})</span>
              </span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => onJumpToSlidePage(activeMap.defaultSlidePage)}
              className="w-full inline-flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#E5F6F8] dark:bg-[#142F3A] hover:bg-[#D4EEF2] text-[#0E7986] dark:text-[#4AD7E8] border border-[#8CD8E3]/70 dark:border-[#38C6D6]/30 text-xs font-bold transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <Presentation className="w-4 h-4" />
                <span>الشريحة الأصلية ({toArabicDigits(activeMap.defaultSlidePage)})</span>
              </span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>

            {activeMap.defaultMotionGraphic && (
              <button
                type="button"
                onClick={() => onOpenMotionWidget(activeMap.defaultMotionGraphic!)}
                className="w-full inline-flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#F2F5E1] dark:bg-[#1B2B1C] hover:bg-[#E7EECE] text-[#747D12] dark:text-[#C5D142] border border-[#D4E49C] dark:border-[#8F9919]/40 text-xs font-bold transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span>تشغيل الموشن جرافيك المرتبط</span>
                </span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </aside>
    );
  }

  const tone = TONE_ACCENT[selectedNode.tone];
  const matnTarget = selectedNode.matnPage ?? activeMap.defaultMatnPage;
  const slideTarget = selectedNode.slidePage ?? activeMap.defaultSlidePage;
  const motionTarget = selectedNode.motionGraphic ?? activeMap.defaultMotionGraphic;
  const isFocused = Boolean(
    selectedRootBranchId && focusedBranchId === selectedRootBranchId
  );
  const drillTargetMap = selectedNode.drillDownMapId
    ? getMindMapById(selectedNode.drillDownMapId)
    : null;

  return (
    <aside className="rounded-2xl bg-white dark:bg-[#112028] border border-[#8CD8E3]/70 dark:border-[#38C6D6]/30 overflow-hidden shadow-xs flex flex-col justify-between h-full">
      <div>
        {/* Tone Top Strip */}
        <div className={`h-1.5 w-full ${tone.bar}`} />

        <div className="p-5 space-y-4">
          {/* Header & Close */}
          <div className="flex items-start justify-between gap-2">
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold text-[#5E6B76] dark:text-[#9CB4BE]">
                {selectedNode.issueRef && (
                  <span className="text-[#8F9919] dark:text-[#C5D142]">
                    {selectedNode.issueRef}
                  </span>
                )}
                {selectedNode.issueRef && selectedNode.rulingTag && (
                  <span aria-hidden="true">·</span>
                )}
                {selectedNode.rulingTag && (
                  <span className="text-[#1497A6] dark:text-[#4AD7E8]">
                    {selectedNode.rulingTag}
                  </span>
                )}
              </div>
              <h2 className="font-tajawal text-lg font-extrabold text-[#24323D] dark:text-[#EDF4F6] leading-snug">
                {selectedNode.label}
              </h2>
            </div>

            {onClearSelection && (
              <button
                type="button"
                onClick={onClearSelection}
                aria-label="إغلاق بطاقة العقدة"
                className="p-1.5 rounded-lg hover:bg-[#F3F7F9] dark:hover:bg-[#182C36] text-[#5E6B76] dark:text-[#9CB4BE] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Ruling Summary / Explanation */}
          {selectedNode.detail ? (
            <div className="font-matn text-[18px] leading-[1.85] text-[#24323D] dark:text-[#E5F0F3]">
              <RichArabicText text={selectedNode.detail} />
            </div>
          ) : (
            <p className="font-matn text-[17px] leading-[1.8] text-[#4E5D6C] dark:text-[#B5C6CE]">
              عنصر تفصيلي ضمن «{activeMap.title}» في كتاب الإيضاح والتسهيل؛ يمكنك فتح موضعه المباشر في المتن أو الشرائح لقراءة نص المؤلفة كاملاً.
            </p>
          )}

          {/* Evidence Block (Quran in HAFS / Hadith in Majalla) */}
          {selectedNode.evidence && (
            <div className={`p-3.5 rounded-xl ${tone.soft} space-y-1.5`}>
              <p className="text-[11px] font-extrabold flex items-center gap-1.5 opacity-90">
                <BookOpen className="w-3.5 h-3.5" />
                <span>الدليل الشرعي</span>
              </p>
              <div className="font-matn text-[17.5px] leading-[1.9] text-[#24323D] dark:text-[#EDF4F6]">
                <RichArabicText text={selectedNode.evidence} />
              </div>
              {selectedNode.evidenceSource && (
                <p className="text-[11px] font-bold opacity-80">
                  — {selectedNode.evidenceSource}
                </p>
              )}
            </div>
          )}

          {/* Sub-branches list preview if this node has children */}
          {selectedNode.children && selectedNode.children.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-[11px] font-extrabold text-[#5E6B76] dark:text-[#9CB4BE]">
                الفروع المندرجة تحته ({toArabicDigits(selectedNode.children.length)}):
              </p>
              <ul className="space-y-1 pr-4 list-disc text-xs font-semibold text-[#3B4A59] dark:text-[#CFE0E6]">
                {selectedNode.children.map((ch) => (
                  <li key={ch.id}>{ch.label}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Action Footer */}
      <div className="p-4 bg-[#F8FBFC] dark:bg-[#0D1A21] border-t border-[#DCE7EC] dark:border-[#1E3540] space-y-2">
        {/* Drill-Down Sub-Map CTA if available */}
        {drillTargetMap && (
          <button
            type="button"
            onClick={() => onDrillDown(drillTargetMap.id)}
            className="w-full inline-flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#5C6985] hover:bg-[#49556E] text-white text-xs font-bold transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-2 truncate">
              <PlusCircle className="w-4 h-4 shrink-0" />
              <span className="truncate">الغوص للخريطة التفصيلية: {drillTargetMap.title}</span>
            </span>
            <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
          </button>
        )}

        {/* Focus Branch Spotlight */}
        {selectedRootBranchId && (
          <button
            type="button"
            onClick={() => onToggleFocusBranch(selectedRootBranchId)}
            className={`w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
              isFocused
                ? 'bg-[#8F9919] text-white border-[#8F9919]'
                : 'bg-white dark:bg-[#112028] text-[#4E5D6C] dark:text-[#C5D4DC] border-[#DCE7EC] dark:border-[#243E4A] hover:border-[#8F9919]'
            }`}
          >
            <Focus className="w-3.5 h-3.5" />
            <span>{isFocused ? 'إلغاء التركيز وإظهار كل الفروع' : 'تركيز العرض على هذا الفرع فقط'}</span>
          </button>
        )}

        {/* Cross-App Direct Jump Buttons */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onJumpToMatnPage(matnTarget)}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#1497A6] hover:bg-[#0F7E8B] text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
          >
            <BookText className="w-3.5 h-3.5 shrink-0" />
            <span>المتن ص {toArabicDigits(matnTarget)}</span>
          </button>

          <button
            type="button"
            onClick={() => onJumpToSlidePage(slideTarget)}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#E5F6F8] dark:bg-[#142F3A] hover:bg-[#D4EEF2] text-[#0E7986] dark:text-[#4AD7E8] border border-[#8CD8E3]/70 dark:border-[#38C6D6]/30 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
          >
            <Presentation className="w-3.5 h-3.5 shrink-0" />
            <span>الشريحة {toArabicDigits(slideTarget)}</span>
          </button>
        </div>

        {motionTarget && (
          <button
            type="button"
            onClick={() => onOpenMotionWidget(motionTarget)}
            className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-[#F2F5E1] dark:bg-[#1B2B1C] hover:bg-[#E7EECE] text-[#747D12] dark:text-[#C5D142] border border-[#D4E49C] dark:border-[#8F9919]/40 text-xs font-bold transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>فتح مشهد الموشن جرافيك المرتبط</span>
          </button>
        )}
      </div>
    </aside>
  );
}
