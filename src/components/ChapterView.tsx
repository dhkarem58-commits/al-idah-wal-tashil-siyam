import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Bookmark,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Presentation,
  Sparkles,
  CheckCircle2,
  BookMarked,
} from 'lucide-react';
import { BookmarkItem, IssueItem, PointItem, UnitSection } from '../types/content';
import { EvidenceBlock } from './EvidenceBlock';
import { ComparisonCard } from './ComparisonCard';
import { UnitQuiz } from './UnitQuiz';
import { WidgetRenderer } from './widgets/WidgetRenderer';

interface ChapterViewProps {
  unit: UnitSection;
  unitIndex: number;
  totalUnits: number;
  fontSizeClass: string;
  bookmarkedIds: Set<string>;
  onToggleBookmark: (item: BookmarkItem) => void;
  onPrevUnit: () => void;
  onNextUnit: () => void;
  onOpenPresentationAtUnit: (unitId: string) => void;
  quizScore?: number;
  onCompleteQuiz: (unitId: string, score: number, total: number) => void;
}

const STATUS_STYLE: Record<NonNullable<PointItem['status']>, string> = {
  wajib:
    'bg-[#E5F6F8] text-[#1497A6] border-[#1497A6]/20 dark:bg-[#1497A6]/35 dark:text-[#4AD7E8] dark:border-[#00A5B8]/35',
  sunnah:
    'bg-teal-50 text-teal-900 border-teal-300/50 dark:bg-teal-950/50 dark:text-teal-200 dark:border-teal-700/50',
  mubah:
    'bg-amber-50 text-[#8F6516] border-[#8F9919]/30 dark:bg-[#8F9919]/20 dark:text-[#F0CB73] dark:border-[#38C6D6]/35',
  makruh:
    'bg-orange-50 text-orange-900 border-orange-300/60 dark:bg-orange-950/50 dark:text-orange-200 dark:border-orange-700/50',
  haram:
    'bg-rose-50 text-rose-900 border-rose-300/60 dark:bg-rose-950/55 dark:text-rose-200 dark:border-rose-700/50',
  neutral:
    'bg-stone-100 text-stone-800 border-stone-300/60 dark:bg-stone-800/60 dark:text-stone-200 dark:border-stone-700',
};

