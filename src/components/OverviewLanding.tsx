import { motion } from 'motion/react';
import {
  BookText,
  Presentation,
  Sparkles,
  GraduationCap,
  ArrowLeft,
  CheckCircle2,
  NotebookPen,
  Network,
} from 'lucide-react';
import { UnitSection } from '../types/content';
import { ALL_MATN_TOC_ITEMS } from '../data/matnPages';
import { MOTION_GRAPHICS_CATALOG } from '../data/verbatimSlides';
import { toArabicDigits } from '../utils/arabicText';

interface OverviewLandingProps {
  units: UnitSection[];
  quizScores: Record<string, { score: number; total: number }>;
  onOpenMatnPage: (page: number) => void;
  onOpenSlidePage: (page: number) => void;
  onOpenMindMaps: (mapId?: string) => void;
  onOpenMotionStudio: () => void;
  onSelectUnit: (unitId: string) => void;
}

export function OverviewLanding({
  units,
  quizScores,
  onOpenMatnPage,
  onOpenSlidePage,
  onOpenMindMaps,
  onOpenMotionStudio,
  onSelectUnit,
}: OverviewLandingProps) {
  const completedQuizzes = Object.keys(quizScores).length;

  return (
    <div className="space-y-8 pb-12">
      {/* Authentic Original PDF Cover Hero */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative bg-white dark:bg-[#112028] pdf-chevron-bg rounded-2xl border border-[#8CD8E3]/70 dark:border-[#38C6D6]/25 shadow-sm overflow-hidden"
      >
        {/* Top-Left Lime + Cyan Geometric Accents */}
        <div className="absolute top-0 left-6 w-12 h-16 bg-[#DCEAB2]/80 dark:bg-[#8F9919]/25 [clip-path:polygon(0_0,100%_0,100%_86%,0_100%)] pointer-events-none" />
        <div className="absolute top-0 left-0 w-6 h-8 bg-[#C6EDF2]/80 dark:bg-[#1497A6]/30 pointer-events-none" />

        {/* Bottom-Left Architectural Double-L Corner Motif */}
        <div className="absolute bottom-0 left-0 w-36 h-40 pointer-events-none hidden sm:block">
          <div className="w-full h-full bg-[#8AD7E2]/70 dark:bg-[#1497A6]/35 [clip-path:polygon(0_22%,100%_0,100%_100%,0_100%)]" />
          <div className="absolute bottom-0 left-0 w-24 h-28 bg-white dark:bg-[#112028] [clip-path:polygon(0_22%,100%_0,100%_100%,0_100%)]" />
          <div className="absolute bottom-0 left-0 w-20 h-24 bg-[#D7E79F]/85 dark:bg-[#8F9919]/40 [clip-path:polygon(0_22%,100%_0,100%_100%,0_100%)]" />
        </div>

        <div className="relative z-10 px-6 sm:px-12 pt-10 pb-12 text-center space-y-5">
          <p className="font-matn text-lg sm:text-xl font-bold text-[#4E5D6C] dark:text-[#B5C6CE]">
            بسم الله الرحمن الرحيم
          </p>

          <div className="flex items-center justify-center gap-3 text-[#1497A6]">
            <span>❖</span>
            <span className="h-[1.5px] w-24 sm:w-44 bg-[#1497A6]/60" />
            <span>✦</span>
            <span className="h-[1.5px] w-24 sm:w-44 bg-[#1497A6]/60" />
            <span>❖</span>
          </div>

          <div className="space-y-2">
            <h1 className="font-tajawal text-3xl sm:text-5xl font-extrabold text-[#4E5D6C] dark:text-[#EDF4F6] tracking-tight">
              الإيضاح والتسهيل شرح منار السبيل
            </h1>
            <p className="font-tajawal text-lg sm:text-xl font-bold text-[#1497A6] dark:text-[#4AD7E8]">
              (بصيغة مدرسية معاصرة)
            </p>
          </div>

          <div className="max-w-xl mx-auto py-2.5 px-5 bg-[#E5F6F8] dark:bg-[#142F3A] border-y-2 border-[#1497A6]/60 text-sm sm:text-base font-bold text-[#24323D] dark:text-[#E5F0F3]">
            التقديم والمقدمة · كتاب الصيام · كتاب الاعتكاف
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm pt-1">
            <p>
              <span className="text-[#1497A6] dark:text-[#4AD7E8] font-bold">تأليف: </span>
              <span className="text-[#8F9919] dark:text-[#C5D142] font-extrabold">خادمة العلم الشريف </span>
              <span className="text-[#3B4A59] dark:text-[#EDF4F6] font-extrabold">د. كاملة بنت محمد الكواري</span>
            </p>
            <span className="text-[#8CD8E3] hidden sm:inline">·</span>
            <p>
              <span className="text-[#1497A6] dark:text-[#4AD7E8] font-bold">تقديم: </span>
              <span className="text-[#8F9919] dark:text-[#C5D142] font-extrabold">
                أ.د. تركي بن عبيد آل مهران المري
              </span>
            </p>
            <span className="text-[#8CD8E3] hidden sm:inline">·</span>
            <p className="font-extrabold text-[#4E5D6C] dark:text-[#B5C6CE]">دار ابن حزم</p>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <button
              type="button"
              onClick={() => onOpenMatnPage(1)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1497A6] hover:bg-[#0F7E8B] text-white font-bold text-sm shadow-sm transition-colors cursor-pointer"
            >
              <BookText className="w-4 h-4" />
              <span>قراءة المتن الأصلي (٧١ صفحة)</span>
              <ArrowLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onOpenSlidePage(1)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E5F6F8] dark:bg-[#15323E] hover:bg-[#D5EFF3] text-[#0E7986] dark:text-[#4AD7E8] border border-[#8CD8E3] dark:border-[#38C6D6]/35 font-bold text-sm transition-colors cursor-pointer"
            >
              <Presentation className="w-4 h-4" />
              <span>الشرائح الأصلية (٢١٨ شريحة)</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenMindMaps('map-master')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#5C6985] hover:bg-[#49556E] text-white font-bold text-sm shadow-sm transition-colors cursor-pointer"
            >
              <Network className="w-4 h-4" />
              <span>الخرائط الذهنية (١٠ خرائط)</span>
            </button>

            <button
              type="button"
              onClick={onOpenMotionStudio}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F2F5E1] dark:bg-[#1B2B1C] hover:bg-[#E7EECE] text-[#747D12] dark:text-[#C5D142] border border-[#D4E49C] dark:border-[#8F9919]/40 font-bold text-sm transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>استوديو الموشن (١٣ مشهداً)</span>
            </button>
          </div>

          {/* Clean Metadata Summary Line (Zero-Pill Discipline) */}
          <p className="text-xs font-semibold text-[#5E6B76] dark:text-[#9CB4BE] pt-1">
            ٧١ صفحة متن بالحواشي · ٢١٨ شريحة حرفية · ١٠ خرائط ذهنية تفاعلية · ١٣ مشهد موشن جرافيك · اختبارات مراجعة
          </p>
        </div>

        <div className="h-9 pdf-bottom-wave relative z-10" />
      </motion.section>

      {/* 5 Workspace Gateway Cards (including Interactive Mind Maps) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        {[
          {
            title: 'قراءة المتن (٧١ ص)',
            desc: 'التقديم والمقدمة ومتن الصيام والاعتكاف بحواشيه بوضعي الصفحي والمستمر.',
            icon: BookText,
            accent: 'cyan' as const,
            action: () => onOpenMatnPage(11),
            cta: 'افتح ص ١١',
          },
          {
            title: 'الشرائح (٢١٨ شريحة)',
            desc: 'النص الأصلي الكامل للعرض التقديمي دون تعديل للقراءة المباشرة على الطلبة.',
            icon: Presentation,
            accent: 'cyan' as const,
            action: () => onOpenSlidePage(2),
            cta: 'ابدأ العرض',
          },
          {
            title: 'الخرائط الذهنية (١٠)',
            desc: 'خرائط شعاعية تفاعلية بأسلوب الروض المربع مع التركيز والاستذكار والربط بالمتن.',
            icon: Network,
            accent: 'slate' as const,
            action: () => onOpenMindMaps('map-master'),
            cta: 'افتح الخرائط',
          },
          {
            title: 'الموشن (١٣ مشهداً)',
            desc: 'تصوير حركي للفجر المستطير والهلال والسفر والمفطرات والكفارة وحدود المسجد.',
            icon: Sparkles,
            accent: 'olive' as const,
            action: onOpenMotionStudio,
            cta: 'استكشف المشاهد',
          },
          {
            title: 'المراجعة والاختبارات',
            desc: `أبواب ميسّرة مع مقارنات العلماء واختبارات (${toArabicDigits(completedQuizzes)} / ${toArabicDigits(units.length)} منجزة).`,
            icon: GraduationCap,
            accent: 'olive' as const,
            action: () => onSelectUnit(units[0].id),
            cta: 'ابدأ المراجعة',
          },
        ].map((card) => {
          const Icon = card.icon;
          const iconBg =
            card.accent === 'cyan'
              ? 'bg-[#E5F6F8] dark:bg-[#15323E] text-[#1497A6] dark:text-[#4AD7E8]'
              : card.accent === 'slate'
              ? 'bg-[#ECEFF4] dark:bg-[#1E2B3A] text-[#5C6985] dark:text-[#9CB0CE]'
              : 'bg-[#F2F5E1] dark:bg-[#1B2B1C] text-[#8F9919] dark:text-[#C5D142]';
          return (
            <button
              key={card.title}
              type="button"
              onClick={card.action}
              className="group text-right p-4 rounded-2xl bg-white dark:bg-[#112028] border border-[#8CD8E3]/55 dark:border-[#38C6D6]/25 hover:border-[#1497A6] dark:hover:border-[#38C6D6] shadow-xs transition-all flex flex-col justify-between gap-3.5 cursor-pointer"
            >
              <div className="space-y-2">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${iconBg}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="text-sm font-extrabold text-[#24323D] dark:text-[#EDF4F6] group-hover:text-[#1497A6] dark:group-hover:text-[#4AD7E8] transition-colors">
                  {card.title}
                </h2>
                <p className="text-xs leading-relaxed text-[#5E6B76] dark:text-[#9CB4BE]">
                  {card.desc}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1497A6] dark:text-[#4AD7E8]">
                <span>{card.cta}</span>
                <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
              </span>
            </button>
          );
        })}
      </section>

      {/* Authentic Book Table of Contents (Mirroring Pages 70–71) + Quick Notes Shortcut */}
      <section className="rounded-2xl bg-white dark:bg-[#112028] border border-[#8CD8E3]/60 dark:border-[#38C6D6]/25 overflow-hidden shadow-xs">
        <div className="px-5 py-3.5 bg-[#E5F6F8] dark:bg-[#152B34] border-r-4 border-[#00A5B8] flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-[#1497A6] dark:text-[#4AD7E8]">
              فهرس موضوعات الكتاب الأصلي (ص ١ – ٧١)
            </h2>
            <p className="text-xs text-[#4E5D6C] dark:text-[#A8BDC7]">
              اضغط على أي مبحث للانتقال الفوري إلى صفحته الدقيقة في المتن مع حواشيه
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenMatnPage(69)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F2F5E1] dark:bg-[#1B2B1C] text-[#747D12] dark:text-[#C5D142] border border-[#D4E49C] dark:border-[#8F9919]/40 text-xs font-bold cursor-pointer whitespace-nowrap"
          >
            <NotebookPen className="w-3.5 h-3.5" />
            <span>دفتر الملاحظات (ص ٦٩)</span>
          </button>
        </div>

        <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1">
          {ALL_MATN_TOC_ITEMS.map((item, idx) => (
            <button
              key={`${item.page}-${idx}`}
              type="button"
              onClick={() => onOpenMatnPage(item.page)}
              className={`flex items-baseline gap-2 py-1.5 px-2.5 rounded-lg hover:bg-[#E5F6F8]/65 dark:hover:bg-[#16313C] transition-colors text-right cursor-pointer ${
                item.level === 1
                  ? 'font-extrabold text-sm text-[#1497A6] dark:text-[#4AD7E8] mt-1'
                  : item.level === 2
                  ? 'pr-5 font-bold text-xs text-[#24323D] dark:text-[#EDF4F6]'
                  : 'pr-9 font-medium text-xs text-[#5E6B76] dark:text-[#A8BDC7]'
              }`}
            >
              <span className="shrink-0">{item.title}</span>
              <span className="flex-1 border-b border-dotted border-[#8CD8E3]/70 dark:border-[#38C6D6]/30" />
              <span className="font-bold text-[#1497A6] dark:text-[#4AD7E8] shrink-0">
                ص {toArabicDigits(item.page)}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Motion Graphics Highlights Strip */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-[#24323D] dark:text-[#EDF4F6]">
              أبرز مشاهد الموشن جرافيك التفاعلية ({toArabicDigits(MOTION_GRAPHICS_CATALOG.length)} مشهداً)
            </h2>
            <p className="text-xs text-[#5E6B76] dark:text-[#9CB4BE]">
              قابلة للإظهار بجانب النص الأصلي في المتن أو الشرائح دون تعديل حرف واحد
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenMotionStudio}
            className="text-xs font-bold text-[#1497A6] dark:text-[#4AD7E8] hover:underline cursor-pointer whitespace-nowrap"
          >
            عرض الكل ←
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {MOTION_GRAPHICS_CATALOG.slice(0, 6).map((mg) => (
            <button
              key={mg.id}
              type="button"
              onClick={onOpenMotionStudio}
              className="p-4 rounded-xl bg-white dark:bg-[#112028] border border-[#DCE7EC] dark:border-[#1E3540] hover:border-[#1497A6] text-right transition-colors space-y-1.5 cursor-pointer"
            >
              <div className="flex items-center justify-between text-[11px] font-bold">
                <span className="text-[#8F9919] dark:text-[#C5D142]">
                  {mg.book === 'siyam' ? 'كتاب الصيام' : 'كتاب الاعتكاف'}
                </span>
                <span className="text-[#1497A6] dark:text-[#4AD7E8]">
                  ص {toArabicDigits(mg.matnPage)} · {mg.slideRange}
                </span>
              </div>
              <p className="text-sm font-bold text-[#24323D] dark:text-[#EDF4F6]">{mg.title}</p>
              <p className="text-xs text-[#5E6B76] dark:text-[#9CB4BE] line-clamp-2">{mg.subtitle}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Review Units Overview Grid */}
      <section className="space-y-3">
        <h2 className="text-base sm:text-lg font-extrabold text-[#24323D] dark:text-[#EDF4F6]">
          أبواب المراجعة والاختبارات القصيرة ({toArabicDigits(units.length)} باباً)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {units.map((u) => {
            const score = quizScores[u.id];
            return (
              <button
                key={u.id}
                type="button"
                onClick={() => onSelectUnit(u.id)}
                className="p-4 rounded-xl bg-white dark:bg-[#112028] border border-[#DCE7EC] dark:border-[#1E3540] hover:border-[#1497A6] text-right transition-colors flex flex-col justify-between gap-2 cursor-pointer"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                    <span className={u.book === 'siyam' ? 'text-[#1497A6] dark:text-[#4AD7E8]' : 'text-[#8F9919] dark:text-[#C5D142]'}>
                      {toArabicDigits(u.order)}. {u.bookLabel}
                    </span>
                    <span className="text-[#5E6B76] dark:text-[#9CB4BE]">{u.slideRange}</span>
                  </div>
                  <p className="text-sm font-bold text-[#24323D] dark:text-[#EDF4F6]">{u.title}</p>
                </div>
                <div className="flex items-center justify-between text-[11px] pt-1 border-t border-[#F0F5F7] dark:border-[#1A2F3A]">
                  <span className="text-[#5E6B76] dark:text-[#9CB4BE]">
                    {u.issues ? `${toArabicDigits(u.issues.length)} مسائل` : 'أحكام وضوابط'}
                  </span>
                  {score ? (
                    <span className="inline-flex items-center gap-1 font-bold text-[#1497A6] dark:text-[#4AD7E8]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {toArabicDigits(score.score)}/{toArabicDigits(score.total)}
                    </span>
                  ) : (
                    <span className="font-semibold text-[#8F9919] dark:text-[#C5D142]">افتح للمراجعة</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
