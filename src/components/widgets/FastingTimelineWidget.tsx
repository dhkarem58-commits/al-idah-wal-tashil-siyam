import { useState } from 'react';
import { motion } from 'motion/react';
import { Moon, Sunrise, Sun, Sunset, Utensils, ShieldCheck } from 'lucide-react';

interface TimeStage {
  id: string;
  label: string;
  shortLabel: string;
  timeHint: string;
  ruling: string;
  rulingTone: 'emerald' | 'gold' | 'crimson';
  description: string;
  evidence: string;
  skyTop: string;
  skyBottom: string;
  sunX: number;
  sunY: number;
  showStars: boolean;
  beamMode: 'none' | 'vertical' | 'horizontal' | 'day' | 'dusk';
}

const STAGES: TimeStage[] = [
  {
    id: 'suhoor',
    label: 'وقت السحور وتبييت النية',
    shortLabel: 'السحور',
    timeHint: 'آخر الليل',
    ruling: 'يُباح الأكل ويُسن تأخير السحور',
    rulingTone: 'emerald',
    description:
      'يُباح للصائم الأكل والشرب والجماع حتى طلوع الفجر الثاني، ويُسن تأخير السحور إلى قبيل الفجر، وتكفي نية السحور للتقوي على الصوم.',
    evidence: '«لا تزال أمتي بخير ما أخروا السحور وعجلوا الفطر» — رواه أحمد',
    skyTop: '#071412',
    skyBottom: '#0E2D26',
    sunX: 84,
    sunY: 88,
    showStars: true,
    beamMode: 'none',
  },
  {
    id: 'false-dawn',
    label: 'أذان بلال والفجر المستطيل (الكاذب)',
    shortLabel: 'الفجر الكاذب',
    timeHint: 'قبيل الفجر الثاني',
    ruling: 'لا يمنع من السحور ولا يبدأ به الإمساك',
    rulingTone: 'gold',
    description:
      'بياض يرتفع عمودياً في السماء كذنب السرحان ثم يعقبه ظلام؛ لا تتعلق به أحكام الصوم ولا صلاة الفجر، ولا يمنع من مواصلة السحور.',
    evidence: '«لا يمنعنكم من سحوركم أذان بلال، ولا الفجر المستطيل» — حديث حسن',
    skyTop: '#0A1E1B',
    skyBottom: '#193C34',
    sunX: 76,
    sunY: 80,
    showStars: true,
    beamMode: 'vertical',
  },
  {
    id: 'true-dawn',
    label: 'طلوع الفجر الثاني (المستطير الصادق)',
    shortLabel: 'الفجر الصادق',
    timeHint: 'بداية وقت الإمساك',
    ruling: 'يجب الإمساك فوراً عن جميع المفطرات',
    rulingTone: 'crimson',
    description:
      'بياض مستطير ينتشر عرضاً في الأفق الشرقي ويزداد نوراً؛ به يتبين الخيط الأبيض من الخيط الأسود ويبدأ فرض الصوم.',
    evidence: '﴿حَتَّى يَتَبَيَّنَ لَكُمُ الْخَيْطُ الْأَبْيَضُ مِنَ الْخَيْطِ الْأَسْوَدِ مِنَ الْفَجْرِ﴾ [البقرة: 187]',
    skyTop: '#163D36',
    skyBottom: '#C99549',
    sunX: 65,
    sunY: 66,
    showStars: false,
    beamMode: 'horizontal',
  },
  {
    id: 'daytime',
    label: 'نهار الصيام والإمساك الشرعي',
    shortLabel: 'نهار الصوم',
    timeHint: 'من الفجر إلى الغروب',
    ruling: 'فرض الإمساك عن الأكل والشرب والجماع',
    rulingTone: 'crimson',
    description:
      'يمسك الصائم تعبداً لله عن المفطرات جميع النهار مع الإكثار من تلاوة القرآن والذكر والصدقة وحفظ اللسان.',
    evidence: '﴿ثُمَّ أَتِمُّوا الصِّيَامَ إِلَى اللَّيْلِ﴾ [البقرة: 187]',
    skyTop: '#1E6151',
    skyBottom: '#E6D6B5',
    sunX: 50,
    sunY: 26,
    showStars: false,
    beamMode: 'day',
  },
  {
    id: 'sunset',
    label: 'غروب الشمس وإقبال الليل',
    shortLabel: 'الغروب والفطر',
    timeHint: 'نهاية الصوم',
    ruling: 'أفطر الصائم ويُسن تعجيل الفطر',
    rulingTone: 'emerald',
    description:
      'متى غاب قرص الشمس وأقبل الليل من المشرق وأدبر النهار من المغرب حلّ الفطر، ويُسن تعجيله على رطب فتمر فماء مع الدعاء المأثور.',
    evidence: '«إذا أقبل الليل من ها هنا، وأدبر النهار من ها هنا، وغربت الشمس؛ أفطر الصائم» — متفق عليه',
    skyTop: '#1A2D34',
    skyBottom: '#C8783A',
    sunX: 18,
    sunY: 74,
    showStars: true,
    beamMode: 'dusk',
  },
];

