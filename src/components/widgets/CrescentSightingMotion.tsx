import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cloud, Moon, Users, Scale } from 'lucide-react';

type SkyState = 'clear-seen' | 'clear-30' | 'cloudy-ghaym';
type WitnessCase = 'ramadan-entry' | 'shawwal-exit' | 'issue-5';

export function CrescentSightingMotion() {
  const [sky, setSky] = useState<SkyState>('cloudy-ghaym');
  const [opinionIdx, setOpinionIdx] = useState(0);
  const [witnessCase, setWitnessCase] = useState<WitnessCase>('ramadan-entry');

  const opinions = [
    {
      title: 'الرأي الأول (المذهب)',
      ruling: 'يجب صوم اليوم التالي احتياطًا بنية رمضان.',
      detail: 'لحديث ابن عمر: «فإن غُمَّ عليكم فاقدروا له» أي ضيّقوا له العدة (احسبوا شعبان ٢٩ يومًا)، وعليه عمل ابن عمر وجماعة من الصحابة.',
    },
    {
      title: 'الرأي الثاني (اختيار الشيخ وابن القيم)',
      ruling: 'يباح الصوم احتياطًا ولا يجب؛ فمن شاء صام ومن شاء أفطر.',
      detail: 'نص عليه شيخ الإسلام تقي الدين وابن القيم؛ لأن ما نُقل عن الصحابة يدل على الاستحباب لا الوجوب، لعدم أمرهم به.',
    },
    {
      title: 'الرأي الثالث (متابعة الإمام)',
      ruling: 'الناس تبع الإمام؛ إن صام وأمر بصيامه صاموا، وإن أفطر أفطروا.',
      detail: 'لحديث: «صومكم يوم تصومون، وأضحاكم يوم تضحون» كما تعلن في أيامنا لجان تحري الهلال.',
    },
  ];

  return (
    <div className="rounded-2xl border border-[#8CD8E3]/60 dark:border-[#38C6D6]/25 bg-white dark:bg-[#112028] overflow-hidden shadow-sm">
      <div className="px-5 py-3.5 bg-[#E5F6F8] dark:bg-[#152B34] border-b border-[#8CD8E3]/50 dark:border-[#38C6D6]/20">
        <p className="text-xs font-bold text-[#1497A6] dark:text-[#4AD7E8]">موشن جرافيك تفاعلي · ص ١٢–١٨ · الشرائح ٧–٢٨</p>
        <h3 className="text-base font-bold text-[#24323D] dark:text-[#EDF4F6]">
          محاكي ترائي هلال رمضان ويوم الغيم وأحكام الشهادة
        </h3>
      </div>

      <div className="p-5 space-y-5">
        {/* Sky Interactive Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-6 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'clear-seen', label: 'رؤية الهلال' },
                { id: 'clear-30', label: 'إكمال شعبان ٣٠' },
                { id: 'cloudy-ghaym', label: 'ليلة الغيم والقتر' },
              ].map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setSky(btn.id as SkyState)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    sky === btn.id
                      ? 'bg-[#1497A6] text-white'
                      : 'bg-[#F3F7F9] dark:bg-[#182C36] text-[#4E5D6C] dark:text-[#B7C9D1] hover:bg-[#E5F6F8]'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            {/* Animated SVG Horizon */}
            <div className="relative h-48 rounded-xl overflow-hidden border border-[#8CD8E3]/40 bg-gradient-to-b from-[#0E2433] via-[#173B4E] to-[#276075]">
              {/* Subtle Stars */}
              {[
                { x: '15%', y: '18%' },
                { x: '35%', y: '12%' },
                { x: '72%', y: '22%' },
                { x: '84%', y: '14%' },
                { x: '52%', y: '28%' },
              ].map((st, idx) => (
                <motion.div
                  key={idx}
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ repeat: Infinity, duration: 2.2 + idx * 0.4 }}
                  style={{ left: st.x, top: st.y }}
                  className="absolute w-1 h-1 rounded-full bg-white"
                />
              ))}

              {/* Crescent Moon */}
              <motion.div
                animate={{
                  opacity: sky === 'clear-seen' ? 1 : sky === 'cloudy-ghaym' ? 0.32 : 0.08,
                  y: sky === 'clear-seen' ? 0 : 14,
                  scale: sky === 'clear-seen' ? 1.08 : 0.9,
                }}
                transition={{ duration: 0.6 }}
                className="absolute top-10 left-1/2 -translate-x-1/2"
              >
                <svg width="70" height="70" viewBox="0 0 70 70">
                  <path
                    d="M42 12 A22 22 0 1 0 56 50 A18 18 0 1 1 42 12 Z"
                    fill="#F4E69D"
                    stroke="#FFF7D6"
                    strokeWidth="1.2"
                  />
                </svg>
              </motion.div>

              {/* Animated Clouds for Ghaym */}
              <AnimatePresence>
                {sky === 'cloudy-ghaym' && (
                  <>
                    <motion.div
                      initial={{ x: -60, opacity: 0 }}
                      animate={{ x: [0, 16, 0], opacity: 0.92 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute top-12 left-1/2 -translate-x-1/2 text-[#C8DDE4]"
                    >
                      <Cloud className="w-24 h-24 fill-[#9EBAC4]/80 text-[#E4F2F6]" />
                    </motion.div>
                    <motion.div
                      initial={{ x: 50, opacity: 0 }}
                      animate={{ x: [12, -12, 12], opacity: 0.78 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute top-16 left-1/3 text-[#B7CFD8]"
                    >
                      <Cloud className="w-16 h-16 fill-[#7FA2B0]/85 text-[#D8ECF2]" />
                    </motion.div>
                  </>
                )}
              </AnimatePresence>

              {/* Horizon Silhouette */}
              <div className="absolute bottom-0 inset-x-0 h-10 bg-gradient-to-t from-[#091821] to-transparent flex items-end justify-between px-4 pb-2 text-[11px] font-bold text-[#C6EDF2]">
                <span>غروب ٢٩ شعبان</span>
                <span>
                  {sky === 'clear-seen'
                    ? 'ثبت الهلال — غدًا رمضان'
                    : sky === 'clear-30'
                    ? 'سماء صافية بلا هلال — يُكمل شعبان ٣٠'
                    : 'حال غيم أو قتر دون الرؤية'}
                </span>
              </div>
            </div>
          </div>

          {/* Right Panel: Ruling & 3 Opinions for Ghaym */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-3">
            {sky === 'clear-seen' && (
              <div className="p-4 rounded-xl bg-[#E5F6F8]/70 dark:bg-[#142D37] border border-[#8CD8E3] dark:border-[#38C6D6]/30 space-y-2">
                <p className="text-sm font-bold text-[#1497A6] dark:text-[#4AD7E8] flex items-center gap-1.5">
                  <Moon className="w-4 h-4" />
                  <span>الأمر الأول: ثبوت رؤية هلال رمضان</span>
                </p>
                <p className="font-matn text-base text-[#24323D] dark:text-[#E5F0F3]">
                  يجب صوم رمضان وتثبت صلاة التراويح تلك الليلة، وتثبت بقية الأحكام تبعًا للصيام (مسألة ٣).
                </p>
                <p className="font-quran text-base text-[#0D7E8C] dark:text-[#4AD7E8]">
                  ﴿فَمَنْ شَهِدَ مِنْكُمُ الشَّهْرَ فَلْيَصُمْهُ﴾ [البقرة: ١٨٥]
                </p>
              </div>
            )}

            {sky === 'clear-30' && (
              <div className="p-4 rounded-xl bg-[#F2F5E1]/80 dark:bg-[#18291E] border border-[#D4E49C] dark:border-[#8F9919]/40 space-y-2">
                <p className="text-sm font-bold text-[#747D12] dark:text-[#C5D142]">
                  الأمر الثاني: إكمال شعبان ثلاثين يومًا
                </p>
                <p className="font-matn text-base text-[#24323D] dark:text-[#E5F0F3]">
                  إذا كانت السماء صافية ليلة الثلاثين ولم يُرَ الهلال؛ أُكمل شعبان ثلاثين يومًا، قال في الشرح: «لا نعلم فيه خلافًا».
                </p>
                <p className="text-xs text-[#5E6B76] dark:text-[#A3B8C2]">
                  تنبيه: صوم يوم الثلاثين تطوعًا بلا غيم هو يوم الشك المكروه (ص ٥٥).
                </p>
              </div>
            )}

            {sky === 'cloudy-ghaym' && (
              <div className="space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#8F9919] dark:text-[#C5D142]">
                  <Scale className="w-3.5 h-3.5" />
                  <span>الآراء الثلاثة في ليلة الغيم والقتر (ص ١٢–١٥):</span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {opinions.map((op, i) => (
                    <button
                      key={op.title}
                      type="button"
                      onClick={() => setOpinionIdx(i)}
                      className={`px-2 py-1.5 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                        opinionIdx === i
                          ? 'bg-[#8F9919] text-white'
                          : 'bg-[#F2F5E1] dark:bg-[#1C2A1E] text-[#5C640F] dark:text-[#C5D142]'
                      }`}
                    >
                      الرأي {i === 0 ? 'الأول' : i === 1 ? 'الثاني' : 'الثالث'}
                    </button>
                  ))}
                </div>
                <motion.div
                  key={opinionIdx}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3.5 rounded-xl bg-[#F6FAFB] dark:bg-[#0D1A21] border border-[#8CD8E3]/50 dark:border-[#38C6D6]/25 space-y-1.5"
                >
                  <p className="text-xs font-bold text-[#1497A6] dark:text-[#4AD7E8]">{opinions[opinionIdx].title}</p>
                  <p className="text-sm font-bold text-[#24323D] dark:text-[#EDF4F6]">{opinions[opinionIdx].ruling}</p>
                  <p className="font-matn text-sm text-[#4E5D6C] dark:text-[#B5C6CE]">{opinions[opinionIdx].detail}</p>
                </motion.div>
              </div>
            )}

            {/* Witness Rules Mini Interactive Switcher */}
            <div className="p-3 rounded-xl bg-[#F3F7F9] dark:bg-[#0D1A21] border border-[#DCE6EA] dark:border-[#1E3540] space-y-2">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="text-xs font-bold text-[#4E5D6C] dark:text-[#B5C6CE] flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[#1497A6]" />
                  <span>نصاب الشهادة (مسائل ٣–٥):</span>
                </span>
                <div className="flex gap-1">
                  {[
                    { id: 'ramadan-entry', label: 'دخول رمضان' },
                    { id: 'shawwal-exit', label: 'خروج رمضان' },
                    { id: 'issue-5', label: 'مسألة ٥' },
                  ].map((w) => (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => setWitnessCase(w.id as WitnessCase)}
                      className={`px-2 py-1 rounded text-[11px] font-bold cursor-pointer ${
                        witnessCase === w.id
                          ? 'bg-[#1497A6] text-white'
                          : 'bg-white dark:bg-[#152832] text-[#4E5D6C] dark:text-[#A8BDC7]'
                      }`}
                    >
                      {w.label}
                    </button>
                  ))}
                </div>
              </div>
              <p className="font-matn text-sm text-[#24323D] dark:text-[#E2EDF0]">
                {witnessCase === 'ramadan-entry'
                  ? 'تثبت رؤية هلال رمضان بخبر مسلم واحد مكلف عدل ولو عبدًا أو أنثى (حديث الأعرابي وحديث ابن عمر).'
                  : witnessCase === 'shawwal-exit'
                  ? 'لا يقبل في هلال شوال وبقية الشهور إلا رجلان عدلان (مسألة ٤).'
                  : 'إذا دخل رمضان بشهادة واحد وصاموا ٣٠ يومًا ولم يروا هلال شوال: لم يفطروا احتياطًا للعبادة (مسألة ٥).'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
