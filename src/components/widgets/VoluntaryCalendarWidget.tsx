import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, AlertTriangle, Ban, MoonStar } from 'lucide-react';

type VoluntaryTab = 'mustahab' | 'makruh' | 'haram';

interface VoluntaryItem {
  title: string;
  timing: string;
  rewardOrReason: string;
  ref: string;
}

const DATA: Record<VoluntaryTab, VoluntaryItem[]> = {
  mustahab: [
    {
      title: 'صيام داود عليه السلام',
      timing: 'يوم ويوم (أفضل صوم التطوع)',
      rewardOrReason: 'أحب الصيام إلى الله صيام داود: كان يصوم يوماً ويفطر يوماً (متفق عليه).',
      ref: 'مسألة 38',
    },
    {
      title: 'الأيام البيض من كل شهر هجري',
      timing: '13 و 14 و 15 من كل شهر قمري',
      rewardOrReason: 'وصية النبي ﷺ لأبي هريرة وأبي ذر؛ صيام ثلاثة أيام من كل شهر كصيام الدهر.',
      ref: 'الشرائح 160 – 161',
    },
    {
      title: 'يوما الاثنين والخميس',
      timing: 'أسبوعياً',
      rewardOrReason: 'تُعرض فيهما الأعمال على الله؛ «فأحب أن يُعرض عملي وأنا صائم».',
      ref: 'الشريحة 162',
    },
    {
      title: 'ستة أيام من شوال',
      timing: 'بعد عيد الفطر في شوال',
      rewardOrReason: '«من صام رمضان ثم أتبعه ستاً من شوال كان كصيام الدهر» (حديث أبي أيوب).',
      ref: 'الشريحة 163',
    },
    {
      title: 'شهر الله المحرم وآكده عاشوراء',
      timing: 'المحرّم خصوصاً اليوم العاشر',
      rewardOrReason: 'أفضل الصيام بعد رمضان شهر الله المحرم، ويوم عاشوراء كفارة سنة.',
      ref: 'مسألة 39',
    },
    {
      title: 'عشر ذي الحجة (عرفة والتروية)',
      timing: 'الأيام التسعة الأولى من ذي الحجة',
      rewardOrReason: 'آكدها يوم عرفة (كفارة سنتين لغير الحاج)، ويليه يوم التروية (الثامن من ذي الحجة).',
      ref: 'مسألتان 40 و 41',
    },
  ],
  makruh: [
    {
      title: 'إفراد شهر رجب بالصوم',
      timing: 'صوم رجب كاملاً منفرداً',
      rewardOrReason: 'يُكره تعظيماً له كأهل الجاهلية كما ثبت عن عمر وابن عمر رضي الله عنهما.',
      ref: 'الشريحة 171',
    },
    {
      title: 'إفراد يوم الجمعة بالصوم',
      timing: 'يوم الجمعة وحده',
      rewardOrReason: 'يُكره إفراده إلا أن يصوم يوماً قبله أو يوماً بعده.',
      ref: 'الشريحة 172',
    },
    {
      title: 'إفراد يوم السبت بالصوم',
      timing: 'يوم السبت وحده',
      rewardOrReason: 'فيه رأيان: الأول يُكره لحديث الترمذي، والثاني لا يُكره واختاره الشيخ تقي الدين.',
      ref: 'مسألة 42',
    },
    {
      title: 'صوم يوم الشك تطوعاً',
      timing: '30 شعبان بلا غيم',
      rewardOrReason: 'يُكره صومه تطوعاً احتياطاً لرمضان؛ لأثر عمار بن ياسر رضي الله عنه.',
      ref: 'الشريحة 174',
    },
  ],
  haram: [
    {
      title: 'يوم عيد الفطر',
      timing: 'الأول من شوال',
      rewardOrReason: 'يحرم صومه إجماعاً لأنه يوم ضيافة وفرح بطاعة الله.',
      ref: 'الشريحة 176',
    },
    {
      title: 'يوم عيد الأضحى',
      timing: 'العاشر من ذي الحجة',
      rewardOrReason: 'يحرم صومه إجماعاً.',
      ref: 'الشريحة 176',
    },
    {
      title: 'أيام التشريق الثلاثة',
      timing: '11 و 12 و 13 من ذي الحجة',
      rewardOrReason: '«أيام منى أيام أكل وشرب» وسُميت لتشريق لحوم الأضاحي؛ ويُستثنى المتمتع العادم للهدي (مسألة 43).',
      ref: 'الشرائح 177 – 178',
    },
  ],
};