export function FastingTimelineWidget() {
  const [activeIndex, setActiveIndex] = useState(2);
  const stage = STAGES[activeIndex];

  const toneStyles = {
    emerald:
      'bg-[#E5F6F8] text-[#1497A6] border-[#1497A6]/20 dark:bg-[#1497A6]/30 dark:text-[#4AD7E8] dark:border-[#00A5B8]/35',
    gold: 'bg-amber-50 text-[#8F6516] border-[#8F9919]/30 dark:bg-[#8F9919]/20 dark:text-[#F0CB73] dark:border-[#38C6D6]/35',
    crimson:
      'bg-rose-50 text-rose-900 border-rose-300/60 dark:bg-rose-950/50 dark:text-rose-200 dark:border-rose-700/50',
  };

  const getStageIcon = (idx: number) => {
    if (idx === 0) return <Utensils className="w-4 h-4" />;
    if (idx === 1) return <Moon className="w-4 h-4" />;
    if (idx === 2) return <Sunrise className="w-4 h-4" />;
    if (idx === 3) return <Sun className="w-4 h-4" />;
    return <Sunset className="w-4 h-4" />;
  };

  return (
    <div className="rounded-2xl border border-[#1497A6]/15 dark:border-[#38C6D6]/20 bg-white dark:bg-[#112028] overflow-hidden shadow-sm">
      <div className="px-5 py-4 border-b border-[#1497A6]/10 dark:border-[#38C6D6]/15 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium tracking-wide text-[#8F9919] dark:text-[#38C6D6]">
            مخطط تفاعلي — التوقيت الشرعي للصوم
          </p>
          <h4 className="text-lg font-bold text-[#24323D] dark:text-[#EDF4F6] mt-0.5">
            محاكي الأفق: من السحور والفجرين إلى غروب الشمس
          </h4>
        </div>
        <span className="text-xs text-[#5E6B76] dark:text-[#9CB4BE]">
          حرّك المؤشر أو اختر المرحلة لمعاينة الأفق والحكم
        </span>
      </div>

      {/* Live Animated Horizon SVG */}
      <div className="relative h-56 sm:h-64 w-full overflow-hidden">
        <svg viewBox="0 0 800 260" className="w-full h-full block" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="fastingSkyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={stage.skyTop} />
              <stop offset="100%" stopColor={stage.skyBottom} />
            </linearGradient>
            <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF5D6" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#38C6D6" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#38C6D6" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="verticalBeam" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#FFF3CE" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#FFF3CE" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="horizontalBeam" x1="0" y1="0.5" x2="1" y2="0.5">
              <stop offset="0%" stopColor="#FFF2C6" stopOpacity="0" />
              <stop offset="50%" stopColor="#FFF2C6" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#FFF2C6" stopOpacity="0" />
            </linearGradient>
          </defs>

          <rect width="800" height="260" fill="url(#fastingSkyGrad)" className="transition-all duration-700" />

          {/* Stars */}
          {stage.showStars && (
            <g fill="#F8EBC8" opacity="0.75">
              <circle cx="95" cy="42" r="1.5" />
              <circle cx="170" cy="70" r="1.1" />
              <circle cx="245" cy="34" r="1.8" />
              <circle cx="330" cy="58" r="1.2" />
              <circle cx="460" cy="36" r="1.6" />
              <circle cx="565" cy="64" r="1.2" />
              <circle cx="670" cy="40" r="1.7" />
              <circle cx="725" cy="82" r="1.1" />
            </g>
          )}

          {/* False Dawn: Vertical Pillar (المستطيل) */}
          {stage.beamMode === 'vertical' && (
            <motion.polygon
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              points="570,210 615,210 602,65 583,65"
              fill="url(#verticalBeam)"
            />
          )}

          {/* True Dawn: Horizontal Spread (المستطير) */}
          {stage.beamMode === 'horizontal' && (
            <motion.rect
              initial={{ opacity: 0, scaleX: 0.4 }}
              animate={{ opacity: 1, scaleX: 1 }}
              x="60"
              y="165"
              width="680"
              height="42"
              rx="20"
              fill="url(#horizontalBeam)"
            />
          )}

          {/* Sun / Celestial Arc */}
          <motion.g
            animate={{ x: (stage.sunX / 100) * 800, y: (stage.sunY / 100) * 230 }}
            transition={{ type: 'spring', stiffness: 75, damping: 16 }}
          >
            <circle r="48" fill="url(#sunGlow)" />
            <circle r="16" fill={activeIndex <= 1 ? '#F6E6B4' : '#FFF4CC'} />
          </motion.g>

          {/* Distant Desert Horizon & Mosque Silhouette */}
          <path
            d="M0,215 Q160,185 320,208 T640,202 T800,210 L800,260 L0,260 Z"
            fill="#0A1E19"
            opacity="0.72"
          />
          <path
            d="M0,228 Q210,208 420,224 T800,220 L800,260 L0,260 Z"
            fill="#06120F"
          />
          {/* Subtle Mosque Dome & Minaret */}
          <g fill="#06120F" transform="translate(360, 178)">
            <path d="M22,42 Q40,12 58,42 Z" />
            <rect x="18" y="40" width="44" height="16" />
            <rect x="6" y="18" width="6" height="38" />
            <polygon points="9,8 5,18 13,18" />
            <rect x="68" y="24" width="5" height="32" />
            <polygon points="70.5,15 67,24 74,24" />
          </g>
        </svg>

        {/* Top-right stage status label inside visual */}
        <div className="absolute top-3 right-3 bg-[#0B161B]/75 backdrop-blur-sm text-[#EDF4F6] px-3 py-1.5 rounded-lg text-xs border border-[#38C6D6]/30 flex items-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-[#38C6D6]" />
          <span>{stage.timeHint}</span>
        </div>
      </div>

      {/* Controls & Slider */}
      <div className="p-5 space-y-5">
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-[#5E6B76] dark:text-[#9CB4BE]">
            <label htmlFor="fasting-stage-range" className="font-medium text-[#24323D] dark:text-[#EDF4F6]">
              المرحلة الزمنية: {stage.shortLabel} ({activeIndex + 1} / {STAGES.length})
            </label>
            <span>السحور ← الغروب</span>
          </div>
          <input
            id="fasting-stage-range"
            type="range"
            min={0}
            max={STAGES.length - 1}
            step={1}
            value={activeIndex}
            onChange={(e) => setActiveIndex(Number(e.target.value))}
            className="w-full accent-[#1497A6] dark:accent-[#38C6D6] cursor-pointer h-2 rounded-lg"
          />
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {STAGES.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-medium transition-all border cursor-pointer ${
                    active
                      ? 'bg-[#1497A6] text-white border-[#1497A6] dark:bg-[#38C6D6] dark:text-[#0B161B] dark:border-[#38C6D6] shadow-sm'
                      : 'bg-[#F3F7F9] text-[#24323D] border-[#1497A6]/15 hover:border-[#1497A6]/40 dark:bg-[#182C36] dark:text-[#EDF4F6] dark:border-[#38C6D6]/15'
                  }`}
                >
                  {getStageIcon(idx)}
                  <span className="truncate">{item.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Details */}
        <motion.div
          key={stage.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="rounded-xl p-4 bg-[#F3F7F9] dark:bg-[#182C36]/70 border border-[#1497A6]/10 dark:border-[#38C6D6]/15 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h5 className="font-bold text-base text-[#24323D] dark:text-[#EDF4F6]">{stage.label}</h5>
            <span className={`px-3 py-1 rounded-lg text-xs font-semibold border ${toneStyles[stage.rulingTone]}`}>
              {stage.ruling}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-[#38443F] dark:text-[#D5DFDA]">{stage.description}</p>
          <div className="pt-2 border-t border-[#1497A6]/10 dark:border-[#38C6D6]/15">
            <p className="scripture-verse text-base text-[#1497A6] dark:text-[#38C6D6]">{stage.evidence}</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
