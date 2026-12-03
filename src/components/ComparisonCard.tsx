import { useState } from 'react';
import { Bookmark, Scale, CheckCircle2 } from 'lucide-react';
import { ComparisonCardData } from '../types/content';

interface ComparisonCardProps {
  comparison: ComparisonCardData;
  isBookmarked?: boolean;
  onToggleBookmark?: () => void;
}

const TONE_BADGE = {
  emerald:
    'bg-[#E5F6F8] text-[#1497A6] border-[#1497A6]/20 dark:bg-[#1497A6]/35 dark:text-[#4AD7E8] dark:border-[#00A5B8]/35',
  gold: 'bg-amber-50 text-[#8F6516] border-[#8F9919]/30 dark:bg-[#8F9919]/20 dark:text-[#F0CB73] dark:border-[#38C6D6]/35',
  amber:
    'bg-orange-50 text-orange-900 border-orange-300/60 dark:bg-orange-950/50 dark:text-orange-200 dark:border-orange-700/50',
  crimson:
    'bg-rose-50 text-rose-900 border-rose-300/60 dark:bg-rose-950/55 dark:text-rose-200 dark:border-rose-700/50',
  neutral:
    'bg-stone-100 text-stone-800 border-stone-300/60 dark:bg-stone-800/60 dark:text-stone-200 dark:border-stone-700',
};

export function ComparisonCard({ comparison, isBookmarked, onToggleBookmark }: ComparisonCardProps) {
  const [focusedSide, setFocusedSide] = useState<number | null>(null);

  return (
    <div className="rounded-2xl border border-[#1497A6]/15 dark:border-[#38C6D6]/20 bg-white dark:bg-[#112028] overflow-hidden shadow-sm">
      <div className="px-5 py-4 border-b border-[#1497A6]/10 dark:border-[#38C6D6]/15 flex items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#8F9919] dark:text-[#38C6D6]">
            <Scale className="w-4 h-4 shrink-0" />
            <span>مقارنة فقهية تفاعلية</span>
          </div>
          <h4 className="text-base sm:text-lg font-bold text-[#24323D] dark:text-[#EDF4F6]">{comparison.title}</h4>
          {comparison.subtitle && (
            <p className="text-xs sm:text-sm text-[#5E6B76] dark:text-[#9CB4BE]">{comparison.subtitle}</p>
          )}
        </div>
        {onToggleBookmark && (
          <button
            type="button"
            onClick={onToggleBookmark}
            aria-label={isBookmarked ? 'إزالة من المفضلة' : 'حفظ في المفضلة'}
            className={`p-2 rounded-xl border transition-colors cursor-pointer shrink-0 ${
              isBookmarked
                ? 'bg-[#8F9919]/15 text-[#8F9919] border-[#8F9919]/35 dark:bg-[#38C6D6]/20 dark:text-[#38C6D6]'
                : 'bg-[#F3F7F9] text-[#5E6B76] border-[#1497A6]/12 hover:text-[#1497A6] dark:bg-[#182C36] dark:text-[#9CB4BE] dark:border-[#38C6D6]/15'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>
        )}
      </div>

      <div
        className={`p-5 grid grid-cols-1 gap-4 ${
          comparison.sides.length === 3 ? 'lg:grid-cols-3' : 'md:grid-cols-2'
        }`}
      >
        {comparison.sides.map((side, idx) => {
          const isFocused = focusedSide === idx;
          const tone = side.tone ?? 'neutral';
          return (
            <div
              key={side.heading}
              onClick={() => setFocusedSide(isFocused ? null : idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setFocusedSide(isFocused ? null : idx);
                }
              }}
              className={`rounded-xl p-4 border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                isFocused
                  ? 'bg-[#F3F7F9] dark:bg-[#182C36] border-[#1497A6] dark:border-[#38C6D6] ring-1 ring-[#1497A6]/20 dark:ring-[#38C6D6]/25'
                  : 'bg-[#F3F7F9]/70 dark:bg-[#182C36]/55 border-[#1497A6]/12 dark:border-[#38C6D6]/15 hover:border-[#1497A6]/35 dark:hover:border-[#38C6D6]/35'
              }`}
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h5 className="text-sm font-bold text-[#24323D] dark:text-[#EDF4F6] leading-snug">
                    {side.heading}
                  </h5>
                  {side.badge && (
                    <span className={`px-2.5 py-0.5 rounded-md text-[11px] font-semibold border ${TONE_BADGE[tone]}`}>
                      {side.badge}
                    </span>
                  )}
                </div>

                <ul className="space-y-2">
                  {side.points.map((pt, pIdx) => (
                    <li
                      key={pIdx}
                      className="flex items-start gap-2 text-sm leading-relaxed text-[#38443F] dark:text-[#D5DFDA]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 mt-1.5 shrink-0 text-[#1497A6] dark:text-[#38C6D6]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {side.evidence && (
                <p className="pt-3 border-t border-[#1497A6]/10 dark:border-[#38C6D6]/15 text-xs leading-relaxed text-[#5E6B76] dark:text-[#9CB4BE] font-medium">
                  {side.evidence}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
