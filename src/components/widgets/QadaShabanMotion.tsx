import { useState } from 'react';
import { motion } from 'motion/react';
import { CalendarClock, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { toArabicDigits } from '../../utils/arabicText';

const MONTHS_AFTER_RAMADAN = [
  'شوال',
  'ذو القعدة',
  'ذو الحجة',
  'محرم',
  'صفر',
  'ربيع ١',
  'ربيع ٢',
  'جمادى ١',
  'جمادى ٢',
  'رجب',
  'شعبان',
  'رمضان التالي',
];

export function QadaShabanMotion() {
  const [monthIdx, setMonthIdx] = useState(0); // 0 = شوال ... 10 = شعبان ... 11 = رمضان التالي
  const [hasExcuse, setHasExcuse] = useState(false);

  const isShawwalEarly = monthIdx <= 9;
  const isShabanTight = monthIdx === 10;
  const isDelayedNextRamadan = monthIdx === 11;

  return (
    <div className="rounded-2xl border border-[#8CD8E3]/60 dark:border-[#38C6D6]/25 bg-white dark:bg-[#112028] overflow-hidden shadow-sm">
      <div className="px-5 py-3.5 bg-[#E5F6F8] dark:bg-[#152B34] border-b border-[#8CD8E3]/50 dark:border-[#38C6D6]/20">
        <p className="text-xs font-bold text-[#1497A6] dark:text-[#4AD7E8]">موشن جرافيك تفاعلي · ص ٤٧–٥٠ · الشرائح ١٥٣–١٦٢</p>
        <h3 className="text-base font-bold text-[#24323D] dark:text-[#EDF4F6]">
          سباق القضاء من شوال إلى شعبان وأحكام التأخير والتطوع قبله
        </h3>
      </div>

      <div className="p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-[#4E5D6C] dark:text-[#B5C6CE] flex items-center gap-1.5">
            <CalendarClock className="w-4 h-4 text-[#1497A6]" />
            اختر الشهر الذي يبدأ فيه القضاء:
          </span>
          <span className="font-bold text-[#1497A6] dark:text-[#4AD7E8]">
            المحطة الحالية: {MONTHS_AFTER_RAMADAN[monthIdx]}
          </span>
        </div>

        {/* Interactive 12-Month Timeline */}
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-1.5">
          {MONTHS_AFTER_RAMADAN.map((m, idx) => {
            const active = idx === monthIdx;
            const danger = idx === 11;
            const tight = idx === 10;
            return (
              <button
                key={m}
                type="button"
                onClick={() => setMonthIdx(idx)}
                className={`py-2 px-1.5 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                  active
                    ? danger
                      ? 'bg-rose-600 text-white border-rose-700'
                      : tight
                      ? 'bg-[#8F9919] text-white border-[#747D12]'
                      : 'bg-[#1497A6] text-white border-[#0E7A87]'
                    : danger
                    ? 'bg-rose-50 dark:bg-rose-950/25 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800/40'
                    : tight
                    ? 'bg-[#F2F5E1] dark:bg-[#1E2A1C] text-[#747D12] dark:text-[#C5D142] border-[#D4E49C] dark:border-[#8F9919]/40'
                    : 'bg-[#F6FAFB] dark:bg-[#0D1A21] text-[#4E5D6C] dark:text-[#B5C6CE] border-[#DCE7EC] dark:border-[#1E3540]'
                }`}
              >
                {toArabicDigits(idx + 1)}. {m}
              </button>
            );
          })}
        </div>

        {/* Dynamic Status Card */}
        <motion.div
          key={`${monthIdx}-${hasExcuse}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-4 rounded-xl border space-y-2 ${
            isDelayedNextRamadan
              ? 'bg-rose-50/80 dark:bg-rose-950/25 border-rose-300 dark:border-rose-800/50'
              : isShabanTight
              ? 'bg-[#F2F5E1]/80 dark:bg-[#1A281B] border-[#D4E49C] dark:border-[#8F9919]/40'
              : 'bg-[#E5F6F8]/65 dark:bg-[#142D37] border-[#8CD8E3] dark:border-[#38C6D6]/30'
          }`}
        >
          {isShawwalEarly && (
            <>
              <p className="text-sm font-bold text-[#0E7986] dark:text-[#4AD7E8] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>وقت السعة (مسألة ٣٤): يُسن القضاء على الفور متتابعًا، ويجوز التفريق</span>
              </p>
              <p className="font-matn text-base text-[#24323D] dark:text-[#E2EDF0]">
                الراجح (الرأي الأول): لا يجب التتابع بل يستحب، ولا بأس أن يفرق القضاء؛ لحديث ابن عباس وابن عمر، ولحديث عائشة: «فما أقضيه حتى يجيء شعبان».
              </p>
            </>
          )}

          {isShabanTight && (
            <>
              <p className="text-sm font-bold text-[#747D12] dark:text-[#C5D142] flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" />
                <span>ضيق الوقت في شعبان (مسألة ٣٥): يجب التتابع فورًا</span>
              </p>
              <p className="font-matn text-base text-[#24323D] dark:text-[#E2EDF0]">
                إذا بقي من شعبان بقدر ما عليه من أيام رمضان؛ وجب التتابع لضيق الوقت حتى لا يدركه رمضان التالي.
              </p>
            </>
          )}

          {isDelayedNextRamadan && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-bold text-rose-700 dark:text-rose-300 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" />
                  <span>أدركه رمضان التالي قبل القضاء (مسألة ٣٦)</span>
                </p>
                <label className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3B4A59] dark:text-[#DCE8EC] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasExcuse}
                    onChange={(e) => setHasExcuse(e.target.checked)}
                    className="accent-[#1497A6] w-4 h-4"
                  />
                  <span>كان التأخير بعذر مستمر</span>
                </label>
              </div>
              <p className="font-matn text-base text-[#24323D] dark:text-[#E2EDF0]">
                {hasExcuse
                  ? 'إذا كان التأخير بعذر مستمر (كمرض أو سفر متصل): فعليه القضاء فقط بلا إطعام.'
                  : 'إذا أخّر قضاء رمضان لغير عذر حتى أدركه رمضان آخر: فعليه مع القضاء إطعام مسكين لكل يوم (قول ابن عباس وابن عمر وأبي هريرة).'}
              </p>
            </>
          )}
        </motion.div>

        {/* Rule Callout: Issue 37 */}
        <div className="p-3.5 rounded-xl bg-[#F6FAFB] dark:bg-[#0D1A21] border border-[#DCE7EC] dark:border-[#1E3540] text-sm">
          <span className="font-bold text-[#1497A6] dark:text-[#4AD7E8]">مسألة ٣٧ (التطوع قبل القضاء): </span>
          <span className="font-matn text-[#24323D] dark:text-[#DCE8EC]">
            لا يصح ابتداء صوم تطوع ممن عليه قضاء رمضان، فإن نوى صومًا واجبًا أو قضاءً ثم قلبه نفلًا صح؛ كالصلاة.
          </span>
        </div>
      </div>
    </div>
  );
}
