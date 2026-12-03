import { useState } from 'react';
import { motion } from 'motion/react';
import { Compass, ShieldAlert, HeartPulse, Baby } from 'lucide-react';
import { toArabicDigits } from '../../utils/arabicText';

type ExcuseTier = 'wajib' | 'sunnah' | 'mubah';

export function TravelExcusesMotion() {
  const [tier, setTier] = useState<ExcuseTier>('sunnah');
  const [travelKm, setTravelKm] = useState(85);
  const [leftHouses, setLeftHouses] = useState(true);
  const [pregnancyReason, setPregnancyReason] = useState<'self' | 'child'>('child');

  const canBreakForTravel = travelKm >= 82 && leftHouses;

  return (
    <div className="rounded-2xl border border-[#8CD8E3]/60 dark:border-[#38C6D6]/25 bg-white dark:bg-[#112028] overflow-hidden shadow-sm">
      <div className="px-5 py-3.5 bg-[#E5F6F8] dark:bg-[#152B34] border-b border-[#8CD8E3]/50 dark:border-[#38C6D6]/20">
        <p className="text-xs font-bold text-[#1497A6] dark:text-[#4AD7E8]">موشن جرافيك تفاعلي · ص ٢٩–٣٣ · الشرائح ٧٥–١٠٧</p>
        <h3 className="text-base font-bold text-[#24323D] dark:text-[#EDF4F6]">
          محاكي درجات الفطر في رمضان ومسافة السفر (٨٢ كم) والحامل والمرضع
        </h3>
      </div>

      <div className="p-5 space-y-4">
        {/* 3 Tier Selector */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { id: 'wajib', label: 'موجبات الفطر', sub: 'يجب الفطر', icon: ShieldAlert },
            { id: 'sunnah', label: 'يسنّ الفطر', sub: 'السفر والمرض', icon: Compass },
            { id: 'mubah', label: 'يباح الفطر', sub: 'الحاضر المسافر والحامل', icon: Baby },
          ].map((item) => {
            const Icon = item.icon;
            const active = tier === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTier(item.id as ExcuseTier)}
                className={`p-3 rounded-xl border text-right transition-all cursor-pointer ${
                  active
                    ? 'bg-[#1497A6] text-white border-[#0E7986] shadow-sm'
                    : 'bg-[#F6FAFB] dark:bg-[#0D1A21] text-[#3B4A59] dark:text-[#B5C6CE] border-[#DCE7EC] dark:border-[#1E3540] hover:border-[#8CD8E3]'
                }`}
              >
                <div className="flex items-center gap-1.5 mb-0.5">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="text-xs font-bold">{item.label}</span>
                </div>
                <span className={`text-[11px] ${active ? 'text-[#E5F6F8]' : 'text-[#6A7B87] dark:text-[#8DA5B0]'}`}>
                  {item.sub}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tier 1: Wajib */}
        {tier === 'wajib' && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3"
          >
            {[
              { title: '١. الحيض', desc: 'يجب الفطر وتقضي الصوم دون الصلاة.' },
              { title: '٢. النفاس', desc: 'تترك الصوم والصلاة حتى الطهر أو تمام ٤٠ يومًا وتقضي الصوم.' },
              { title: '٣. الضرورة', desc: 'إنقاذ معصوم من مهلكة (غريق أو حريق)؛ لتدارك الصوم بالقضاء.' },
            ].map((card) => (
              <div
                key={card.title}
                className="p-3.5 rounded-xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800/40"
              >
                <p className="text-sm font-bold text-rose-800 dark:text-rose-200 mb-1">{card.title}</p>
                <p className="font-matn text-sm text-[#3B4A59] dark:text-[#D1DFE5]">{card.desc}</p>
              </div>
            ))}
          </motion.div>
        )}

        {/* Tier 2: Sunnah (Interactive 82km Travel Simulator + Sickness) */}
        {tier === 'sunnah' && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="p-4 rounded-xl bg-[#F6FAFB] dark:bg-[#0D1A21] border border-[#8CD8E3]/50 dark:border-[#38C6D6]/25 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#1497A6] dark:text-[#4AD7E8]">
                  محاكي مسافة القصر (٨٢ كم) ومفارقة البيوت (مسألة ١٧):
                </span>
                <span className="text-xs font-bold text-[#8F9919] dark:text-[#C5D142]">
                  المسافة المحددة: {toArabicDigits(travelKm)} كم
                </span>
              </div>

              <input
                type="range"
                min={20}
                max={160}
                step={2}
                value={travelKm}
                onChange={(e) => setTravelKm(Number(e.target.value))}
                aria-label="مسافة السفر بالكيلومتر"
                className="w-full accent-[#1497A6] cursor-pointer"
              />

              {/* Visual Road Track */}
              <div className="relative h-14 rounded-lg bg-[#E5F6F8]/60 dark:bg-[#142933] border border-[#8CD8E3]/40 overflow-hidden px-3 flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#4E5D6C] dark:text-[#B5C6CE] z-10">
                  بيوت القرية العامرة
                </span>
                <div className="absolute inset-x-24 top-1/2 -translate-y-1/2 h-1 bg-[#8CD8E3]/60 rounded" />
                <motion.div
                  animate={{ x: leftHouses ? -(Math.min(travelKm, 140) * 0.9) : 0 }}
                  transition={{ type: 'spring', stiffness: 180, damping: 20 }}
                  className="px-2.5 py-1 rounded-full bg-[#1497A6] text-white text-[11px] font-bold shadow z-10"
                >
                  المسافر ({toArabicDigits(travelKm)} كم)
                </motion.div>
                <span className="text-[11px] font-bold text-[#8F9919] dark:text-[#C5D142] z-10">حد القصر ٨٢ كم</span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#3B4A59] dark:text-[#CBD9DF] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={leftHouses}
                    onChange={(e) => setLeftHouses(e.target.checked)}
                    className="accent-[#1497A6] w-4 h-4 rounded"
                  />
                  <span>فارق بيوت قريته العامرة</span>
                </label>

                <span
                  className={`text-xs font-bold px-3 py-1 rounded-lg ${
                    canBreakForTravel
                      ? 'bg-[#E5F6F8] dark:bg-[#173844] text-[#0E7986] dark:text-[#4AD7E8]'
                      : 'bg-amber-50 dark:bg-amber-950/35 text-amber-800 dark:text-amber-300'
                  }`}
                >
                  {canBreakForTravel
                    ? 'يسن له الفطر (وإن صام أجزأه — مسألة ١٦)'
                    : !leftHouses
                    ? 'لا يفطر قبل مفارقة البيوت؛ لأنه قبله لا يسمى مسافرًا'
                    : 'المسافة أقل من ٨٢ كم — لا يُقصر ولا يُفطر للسفر'}
                </span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#F2F5E1]/70 dark:bg-[#17261C] border border-[#D4E49C] dark:border-[#8F9919]/35 flex items-start gap-2.5">
              <HeartPulse className="w-4 h-4 text-[#8F9919] dark:text-[#C5D142] mt-0.5 shrink-0" />
              <p className="font-matn text-sm text-[#24323D] dark:text-[#E2EDF0]">
                <strong className="font-tajawal text-[#747D12] dark:text-[#C5D142]">الثاني: المريض الذي يخاف الضرر: </strong>
                يسن له الفطر لقوله تعالى: ﴿فَمَنْ كَانَ مِنْكُمْ مَرِيضًا أَوْ عَلَى سَفَرٍ فَعِدَّةٌ مِنْ أَيَّامٍ أُخَرَ﴾.
              </p>
            </div>
          </motion.div>
        )}

        {/* Tier 3: Mubah (Pregnant & Nursing + Traveling during day) */}
        {tier === 'mubah' && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            <div className="p-3.5 rounded-xl bg-[#F6FAFB] dark:bg-[#0D1A21] border border-[#DCE7EC] dark:border-[#1E3540]">
              <p className="text-xs font-bold text-[#1497A6] dark:text-[#4AD7E8] mb-1">
                ١. حاضر سافر في أثناء النهار (مسألة ١٨)
              </p>
              <p className="font-matn text-sm text-[#24323D] dark:text-[#DCE8EC]">
                يباح له الفطر بعد مفارقة البيوت (حديث أبي بصرة الغفاري)، ولكن الأفضل عدم الفطر تغليبًا لحكم الحضر وخروجًا من الخلاف.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F2F5E1]/70 dark:bg-[#17261C] border border-[#D4E49C] dark:border-[#8F9919]/35 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold text-[#747D12] dark:text-[#C5D142]">
                  ٢ و ٣. تفصيل الحامل والمرضع (ص ٣٢–٣٣):
                </p>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setPregnancyReason('self')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                      pregnancyReason === 'self'
                        ? 'bg-[#1497A6] text-white'
                        : 'bg-white dark:bg-[#112028] text-[#4E5D6C] dark:text-[#B5C6CE]'
                    }`}
                  >
                    خوف على أنفسهما
                  </button>
                  <button
                    type="button"
                    onClick={() => setPregnancyReason('child')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                      pregnancyReason === 'child'
                        ? 'bg-[#8F9919] text-white'
                        : 'bg-white dark:bg-[#112028] text-[#4E5D6C] dark:text-[#B5C6CE]'
                    }`}
                  >
                    خوف على الولد فقط
                  </button>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-white dark:bg-[#112028] border border-[#D4E49C]/70 dark:border-[#8F9919]/30">
                {pregnancyReason === 'self' ? (
                  <p className="font-matn text-base text-[#24323D] dark:text-[#E2EDF0]">
                    <strong className="font-tajawal text-[#1497A6] dark:text-[#4AD7E8]">الحكم: </strong>
                    تفطران وتقضيان <strong className="font-tajawal">لا غير</strong> (بلا إطعام)، قال في الشرح: لا نعلم فيه خلافًا.
                  </p>
                ) : (
                  <p className="font-matn text-base text-[#24323D] dark:text-[#E2EDF0]">
                    <strong className="font-tajawal text-[#8F9919] dark:text-[#C5D142]">الحكم: </strong>
                    يجب عليهما <strong className="font-tajawal">القضاء</strong> (لأنهما تطيقانه) + يلزم وليّ الولد{' '}
                    <strong className="font-tajawal">إطعام مسكين عن كل يوم</strong>.
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
