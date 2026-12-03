import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, Sparkles } from 'lucide-react';
import { toArabicDigits } from '../../utils/arabicText';

const PILLARS = [
  { id: 1, label: 'الشهادتان', short: 'الركن ١', desc: 'شهادة أن لا إله إلا الله وأن محمدًا رسول الله' },
  { id: 2, label: 'إقام الصلاة', short: 'الركن ٢', desc: 'الصلوات الخمس المكتوبة في اليوم والليلة' },
  { id: 3, label: 'إيتاء الزكاة', short: 'الركن ٣', desc: 'حق المال الواجب في الأنصبة المحددة' },
  { id: 4, label: 'صوم رمضان', short: 'الركن ٤', desc: 'الإمساك عن المفطرات تعبدًا من الفجر إلى الغروب — فُرض سنة ٢ هـ', highlight: true },
  { id: 5, label: 'حج البيت', short: 'الركن ٥', desc: 'قصد بيت الله الحرام لمن استطاع إليه سبيلًا' },
];

const RAMADAN_YEARS = [
  { hijri: 2, note: 'فرض صوم رمضان (السنة الثانية للهجرة — غزوة بدر)' },
  { hijri: 3, note: 'الرمضان الثاني في المدينة النبوية' },
  { hijri: 4, note: 'الرمضان الثالث' },
  { hijri: 5, note: 'الرمضان الرابع' },
  { hijri: 6, note: 'الرمضان الخامس' },
  { hijri: 7, note: 'الرمضان السادس' },
  { hijri: 8, note: 'الرمضان السابع (فتح مكة في رمضان)' },
  { hijri: 9, note: 'الرمضان الثامن' },
  { hijri: 10, note: 'الرمضان التاسع — آخر رمضان صامه النبي ﷺ (توفي ربيع الأول ١١ هـ)' },
];

