import { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, XCircle, DoorOpen } from 'lucide-react';

interface ExitScenario {
  id: string;
  ref: string;
  label: string;
  permitted: boolean;
  ruling: string;
  detail: string;
  avatarX: number; // % visual animation position
}

const SCENARIOS: ExitScenario[] = [
  {
    id: 'need',
    ref: 'مسألة ٦',
    label: 'خروج لبول أو غائط أو طهارة واجبة',
    permitted: true,
    ruling: 'لا يبطل الاعتكاف.',
    detail: 'لقول عائشة: «السنة للمعتكف ألا يخرج إلا لما لا بد له منه» وكان ﷺ لا يدخل البيت إلا لحاجة الإنسان.',
    avatarX: 46,
  },
  {
    id: 'jumuah',
    ref: 'مسألة ٧',
    label: 'خروج لإزالة نجاسة أو لجمعة تلزمه',
    permitted: true,
    ruling: 'لا يبطل الاعتكاف، ولا قضاء لزمنه، ولا كفارة.',
    detail: 'لأن ذلك كالمستثنى لكونه معتادًا ولازمًا.',
    avatarX: 52,
  },
  {
    id: 'food',
    ref: 'مسألة ٨',
    label: 'خروج للإتيان بمأكل أو مشرب لعدم خادم',
    permitted: true,
    ruling: 'لا يبطل الاعتكاف.',
    detail: 'لأنه مما لا بد له منه، فيدخل في عموم حاجة الإنسان.',
    avatarX: 58,
  },
  {
    id: 'walk-sick',
    ref: 'مسألتان ٩ و ١٠',
    label: 'المشي على عادته والسؤال عن المريض مارًّا',
    permitted: true,
    ruling: 'يجوز المشي بلا عجلة، والسؤال عن المريض مارًّا دون تعريج أو وقوف.',
    detail: 'لقول عائشة: «إن كنت لأدخل البيت للحاجة، والمريض فيه، فما أسأل عنه إلا وأنا مارة» متفق عليه.',
    avatarX: 42,
  },
  {
    id: 'no-excuse',
    ref: 'المبطل ١ و ٢',
    label: 'خروج لغير عذر أو نية الخروج ولو لم يخرج',
    permitted: false,
    ruling: 'يبطل الاعتكاف فورًا.',
    detail: 'الخروج بلا عذر ينافي لزوم المسجد، ونية الخروج تقطع النية لحديث «إنما الأعمال بالنيات».',
    avatarX: 84,
  },
  {
    id: 'other-nullifiers',
    ref: 'المبطلات ٣–٦',
    label: 'الوطء أو الإنزال بالمباشرة أو الردة أو السُّكْر',
    permitted: false,
    ruling: 'يبطل الاعتكاف ويستأنفه (ومع كفارة يمين إن كان نذرًا مقيدًا بزمن — مسألة ٥).',
    detail: 'لقوله تعالى: ﴿وَلَا تُبَاشِرُوهُنَّ وَأَنتُمْ عَاكِفُونَ فِي الْمَسَاجِدِ﴾ وقوله: ﴿لَئِنْ أَشْرَكْتَ لَيَحْبَطَنَّ عَمَلُكَ﴾.',
    avatarX: 88,
  },
];