export function ChapterView({
  unit,
  unitIndex,
  totalUnits,
  fontSizeClass,
  bookmarkedIds,
  onToggleBookmark,
  onPrevUnit,
  onNextUnit,
  onOpenPresentationAtUnit,
  quizScore,
  onCompleteQuiz,
}: ChapterViewProps) {
  const [expandedIssues, setExpandedIssues] = useState<Record<string, boolean>>({});

  const toggleIssue = (id: string) => {
    setExpandedIssues((prev) => ({ ...prev, [id]: prev[id] === false ? true : false }));
  };

  const isUnitBookmarked = bookmarkedIds.has(unit.id);

  return (
    <motion.article
      key={unit.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`space-y-8 pb-12 ${fontSizeClass}`}
    >
      {/* Editorial Chapter Hero */}
      <header className="rounded-3xl border border-[#1497A6]/15 dark:border-[#38C6D6]/20 bg-white dark:bg-[#112028] overflow-hidden shadow-sm">
        {unit.heroImage && (
          <div className="relative h-52 sm:h-72 w-full bg-[#1497A6]/10 dark:bg-[#0B161B] overflow-hidden">
            <img
              src={unit.heroImage}
              alt={unit.title}
              loading="lazy"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B161B]/80 via-[#0B161B]/25 to-transparent" />
            <div className="absolute bottom-4 right-5 left-5 flex flex-wrap items-end justify-between gap-2 text-[#F3F7F9]">
              <span className="text-xs font-medium tracking-wide opacity-90">
                {unit.bookLabel} • الباب {String(unit.order).padStart(2, '0')} • {unit.slideRange}
              </span>
              {unit.heroCaption && (
                <span className="text-[11px] opacity-80 hidden sm:inline">{unit.heroCaption}</span>
              )}
            </div>
          </div>
        )}

        <div className="p-6 sm:p-8 space-y-5">
          {!unit.heroImage && (
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#8F9919] dark:text-[#38C6D6]">
              <span>{unit.bookLabel}</span>
              <span>•</span>
              <span>الباب {String(unit.order).padStart(2, '0')} من {totalUnits}</span>
              <span>•</span>
              <span>{unit.slideRange}</span>
            </div>
          )}

          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <h1 className="font-serif text-2xl sm:text-4xl font-bold text-[#24323D] dark:text-[#EDF4F6] leading-snug">
                {unit.title}
              </h1>
              <p className="text-sm sm:text-base text-[#5E6B76] dark:text-[#9CB4BE] leading-relaxed">
                {unit.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onOpenPresentationAtUnit(unit.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#1497A6] text-white hover:bg-[#0A3A2B] dark:bg-[#38C6D6] dark:text-[#0B161B] dark:hover:bg-[#CCA348] transition-colors cursor-pointer"
              >
                <Presentation className="w-4 h-4" />
                <span>عرض شرائح الباب</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  onToggleBookmark({
                    id: unit.id,
                    unitId: unit.id,
                    unitTitle: unit.title,
                    title: unit.title,
                    excerpt: unit.summary,
                    kind: 'unit',
                  })
                }
                aria-label={isUnitBookmarked ? 'إزالة الباب من المفضلة' : 'حفظ الباب في المفضلة'}
                className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
                  isUnitBookmarked
                    ? 'bg-[#8F9919]/15 text-[#8F9919] border-[#8F9919]/35 dark:bg-[#38C6D6]/20 dark:text-[#38C6D6]'
                    : 'bg-[#F3F7F9] text-[#5E6B76] border-[#1497A6]/15 hover:text-[#1497A6] dark:bg-[#182C36] dark:text-[#9CB4BE] dark:border-[#38C6D6]/15'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isUnitBookmarked ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          <p className="leading-relaxed text-[#2C3632] dark:text-[#DCE5E0] pt-4 border-t border-[#1497A6]/10 dark:border-[#38C6D6]/15">
            {unit.summary}
          </p>

          {/* Key Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
            {unit.keyHighlights.map((hl, i) => (
              <div
                key={i}
                className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F3F7F9] dark:bg-[#182C36]/60 border border-[#1497A6]/10 dark:border-[#38C6D6]/12"
              >
                <CheckCircle2 className="w-4 h-4 text-[#1497A6] dark:text-[#38C6D6] shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm leading-relaxed text-[#2C3632] dark:text-[#E5ECE8]">{hl}</span>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Primary Evidences of the Chapter */}
      {unit.evidences && unit.evidences.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-sm font-bold text-[#1497A6] dark:text-[#38C6D6] flex items-center gap-2">
            <BookMarked className="w-4 h-4" />
            <span>الأدلة الشرعية الجامعة في الباب</span>
          </h2>
          <div className="space-y-3">
            {unit.evidences.map((ev, idx) => (
              <EvidenceBlock key={idx} evidence={ev} />
            ))}
          </div>
        </section>
      )}

      {/* Interactive Widget / Diagram */}
      {unit.interactiveWidget && (
        <section>
          <WidgetRenderer type={unit.interactiveWidget} />
        </section>
      )}

      {/* Structured Rulings & Points */}
      {unit.points && unit.points.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-[#1497A6]/12 dark:border-[#38C6D6]/15 pb-2.5">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#24323D] dark:text-[#EDF4F6]">
              الأحكام والضوابط الرئيسة
            </h2>
            <span className="text-xs text-[#5E6B76] dark:text-[#9CB4BE]">{unit.points.length} محاور</span>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {unit.points.map((pt) => (
              <div
                key={pt.id}
                className="rounded-2xl p-5 bg-white dark:bg-[#112028] border border-[#1497A6]/12 dark:border-[#38C6D6]/15 shadow-sm space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="text-base sm:text-lg font-bold text-[#24323D] dark:text-[#EDF4F6]">{pt.title}</h3>
                  {pt.statusLabel && (
                    <span
                      className={`px-2.5 py-0.5 rounded-md text-xs font-semibold border ${
                        STATUS_STYLE[pt.status ?? 'neutral']
                      }`}
                    >
                      {pt.statusLabel}
                    </span>
                  )}
                </div>

                <p className="leading-relaxed text-[#2C3632] dark:text-[#E2EAE6]">{pt.summary}</p>
                {pt.detail && (
                  <p className="text-sm leading-relaxed text-[#5E6B76] dark:text-[#A8B9B1]">{pt.detail}</p>
                )}

                {pt.evidences && pt.evidences.length > 0 && (
                  <div className="pt-2 space-y-2.5">
                    {pt.evidences.map((ev, i) => (
                      <EvidenceBlock key={i} evidence={ev} compact />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Scholarly Comparisons */}
      {unit.comparisons && unit.comparisons.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-[#1497A6]/12 dark:border-[#38C6D6]/15 pb-2.5">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#24323D] dark:text-[#EDF4F6]">
              مقارنات آراء العلماء والمسائل المتشابهة
            </h2>
          </div>
          <div className="space-y-4">
            {unit.comparisons.map((comp) => (
              <ComparisonCard
                key={comp.id}
                comparison={comp}
                isBookmarked={bookmarkedIds.has(comp.id)}
                onToggleBookmark={() =>
                  onToggleBookmark({
                    id: comp.id,
                    unitId: unit.id,
                    unitTitle: unit.title,
                    title: comp.title,
                    excerpt: comp.subtitle ?? comp.sides.map((s) => s.heading).join(' — '),
                    kind: 'comparison',
                  })
                }
              />
            ))}
          </div>
        </section>
      )}

      {/* Numbered Issues (المسائل) */}
      {unit.issues && unit.issues.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-[#1497A6]/12 dark:border-[#38C6D6]/15 pb-2.5">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#24323D] dark:text-[#EDF4F6] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#8F9919] dark:text-[#38C6D6]" />
              <span>مسائل الباب الفقهية</span>
            </h2>
            <span className="text-xs text-[#5E6B76] dark:text-[#9CB4BE]">{unit.issues.length} مسألة</span>
          </div>

          <div className="space-y-3">
            {unit.issues.map((issue: IssueItem) => {
              const isOpen = expandedIssues[issue.id] !== false;
              const bookmarked = bookmarkedIds.has(issue.id);

              return (
                <div
                  key={issue.id}
                  id={issue.id}
                  className="rounded-2xl border border-[#1497A6]/15 dark:border-[#38C6D6]/20 bg-white dark:bg-[#112028] overflow-hidden shadow-sm"
                >
                  <div className="px-5 py-4 flex items-start justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => toggleIssue(issue.id)}
                      className="flex-1 text-right flex items-start gap-3 cursor-pointer"
                    >
                      <span className="inline-flex items-center justify-center min-w-[36px] h-9 px-2 rounded-xl bg-[#1497A6] text-white dark:bg-[#38C6D6] dark:text-[#0B161B] text-xs font-bold shrink-0">
                        م {issue.number}
                      </span>
                      <div className="space-y-1">
                        <h3 className="text-base font-bold text-[#24323D] dark:text-[#EDF4F6] leading-snug">
                          {issue.title}
                        </h3>
                        {issue.slideRange && (
                          <span className="text-[11px] text-[#5E6B76] dark:text-[#9CB4BE]">{issue.slideRange}</span>
                        )}
                      </div>
                    </button>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          onToggleBookmark({
                            id: issue.id,
                            unitId: unit.id,
                            unitTitle: unit.title,
                            title: `مسألة (${issue.number}): ${issue.title}`,
                            excerpt: issue.ruling,
                            kind: 'issue',
                          })
                        }
                        aria-label={bookmarked ? 'إزالة المسألة من المفضلة' : 'حفظ المسألة في المفضلة'}
                        className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                          bookmarked
                            ? 'bg-[#8F9919]/15 text-[#8F9919] border-[#8F9919]/35 dark:bg-[#38C6D6]/20 dark:text-[#38C6D6]'
                            : 'bg-[#F3F7F9] text-[#5E6B76] border-[#1497A6]/12 hover:text-[#1497A6] dark:bg-[#182C36] dark:text-[#9CB4BE]'
                        }`}
                      >
                        <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-current' : ''}`} />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleIssue(issue.id)}
                        aria-label={isOpen ? 'طي المسألة' : 'توسيع المسألة'}
                        className="p-2 rounded-lg text-[#5E6B76] hover:bg-[#F3F7F9] dark:text-[#9CB4BE] dark:hover:bg-[#182C36] cursor-pointer"
                      >
                        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                      </button>
                    </div>
                  </div>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-2 border-t border-[#1497A6]/8 dark:border-[#38C6D6]/10 space-y-3">
                      {issue.question && (
                        <p className="text-sm font-medium text-[#5E6B76] dark:text-[#B4C4BC] leading-relaxed">
                          <span className="font-bold text-[#8F9919] dark:text-[#38C6D6]">صورة المسألة: </span>
                          {issue.question}
                        </p>
                      )}
                      <div className="p-3.5 rounded-xl bg-[#F3F7F9] dark:bg-[#182C36]/75 border border-[#1497A6]/10 dark:border-[#38C6D6]/15">
                        <p className="leading-relaxed text-[#24323D] dark:text-[#EDF4F6]">
                          <span className="font-bold text-[#1497A6] dark:text-[#4AD7E8]">الحكم: </span>
                          {issue.ruling}
                        </p>
                      </div>
                      {issue.rationale && (
                        <p className="text-sm leading-relaxed text-[#38443F] dark:text-[#D1DCD6]">
                          <span className="font-bold text-[#24323D] dark:text-[#EDF4F6]">التعليل: </span>
                          {issue.rationale}
                        </p>
                      )}
                      {issue.evidences && issue.evidences.length > 0 && (
                        <div className="space-y-2 pt-1">
                          {issue.evidences.map((ev, eIdx) => (
                            <EvidenceBlock key={eIdx} evidence={ev} compact />
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* End-of-Unit Quiz */}
      <UnitQuiz
        key={`quiz-${unit.id}`}
        unitId={unit.id}
        questions={unit.quiz}
        completedScore={quizScore}
        onComplete={onCompleteQuiz}
      />

      {/* Footer Prev/Next Chapter Navigation */}
      <nav
        aria-label="التنقل بين الأبواب"
        className="pt-6 border-t border-[#1497A6]/15 dark:border-[#38C6D6]/20 flex items-center justify-between gap-3"
      >
        <button
          type="button"
          onClick={onPrevUnit}
          disabled={unitIndex === 0}
          className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold border border-[#1497A6]/20 bg-white text-[#24323D] hover:border-[#1497A6] disabled:opacity-40 disabled:cursor-not-allowed dark:bg-[#112028] dark:text-[#EDF4F6] dark:border-[#38C6D6]/20 cursor-pointer transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
          <span>الباب السابق</span>
        </button>

        <span className="text-xs font-semibold text-[#5E6B76] dark:text-[#9CB4BE]">
          الباب {unitIndex + 1} من {totalUnits}
        </span>

        <button
          type="button"
          onClick={onNextUnit}
          disabled={unitIndex === totalUnits - 1}
          className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold bg-[#1497A6] text-white hover:bg-[#0A3A2B] disabled:opacity-40 disabled:cursor-not-allowed dark:bg-[#38C6D6] dark:text-[#0B161B] dark:hover:bg-[#CCA348] cursor-pointer transition-colors"
        >
          <span>الباب التالي</span>
          <ChevronLeft className="w-4 h-4" />
        </button>
      </nav>
    </motion.article>
  );
}
