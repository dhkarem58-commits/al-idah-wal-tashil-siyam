import { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, XCircle, MoonStar, Utensils } from 'lucide-react';

interface NiyyahCase {
  id: string;
  issueRef: string;
  title: string;
  nightLabel: string;
  valid: boolean;
  ruling: string;
  rationale: string;
}

const NIYYAH_CASES: NiyyahCase[] = [
  {
    id: 'm8',
    issueRef: 'مسألة ٨',
    title: 'خطر بقلبه ليلًا أنه صائم غدًا',
    nightLabel: 'في أي جزء من الليل',
    valid: true,
    ruling: 'فقد نوى وصح صومه.',
    rationale: 'لأن النية محلها القلب، ولا يشترط التلفظ بها.',
  },
  {
    id: 'm9',
    issueRef: 'مسألة ٩',
    title: 'أكل أو شرب بنية السحور للتقوي على الصوم',
    nightLabel: 'وقت السحور ليلًا',
    valid: true,
    ruling: 'فقد نوى وصح صومه.',
    rationale: 'قال الشيخ تقي الدين: هو حين يتعشى عشاء من يريد الصوم، وبه يفرق بين عشاء ليلة العيد وليالي رمضان.',
  },
  {
    id: 'm10',
    issueRef: 'مسألة ١٠',
    title: 'نوى ليلًا ثم أكل أو شرب قبل الفجر',
    nightLabel: 'بين النية والفجر',
    valid: true,
    ruling: 'لا يضر ذلك ولا تبطل نيته.',
    rationale: 'لأن الله أباح الأكل إلى آخر الليل، فلو بطلت به النية فات محلها.',
  },
  {
    id: 'm11',
    issueRef: 'مسألة ١١',
    title: 'قال: أنا صائم غدًا إن شاء الله (بلا تردد)',
    nightLabel: 'ليلًا مع جزم القلب',
    valid: true,
    ruling: 'صح صومه ولا تفسد نيته.',
    rationale: 'كما لا يفسد الإيمان بقوله: أنا مؤمن إن شاء الله ما دام غير شاك.',
  },
  {
    id: 'm12',
    issueRef: 'مسألة ١٢',
    title: 'ليلة ٣٠ رمضان: إن كان غدًا من رمضان فأنا صائم',
    nightLabel: 'ليلة ٣٠ من رمضان',
    valid: true,
    ruling: 'أجزأه وصحت نيته وصح صومه.',
    rationale: 'لأنه بنى على أصل لم يثبت زواله: وهو بقاء شهر رمضان.',
  },
  {
    id: 'm13',
    issueRef: 'مسألة ١٣',
    title: 'ليلة ٣٠ شعبان: إن كان غدًا من رمضان فأنا صائم',
    nightLabel: 'ليلة ٣٠ من شعبان',
    valid: false,
    ruling: 'يضر ذلك، ولا تصح نيته، ولا يصح صومه.',
    rationale: 'لعدم جزمه بالنية؛ إذ الأصل بقاء شعبان فلم يبنِ على أصل ثابت.',
  },
];

export function NiyyahNightMotion() {
  const [selectedIdx, setSelectedIdx] = useState(4); // Contrast m12 vs m13 quickly
  const active = NIYYAH_CASES[selectedIdx];

  return (
    <div className="rounded-2xl border border-[#8CD8E3]/60 dark:border-[#38C6D6]/25 bg-white dark:bg-[#112028] overflow-hidden shadow-sm">
      <div className="px-5 py-3.5 bg-[#E5F6F8] dark:bg-[#152B34] border-b border-[#8CD8E3]/50 dark:border-[#38C6D6]/20">
        <p className="text-xs font-bold text-[#1497A6] dark:text-[#4AD7E8]">موشن جرافيك تفاعلي · ص ٢٢–٢٤ · الشرائح ٤٥–٥٦</p>
        <h3 className="text-base font-bold text-[#24323D] dark:text-[#EDF4F6]">
          محاكي تبييت النية من الليل والفرق بين ليلتي ٣٠ رمضان و٣٠ شعبان
        </h3>
      </div>

      <div className="p-5 space-y-4">
        {/* Animated Night Arc Bar */}
        <div className="relative rounded-xl p-4 bg-gradient-to-l from-[#102531] via-[#153746] to-[#1D5466] text-white overflow-hidden">
          <div className="flex items-center justify-between text-[11px] font-bold text-[#BFEBF0] mb-3">
            <span className="flex items-center gap-1">
              <MoonStar className="w-3.5 h-3.5 text-[#D4E49C]" />
              غروب الشمس (بداية وقت النية)
            </span>
            <span className="flex items-center gap-1">
              <Utensils className="w-3.5 h-3.5 text-[#8CD8E3]" />
              السحور (لا ينقض النية)
            </span>
            <span>طلوع الفجر (انقضاء وقت التبييت)</span>
          </div>

          <div className="relative h-2.5 rounded-full bg-white/15 overflow-hidden">
            <motion.div
              key={active.id}
              initial={{ width: '10%' }}
              animate={{ width: active.valid ? '82%' : '45%' }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className={`h-full rounded-full ${
                active.valid ? 'bg-gradient-to-l from-[#38C6D6] to-[#D4E49C]' : 'bg-rose-400'
              }`}
            />
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-[#E5F6F8] font-medium">
              «من لم يبيت الصيام من الليل فلا صيام له»
            </span>
            <span className="px-2.5 py-0.5 rounded bg-white/15 font-bold text-[#D4E49C]">
              {active.issueRef} · {active.nightLabel}
            </span>
          </div>
        </div>

        {/* Interactive Case Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {NIYYAH_CASES.map((item, idx) => {
            const isSelected = idx === selectedIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`p-2.5 rounded-xl border text-right transition-all cursor-pointer ${
                  isSelected
                    ? item.valid
                      ? 'bg-[#E5F6F8] dark:bg-[#153440] border-[#1497A6] text-[#0D6E7A] dark:text-[#4AD7E8]'
                      : 'bg-rose-50 dark:bg-rose-950/35 border-rose-500 text-rose-800 dark:text-rose-200'
                    : 'bg-[#F8FBFC] dark:bg-[#0D1A21] border-[#DCE7EC] dark:border-[#1E3540] text-[#3B4A59] dark:text-[#C5D5DC] hover:border-[#8CD8E3]'
                }`}
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="text-[11px] font-bold">{item.issueRef}</span>
                  {item.valid ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1497A6] dark:text-[#4AD7E8] shrink-0" />
                  ) : (
                    <XCircle className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                  )}
                </div>
                <p className="text-xs font-semibold leading-snug line-clamp-2">{item.title}</p>
              </button>
            );
          })}
        </div>

        {/* Result Panel */}
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-4 rounded-xl border ${
            active.valid
              ? 'bg-[#F2F5E1]/60 dark:bg-[#14251C] border-[#D4E49C] dark:border-[#8F9919]/40'
              : 'bg-rose-50/80 dark:bg-rose-950/25 border-rose-300 dark:border-rose-700/40'
          }`}
        >
          <div className="flex items-center gap-2 mb-1.5">
            {active.valid ? (
              <CheckCircle2 className="w-5 h-5 text-[#1497A6] dark:text-[#4AD7E8]" />
            ) : (
              <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400" />
            )}
            <p className="text-sm font-bold text-[#24323D] dark:text-[#EDF4F6]">{active.ruling}</p>
          </div>
          <p className="font-matn text-base text-[#4E5D6C] dark:text-[#C4D5DC]">
            <strong className="font-tajawal text-[#8F9919] dark:text-[#C5D142]">التعليل: </strong>
            {active.rationale}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