export function ItikafExitMotion() {
  const [idx, setIdx] = useState(0);
  const current = SCENARIOS[idx];

  return (
    <div className="rounded-2xl border border-[#8CD8E3]/60 dark:border-[#38C6D6]/25 bg-white dark:bg-[#112028] overflow-hidden shadow-sm">
      <div className="px-5 py-3.5 bg-[#E5F6F8] dark:bg-[#152B34] border-b border-[#8CD8E3]/50 dark:border-[#38C6D6]/20">
        <p className="text-xs font-bold text-[#1497A6] dark:text-[#4AD7E8]">موشن جرافيك تفاعلي · ص ٦٥–٦٨ · الشرائح ٢٠٧–٢١٨</p>
        <h3 className="text-base font-bold text-[#24323D] dark:text-[#EDF4F6]">
          محاكي الخروج الجائز والمبطل للاعتكاف وآداب المعتكف
        </h3>
      </div>

      <div className="p-5 space-y-4">
        {/* Animated Mosque Gate Diagram */}
        <div className="relative h-28 rounded-xl border border-[#8CD8E3]/50 dark:border-[#38C6D6]/25 bg-[#F6FAFB] dark:bg-[#0D1A21] overflow-hidden flex items-center">
          {/* Mosque Interior (Right side in RTL) */}
          <div className="w-[42%] h-full bg-[#E5F6F8]/80 dark:bg-[#142F3A] border-l-2 border-dashed border-[#1497A6] flex flex-col items-center justify-center p-2 text-center">
            <span className="text-xs font-bold text-[#0E7986] dark:text-[#4AD7E8]">حرم المسجد</span>
            <span className="text-[10px] text-[#5E6B76] dark:text-[#98B1BC]">موضع الاعتكاف</span>
          </div>

          {/* Necessary Corridor (Middle) */}
          <div className="w-[30%] h-full bg-[#F2F5E1]/70 dark:bg-[#1A281B] border-l-2 border-dashed border-[#8F9919] flex flex-col items-center justify-center p-2 text-center">
            <span className="text-xs font-bold text-[#747D12] dark:text-[#C5D142]">نطاق الحاجة</span>
            <span className="text-[10px] text-[#5E6B76] dark:text-[#98B1BC]">ما لا بد منه</span>
          </div>

          {/* Outside Without Excuse (Left) */}
          <div className="flex-1 h-full bg-rose-50/70 dark:bg-rose-950/20 flex flex-col items-center justify-center p-2 text-center">
            <span className="text-xs font-bold text-rose-700 dark:text-rose-300">خروج مبطل</span>
            <span className="text-[10px] text-rose-600/80 dark:text-rose-300/70">بلا عذر / مبطل</span>
          </div>

          {/* Moving Mutakif Marker */}
          <motion.div
            animate={{ right: `${current.avatarX}%` }}
            transition={{ type: 'spring', stiffness: 180, damping: 20 }}
            className={`absolute top-1/2 -translate-y-1/2 translate-x-1/2 px-3 py-1.5 rounded-full text-xs font-bold shadow-md flex items-center gap-1.5 z-10 ${
              current.permitted
                ? 'bg-[#1497A6] text-white'
                : 'bg-rose-600 text-white'
            }`}
          >
            <DoorOpen className="w-3.5 h-3.5" />
            <span>المعتكف</span>
          </motion.div>
        </div>

        {/* Scenario Selector Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {SCENARIOS.map((sc, i) => {
            const active = i === idx;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => setIdx(i)}
                className={`p-3 rounded-xl border text-right transition-all cursor-pointer ${
                  active
                    ? sc.permitted
                      ? 'bg-[#E5F6F8] dark:bg-[#153440] border-[#1497A6] text-[#0E7986] dark:text-[#4AD7E8]'
                      : 'bg-rose-50 dark:bg-rose-950/35 border-rose-500 text-rose-800 dark:text-rose-200'
                    : 'bg-[#F8FBFC] dark:bg-[#0D1A21] border-[#DCE7EC] dark:border-[#1E3540] text-[#3B4A59] dark:text-[#C5D5DC] hover:border-[#8CD8E3]'
                }`}
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="text-[11px] font-bold">{sc.ref}</span>
                  {sc.permitted ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1497A6] dark:text-[#4AD7E8]" />
                  ) : (
                    <XCircle className="w-3.5 h-3.5 text-rose-500" />
                  )}
                </div>
                <p className="text-xs font-semibold leading-snug">{sc.label}</p>
              </button>
            );
          })}
        </div>

        {/* Ruling Detail Box */}
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-4 rounded-xl border ${
            current.permitted
              ? 'bg-[#F2F5E1]/70 dark:bg-[#16261B] border-[#D4E49C] dark:border-[#8F9919]/40'
              : 'bg-rose-50/80 dark:bg-rose-950/25 border-rose-300 dark:border-rose-700/40'
          }`}
        >
          <p className="text-sm font-bold text-[#24323D] dark:text-[#EDF4F6] mb-1">
            {current.ref} — {current.ruling}
          </p>
          <p className="font-matn text-base text-[#4E5D6C] dark:text-[#C4D5DC]">{current.detail}</p>
        </motion.div>
      </div>
    </div>
  );
}
