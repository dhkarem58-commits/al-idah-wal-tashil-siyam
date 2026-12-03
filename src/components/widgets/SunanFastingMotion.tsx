import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, Sunset, Coffee, HeartHandshake, MessageSquare, Sparkles, Droplets } from 'lucide-react';
import { toArabicDigits } from '../../utils/arabicText';

const SUNAN_LIST = [
  {
    num: 1,
    title: 'تعجيل الفطر',
    icon: Sunset,
    summary: 'المبادرة بالإفطار فور تحقق غروب الشمس.',
    evidence: '«لا تزال أمتي بخير ما أخروا السحور، وعجلوا الفطر» رواه أحمد.',
    extra: 'تأكيد على يسر الشريعة ومخالفة التشدد.',
  },
  {
    num: 2,
    title: 'تأخير السحور',
    icon: Coffee,
    summary: 'تأخير السَّحور (الفعل بالضم، والطعام بالفتح — حاشية اللبدي) إلى قبيل الفجر.',
    evidence: '«لا تزال أمتي بخير ما أخروا السحور، وعجلوا الفطر».',
    extra: 'يعين على الصوم ويقلل مشقة النهار.',
  },
  {
    num: 3,
    title: 'الزيادة في أعمال الخير',
    icon: HeartHandshake,
    summary: 'الإكثار من قراءة القرآن والذكر والصدقة وسائر القربات.',
    evidence: 'رمضان شهر القرآن والجود ومضاعفة الحسنات.',
    extra: 'مثال المتن: قراءة القرآن والذكر والصدقة وغيرها.',
  },
  {
    num: 4,
    title: 'قوله جهرًا إذا شُتم: إني صائم',
    icon: MessageSquare,
    summary: 'كف اللسان عن الرفث والصخب وقول: إني امرؤ صائم.',
    evidence: '«فإن شاتمه أحد، أو قاتله فليقل: إني امرؤ صائم» متفق عليه.',
    extra: 'مسألة ١٤ (في غير رمضان): رأي المجد يُسرّ مخافة الرياء، واختار الشيخ تقي الدين الجهر مطلقًا.',
  },
  {
    num: 5,
    title: 'الدعاء عند فطره',
    icon: Sparkles,
    summary: '«اللهم لك صمت، وعلى رزقك أفطرت...» و«ذهب الظمأ وابتلت العروق، ووجب الأجر إن شاء الله».',
    evidence: '«إن للصائم عند فطره دعوةً لا ترد» (وفي حاشية اللبدي: موضع الدعاء بعد الفطر أو قبله).',
    extra: 'يُغتنم وقت الغروب ولحظة الإفطار بالدعاء المأثور.',
  },
  {
    num: 6,
    title: 'التدرّج في الإفطار: رطب ← تمر ← ماء',
    icon: Droplets,
    summary: 'أن يفطر على رطبات قبل أن يصلي، فإن لم يجد فعلى تمرات، فإن لم يجد حسا حسوات من ماء.',
    evidence: 'حديث أنس رواه أبو داود والترمذي وقال: حسن غريب.',
    extra: 'ترتيب نبوي حكيم: ١. رطب  ←  ٢. تمر  ←  ٣. ماء.',
  },
];

export function SunanFastingMotion() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  useEffect(() => {
    if (!autoPlay) return;
    const t = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SUNAN_LIST.length);
    }, 3200);
    return () => window.clearInterval(t);
  }, [autoPlay]);

  const current = SUNAN_LIST[activeIdx];
  const Icon = current.icon;

  return (
    <div className="rounded-2xl border border-[#8CD8E3]/60 dark:border-[#38C6D6]/25 bg-white dark:bg-[#112028] overflow-hidden shadow-sm">
      <div className="px-5 py-3.5 bg-[#E5F6F8] dark:bg-[#152B34] border-b border-[#8CD8E3]/50 dark:border-[#38C6D6]/20 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-bold text-[#1497A6] dark:text-[#4AD7E8]">موشن جرافيك تفاعلي · ص ٢٥–٢٧ · الشرائح ٦٢–٧٤</p>
          <h3 className="text-base font-bold text-[#24323D] dark:text-[#EDF4F6]">
            مسرح سنن الصوم الستة وترتيب الإفطار النبوي
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setAutoPlay((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#8F9919] hover:bg-[#778014] text-white text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
        >
          {autoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span>{autoPlay ? 'إيقاف العرض' : 'جولة تلقائية'}</span>
        </button>
      </div>

      <div className="p-5 space-y-4">
        {/* 6 Interactive Steps Bar */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {SUNAN_LIST.map((item, idx) => {
            const StepIcon = item.icon;
            const selected = idx === activeIdx;
            return (
              <button
                key={item.num}
                type="button"
                onClick={() => {
                  setAutoPlay(false);
                  setActiveIdx(idx);
                }}
                className={`p-2.5 rounded-xl border flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                  selected
                    ? 'bg-[#1497A6] text-white border-[#0E7A87] shadow-sm'
                    : 'bg-[#F6FAFB] dark:bg-[#0D1A21] text-[#4E5D6C] dark:text-[#B5C6CE] border-[#DCE7EC] dark:border-[#1E3540] hover:border-[#8CD8E3]'
                }`}
              >
                <StepIcon className="w-4 h-4" />
                <span className="text-[11px] font-bold">السنة {toArabicDigits(item.num)}</span>
              </button>
            );
          })}
        </div>

        {/* Animated Detail Stage */}
        <motion.div
          key={current.num}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="rounded-xl p-4 sm:p-5 bg-[#F6FAFB] dark:bg-[#0D1A21] border border-[#8CD8E3]/50 dark:border-[#38C6D6]/25 space-y-3"
        >
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#E5F6F8] dark:bg-[#173540] text-[#1497A6] dark:text-[#4AD7E8] flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#8F9919] dark:text-[#C5D142]">
                السنة {toArabicDigits(current.num)} من ٦
              </p>
              <h4 className="text-base font-bold text-[#24323D] dark:text-[#EDF4F6]">{current.title}</h4>
            </div>
          </div>

          <p className="font-matn text-base text-[#24323D] dark:text-[#E2EDF0]">{current.summary}</p>

          <div className="p-3 rounded-lg bg-[#F2F5E1]/70 dark:bg-[#17271C] border border-[#D4E49C] dark:border-[#8F9919]/30 text-sm">
            <span className="font-bold text-[#747D12] dark:text-[#C5D142]">▪ الدليل: </span>
            <span className="font-matn text-[#24323D] dark:text-[#E2EDF0]">{current.evidence}</span>
          </div>

          {current.num === 6 ? (
            <div className="grid grid-cols-3 gap-2 pt-1">
              {[
                { step: '١', label: 'رُطَبات', tone: 'bg-[#E5F6F8] dark:bg-[#153440] text-[#0E7A87] dark:text-[#4AD7E8]' },
                { step: '٢', label: 'فإن لم يجد: تمرات', tone: 'bg-[#F2F5E1] dark:bg-[#1F2C1B] text-[#747D12] dark:text-[#C5D142]' },
                { step: '٣', label: 'فإن لم يجد: ماء', tone: 'bg-[#EEF5F9] dark:bg-[#152836] text-[#3B4A59] dark:text-[#C4D8E2]' },
              ].map((t) => (
                <div key={t.step} className={`p-2.5 rounded-lg text-center font-bold text-xs ${t.tone}`}>
                  {t.step}. {t.label}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[#5E6B76] dark:text-[#9BB2BC]">{current.extra}</p>
          )}
        </motion.div>
      </div>
    </div>
  );
}