export function PillarsAndHistoryMotion() {
  const [activePillar, setActivePillar] = useState(3); // صوم رمضان
  const [activeYearIdx, setActiveYearIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setActiveYearIdx((prev) => (prev + 1) % RAMADAN_YEARS.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [playing]);

  const currentYear = RAMADAN_YEARS[activeYearIdx];

  return (
    <div className="rounded-2xl border border-[#8CD8E3]/60 dark:border-[#38C6D6]/25 bg-white dark:bg-[#112028] overflow-hidden shadow-sm">
      <div className="px-5 py-3.5 bg-[#E5F6F8] dark:bg-[#152B34] border-b border-[#8CD8E3]/50 dark:border-[#38C6D6]/20 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-bold text-[#1497A6] dark:text-[#4AD7E8]">موشن جرافيك تفاعلي · ص ١١ · الشرائح ٢–٦</p>
          <h3 className="text-base font-bold text-[#24323D] dark:text-[#EDF4F6]">
            أركان الإسلام الخمسة وتاريخ فرضية الصيام (تسع رمضانات)
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1497A6] hover:bg-[#0F7F8C] text-white text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
        >
          {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span>{playing ? 'إيقاف الحركة' : 'تشغيل الخط الزمني'}</span>
        </button>
      </div>

      <div className="p-5 space-y-5">
        {/* Part 1: Architectural 5 Pillars */}
        <div className="rounded-xl bg-[#F6FAFB] dark:bg-[#0D1A21] border border-[#8CD8E3]/40 dark:border-[#38C6D6]/20 p-4">
          <p className="text-xs font-bold text-[#8F9919] dark:text-[#C5D142] mb-3 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>مباني الإسلام العظام (اضغط على أي ركن للتفصيل)</span>
          </p>

          <div className="grid grid-cols-5 gap-2 items-end pt-3">
            {PILLARS.map((pillar, idx) => {
              const isSelected = activePillar === idx;
              const isFasting = Boolean(pillar.highlight);
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActivePillar(idx)}
                  className="flex flex-col items-center group cursor-pointer focus:outline-none"
                >
                  <motion.div
                    animate={{
                      height: isSelected ? 104 : isFasting ? 88 : 70,
                      y: isSelected ? -4 : 0,
                    }}
                    transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                    className={`w-full rounded-t-xl border-x border-t flex flex-col items-center justify-between p-2 transition-colors ${
                      isFasting
                        ? isSelected
                          ? 'bg-[#1497A6] text-white border-[#0E7784] shadow-md'
                          : 'bg-[#E5F6F8] dark:bg-[#173540] text-[#0E7784] dark:text-[#4AD7E8] border-[#8CD8E3] dark:border-[#38C6D6]/40'
                        : isSelected
                        ? 'bg-[#8F9919] text-white border-[#757E12] shadow-md'
                        : 'bg-white dark:bg-[#152832] text-[#4E5D6C] dark:text-[#B5C6CE] border-[#D7E4E8] dark:border-[#243E4A] hover:border-[#8CD8E3]'
                    }`}
                  >
                    <span className="text-[10px] font-bold opacity-80">{pillar.short}</span>
                    <span className="text-[11px] sm:text-xs font-bold text-center leading-tight">
                      {pillar.label}
                    </span>
                  </motion.div>
                  <div className="w-full h-2 rounded-b bg-[#DCE7EC] dark:bg-[#1E3642]" />
                </button>
              );
            })}
          </div>

          <div className="mt-3 p-3 rounded-lg bg-white dark:bg-[#112028] border border-[#E5F6F8] dark:border-[#1E3642] text-sm">
            <span className="font-bold text-[#1497A6] dark:text-[#4AD7E8]">
              {PILLARS[activePillar].label}:{' '}
            </span>
            <span className="font-matn text-[#24323D] dark:text-[#DCE8EC]">
              {PILLARS[activePillar].desc}
            </span>
          </div>
        </div>

        {/* Part 2: Animated 9 Ramadans Timeline (2 AH -> 10 AH) */}
        <div className="rounded-xl bg-[#F2F5E1]/70 dark:bg-[#15241A]/50 border border-[#D4E49C] dark:border-[#8F9919]/30 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <p className="text-xs font-bold text-[#747D12] dark:text-[#C5D142]">
              الخط الزمني: فُرض سنة ٢ هـ — وصام النبي ﷺ تسع رمضانات إجماعًا
            </p>
            <span className="text-xs font-bold text-[#1497A6] dark:text-[#4AD7E8]">
              السنة {toArabicDigits(currentYear.hijri)} هـ · الرمضان {toArabicDigits(activeYearIdx + 1)} من ٩
            </span>
          </div>

          <div className="grid grid-cols-9 gap-1.5">
            {RAMADAN_YEARS.map((item, idx) => {
              const active = idx === activeYearIdx;
              const passed = idx < activeYearIdx;
              return (
                <button
                  key={item.hijri}
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setActiveYearIdx(idx);
                  }}
                  className={`relative py-2 rounded-lg text-center transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#1497A6] text-white border-[#0F7B88] shadow-sm scale-105'
                      : passed
                      ? 'bg-[#E5F6F8] dark:bg-[#16343F] text-[#0E7D8B] dark:text-[#4AD7E8] border-[#8CD8E3]/70 dark:border-[#38C6D6]/30'
                      : 'bg-white dark:bg-[#112028] text-[#5E6B76] dark:text-[#8FA5AF] border-[#DCE4C5] dark:border-[#243E4A]'
                  }`}
                >
                  <span className="block text-[11px] font-bold">{toArabicDigits(item.hijri)} هـ</span>
                  <span className="block text-[9px] opacity-80">#{toArabicDigits(idx + 1)}</span>
                </button>
              );
            })}
          </div>

          <motion.div
            key={currentYear.hijri}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 px-3.5 py-2.5 rounded-lg bg-white dark:bg-[#112028] border border-[#D4E49C]/80 dark:border-[#8F9919]/30 text-sm font-matn text-[#24323D] dark:text-[#E2EDF0]"
          >
            <strong className="font-tajawal text-[#8F9919] dark:text-[#C5D142]">
              سنة {toArabicDigits(currentYear.hijri)} هـ:{' '}
            </strong>
            {currentYear.note}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