export function VoluntaryCalendarWidget() {
  const [tab, setTab] = useState<VoluntaryTab>('mustahab');

  const lunarDays = Array.from({ length: 30 }, (_, i) => i + 1);

  const tabMeta: Record<VoluntaryTab, { label: string; icon: typeof Sparkles; activeCls: string; badgeCls: string }> = {
    mustahab: {
      label: 'المستحب (6 أوقات)',
      icon: Sparkles,
      activeCls: 'bg-[#1497A6] text-white border-[#1497A6] dark:bg-[#00A5B8] dark:text-[#0B161B] dark:border-[#00A5B8]',
      badgeCls: 'bg-[#E5F6F8] text-[#1497A6] border-[#1497A6]/20 dark:bg-[#1497A6]/35 dark:text-[#4AD7E8]',
    },
    makruh: {
      label: 'المكروه (4 أوقات)',
      icon: AlertTriangle,
      activeCls: 'bg-[#8F9919] text-white border-[#8F9919] dark:bg-[#38C6D6] dark:text-[#0B161B] dark:border-[#38C6D6]',
      badgeCls: 'bg-amber-50 text-[#8F6516] border-[#8F9919]/30 dark:bg-[#8F9919]/20 dark:text-[#F0CB73]',
    },
    haram: {
      label: 'المحرم (3 أوقات)',
      icon: Ban,
      activeCls: 'bg-rose-800 text-white border-rose-800 dark:bg-rose-500 dark:text-white dark:border-rose-500',
      badgeCls: 'bg-rose-50 text-rose-900 border-rose-200 dark:bg-rose-950/60 dark:text-rose-200',
    },
  };

  return (
    <div className="rounded-2xl border border-[#1497A6]/15 dark:border-[#38C6D6]/20 bg-white dark:bg-[#112028] overflow-hidden shadow-sm">
      <div className="px-5 py-4 border-b border-[#1497A6]/10 dark:border-[#38C6D6]/15 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#8F9919] dark:text-[#38C6D6]">
            التقويم التفاعلي لصوم التطوع — المسائل 38 – 43
          </p>
          <h4 className="text-lg font-bold text-[#24323D] dark:text-[#EDF4F6] mt-0.5">
            تصنيف أزمنة الصوم في العام الهجري (المستحب • المكروه • المحرم)
          </h4>
        </div>
      </div>

      <div className="p-5 space-y-5">
        {/* Category Switcher */}
        <div className="flex flex-wrap gap-2">
          {(Object.keys(tabMeta) as VoluntaryTab[]).map((key) => {
            const Icon = tabMeta[key].icon;
            const active = tab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer flex items-center gap-2 ${
                  active
                    ? tabMeta[key].activeCls
                    : 'bg-[#F3F7F9] text-[#24323D] border-[#1497A6]/15 hover:border-[#1497A6]/40 dark:bg-[#182C36] dark:text-[#EDF4F6] dark:border-[#38C6D6]/15'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tabMeta[key].label}</span>
              </button>
            );
          })}
        </div>

        {/* Visual Lunar Month Strip for Days 13-15 (when viewing mustahab) */}
        {tab === 'mustahab' && (
          <div className="p-4 rounded-xl bg-[#F3F7F9] dark:bg-[#182C36]/75 border border-[#1497A6]/12 dark:border-[#38C6D6]/15">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-xs font-semibold text-[#1497A6] dark:text-[#38C6D6] flex items-center gap-1.5">
                <MoonStar className="w-4 h-4" />
                خريطة الشهر القمري — إبراز الأيام البيض (13، 14، 15)
              </span>
              <span className="text-[11px] text-[#5E6B76] dark:text-[#9CB4BE]">اكتمال البدر</span>
            </div>
            <div className="grid grid-cols-10 sm:grid-cols-15 gap-1.5">
              {lunarDays.map((day) => {
                const isWhiteDay = day === 13 || day === 14 || day === 15;
                return (
                  <div
                    key={day}
                    className={`h-8 rounded-lg flex items-center justify-center text-xs font-semibold transition-all ${
                      isWhiteDay
                        ? 'bg-[#1497A6] text-white dark:bg-[#38C6D6] dark:text-[#0B161B] ring-2 ring-[#8F9919]/50 shadow-sm'
                        : 'bg-white text-[#5E6B76] border border-[#1497A6]/10 dark:bg-[#112028] dark:text-[#9CB4BE] dark:border-[#38C6D6]/10'
                    }`}
                  >
                    {day}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Items Grid */}
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-3"
        >
          {DATA[tab].map((item) => (
            <div
              key={item.title}
              className="p-4 rounded-xl bg-[#F3F7F9] dark:bg-[#182C36]/65 border border-[#1497A6]/10 dark:border-[#38C6D6]/15 flex flex-col justify-between gap-2"
            >
              <div className="flex items-start justify-between gap-2">
                <h5 className="text-sm font-bold text-[#24323D] dark:text-[#EDF4F6]">{item.title}</h5>
                <span className={`shrink-0 px-2.5 py-0.5 rounded-md text-[11px] font-semibold border ${tabMeta[tab].badgeCls}`}>
                  {item.timing}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[#38443F] dark:text-[#D5DFDA]">{item.rewardOrReason}</p>
              <div className="text-[11px] text-[#5E6B76] dark:text-[#9CB4BE] font-medium">{item.ref}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
