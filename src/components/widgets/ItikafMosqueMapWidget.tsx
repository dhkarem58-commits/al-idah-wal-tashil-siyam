import { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, XCircle, Building2, Compass } from 'lucide-react';

interface MosqueZone {
  id: string;
  label: string;
  included: boolean;
  ruling: string;
  detail: string;
}

const ZONES: MosqueZone[] = [
  {
    id: 'interior',
    label: 'داخل المسجد (المُصلّى)',
    included: true,
    ruling: 'يدخل في المسجد قطعاً',
    detail: 'أصل موضع الاعتكاف ومحل إقامة الجماعة، وبه يصح الاعتكاف بلا خلاف.',
  },
  {
    id: 'roof',
    label: 'سطح المسجد وظهره',
    included: true,
    ruling: 'يدخل في مسمى المسجد',
    detail: 'يصح صعود المعتكف إلى سطح المسجد وظهره لأن هواء المسجد وسطحه له حكم المسجد.',
  },
  {
    id: 'walled-court',
    label: 'الساحة المحوطة بحائط وباب',
    included: true,
    ruling: 'تدخل في المسجد',
    detail: 'كرحبة جامع المهدي بالرصافة؛ ما دامت محوطة بحائط وباب متصل بالمسجد فهي منه.',
  },
  {
    id: 'open-court',
    label: 'الساحة غير المحوطة',
    included: false,
    ruling: 'لا تدخل في المسجد',
    detail: 'كرحبة جامع المنصور غير المحوطة؛ فلا يصح خروج المعتكف إليها لغير عذر.',
  },
  {
    id: 'minaret',
    label: 'المنارة (الداخلة أو بابها عليه)',
    included: true,
    ruling: 'تدخل في المسجد إن كانت داخلة أو بابها عليه',
    detail: 'أما إن كان باب المنارة خارج المسجد منفصلاً عنه فلا تدخل فيه.',
  },
  {
    id: 'expansion',
    label: 'الزيادات الملحقة بالمسجد',
    included: true,
    ruling: 'يصح فيها الاعتكاف (وفي مضاعفة الثواب قولان)',
    detail:
      'الزيادة المتصلة بالمسجد تأخذ حكمه؛ وفي مضاعفة الثواب فيها قولان: تدخل كالأصل (تقي الدين وابن رجب)، أو تختص بالأصل (ابن عقيل وابن الجوزي وابن مفلح).',
  },
];

type VowMosque = 'haram' | 'nabawi' | 'aqsa' | 'other';

const VOW_RULES: Record<VowMosque, { label: string; allowed: string[]; rule: string }> = {
  haram: {
    label: 'المسجد الحرام (مكة)',
    allowed: ['المسجد الحرام فقط'],
    rule: 'لا يجزئه الاعتكاف في غيره؛ لأنه أفضل المساجد مطلقاً.',
  },
  nabawi: {
    label: 'المسجد النبوي (المدينة)',
    allowed: ['المسجد النبوي', 'المسجد الحرام (أفضل منه)'],
    rule: 'يجزئه فيه وفي المسجد الحرام، ولا يجزئه في المسجد الأقصى ولا غيره.',
  },
  aqsa: {
    label: 'المسجد الأقصى (القدس)',
    allowed: ['المسجد الأقصى', 'المسجد النبوي', 'المسجد الحرام'],
    rule: 'يجزئه في المساجد الثلاثة جميعاً (لحديث جابر يوم الفتح حين أذن النبي ﷺ بالصلاة في المسجد الحرام لمن نذر في بيت المقدس).',
  },
  other: {
    label: 'مسجد آخر غير الثلاثة (مسألة 2)',
    allowed: ['أي مسجد تُقام فيه الجماعة'],
    rule: 'لا يتعيّن الاعتكاف في مسجد غير المساجد الثلاثة ولو بلا شدّ رحل؛ لحديث «لا تُشد الرحال إلا إلى ثلاثة مساجد».',
  },
};

export function ItikafMosqueMapWidget() {
  const [zoneId, setZoneId] = useState<string>('interior');
  const [vowMosque, setVowMosque] = useState<VowMosque>('nabawi');

  const activeZone = ZONES.find((z) => z.id === zoneId) ?? ZONES[0];
  const activeVow = VOW_RULES[vowMosque];

  return (
    <div className="rounded-2xl border border-[#1497A6]/15 dark:border-[#38C6D6]/20 bg-white dark:bg-[#112028] overflow-hidden shadow-sm">
      <div className="px-5 py-4 border-b border-[#1497A6]/10 dark:border-[#38C6D6]/15">
        <p className="text-xs font-medium text-[#8F9919] dark:text-[#38C6D6]">
          مخطط معماري وفقهي تفاعلي — كتاب الاعتكاف (الشرائح 193 – 203)
        </p>
        <h4 className="text-lg font-bold text-[#24323D] dark:text-[#EDF4F6] mt-0.5">
          حدود المسجد وتوابعه + أداة التحقق من نذر المساجد الثلاثة
        </h4>
      </div>

      <div className="p-5 space-y-6">
        {/* Interactive Mosque Cross-Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 rounded-xl bg-[#F3F7F9] dark:bg-[#0D1A21] border border-[#1497A6]/15 dark:border-[#38C6D6]/20 p-3">
            <svg viewBox="0 0 640 280" className="w-full h-auto" role="img" aria-label="مخطط أجزاء المسجد في الاعتكاف">
              {/* Open Unwalled Area (Outside) */}
              <g onClick={() => setZoneId('open-court')} className="cursor-pointer">
                <rect
                  x="16"
                  y="196"
                  width="115"
                  height="64"
                  rx="6"
                  fill={zoneId === 'open-court' ? '#9F1239' : '#E8E1D3'}
                  fillOpacity={zoneId === 'open-court' ? '0.22' : '0.6'}
                  stroke={zoneId === 'open-court' ? '#BE123C' : '#94A3B8'}
                  strokeDasharray="5 4"
                  strokeWidth="2"
                />
                <text x="73" y="232" textAnchor="middle" className="fill-current text-[12px] font-bold text-[#24323D] dark:text-[#EDF4F6]">
                  ساحة غير محوطة
                </text>
              </g>

              {/* Walled Courtyard */}
              <g onClick={() => setZoneId('walled-court')} className="cursor-pointer">
                <rect
                  x="145"
                  y="180"
                  width="120"
                  height="80"
                  rx="6"
                  fill={zoneId === 'walled-court' ? '#1497A6' : '#E5F6F8'}
                  fillOpacity={zoneId === 'walled-court' ? '0.28' : '0.7'}
                  stroke={zoneId === 'walled-court' ? '#1497A6' : '#00A5B8'}
                  strokeWidth="2.5"
                />
                <text x="205" y="224" textAnchor="middle" className="fill-current text-[12px] font-bold text-[#24323D] dark:text-[#EDF4F6]">
                  ساحة محوطة بباب
                </text>
              </g>

              {/* Roof */}
              <g onClick={() => setZoneId('roof')} className="cursor-pointer">
                <rect
                  x="275"
                  y="95"
                  width="175"
                  height="26"
                  rx="4"
                  fill={zoneId === 'roof' ? '#8F9919' : '#F2F5E1'}
                  fillOpacity={zoneId === 'roof' ? '0.42' : '0.85'}
                  stroke="#8F9919"
                  strokeWidth="2"
                />
                <path
                  d="M322,95 Q362,38 402,95 Z"
                  fill={zoneId === 'roof' ? '#8F9919' : '#1497A6'}
                  fillOpacity="0.22"
                  stroke="#8F9919"
                  strokeWidth="2"
                />
                <text x="362" y="112" textAnchor="middle" className="fill-current text-[11px] font-bold text-[#24323D] dark:text-[#EDF4F6]">
                  سطح المسجد وظهره
                </text>
              </g>

              {/* Main Sanctuary Interior */}
              <g onClick={() => setZoneId('interior')} className="cursor-pointer">
                <rect
                  x="275"
                  y="124"
                  width="175"
                  height="136"
                  rx="6"
                  fill={zoneId === 'interior' ? '#1497A6' : '#D2F0F4'}
                  fillOpacity={zoneId === 'interior' ? '0.32' : '0.65'}
                  stroke="#1497A6"
                  strokeWidth="2.5"
                />
                <text x="362" y="196" textAnchor="middle" className="fill-current text-[14px] font-bold text-[#24323D] dark:text-[#EDF4F6]">
                  داخل المسجد (الأصل)
                </text>
              </g>

              {/* Minaret */}
              <g onClick={() => setZoneId('minaret')} className="cursor-pointer">
                <rect
                  x="456"
                  y="54"
                  width="40"
                  height="206"
                  rx="4"
                  fill={zoneId === 'minaret' ? '#1497A6' : '#E8F3F5'}
                  fillOpacity={zoneId === 'minaret' ? '0.32' : '0.8'}
                  stroke="#1497A6"
                  strokeWidth="2"
                />
                <polygon points="476,22 458,54 494,54" fill="#8F9919" fillOpacity="0.55" />
                <text x="476" y="160" textAnchor="middle" className="fill-current text-[11px] font-bold text-[#24323D] dark:text-[#EDF4F6]">
                  المنارة
                </text>
              </g>

              {/* Expansion */}
              <g onClick={() => setZoneId('expansion')} className="cursor-pointer">
                <rect
                  x="505"
                  y="138"
                  width="118"
                  height="122"
                  rx="6"
                  fill={zoneId === 'expansion' ? '#8F9919' : '#F2F5E1'}
                  fillOpacity={zoneId === 'expansion' ? '0.32' : '0.75'}
                  stroke="#8F9919"
                  strokeWidth="2"
                />
                <text x="564" y="202" textAnchor="middle" className="fill-current text-[12px] font-bold text-[#24323D] dark:text-[#EDF4F6]">
                  الزيادات الملحقة
                </text>
              </g>
            </svg>

            <div className="flex flex-wrap gap-1.5 mt-3 justify-center">
              {ZONES.map((z) => (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => setZoneId(z.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer ${
                    zoneId === z.id
                      ? 'bg-[#1497A6] text-white border-[#1497A6] dark:bg-[#38C6D6] dark:text-[#0B161B] dark:border-[#38C6D6]'
                      : 'bg-white text-[#24323D] border-[#1497A6]/15 dark:bg-[#112028] dark:text-[#EDF4F6] dark:border-[#38C6D6]/15'
                  }`}
                >
                  {z.label}
                </button>
              ))}
            </div>
          </div>

          <motion.div
            key={activeZone.id}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-5 p-5 rounded-xl bg-[#F3F7F9] dark:bg-[#182C36] border border-[#1497A6]/12 dark:border-[#38C6D6]/20 space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5E6B76] dark:text-[#9CB4BE]">
                <Building2 className="w-4 h-4" />
                الجزء المحدد
              </span>
              {activeZone.included ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-[#E5F6F8] text-[#1497A6] border border-[#1497A6]/20 dark:bg-[#1497A6]/35 dark:text-[#4AD7E8]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  يدخل في المسجد
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-rose-50 text-rose-900 border border-rose-200 dark:bg-rose-950/60 dark:text-rose-200">
                  <XCircle className="w-3.5 h-3.5" />
                  لا يدخل
                </span>
              )}
            </div>
            <h5 className="text-base font-bold text-[#24323D] dark:text-[#EDF4F6]">{activeZone.label}</h5>
            <p className="text-sm font-semibold text-[#1497A6] dark:text-[#38C6D6]">{activeZone.ruling}</p>
            <p className="text-sm leading-relaxed text-[#38443F] dark:text-[#D5DFDA]">{activeZone.detail}</p>
          </motion.div>
        </div>

        {/* 3-Mosque Vow Checker */}
        <div className="pt-5 border-t border-[#1497A6]/10 dark:border-[#38C6D6]/15 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#24323D] dark:text-[#EDF4F6]">
            <Compass className="w-4 h-4 text-[#8F9919] dark:text-[#38C6D6]" />
            <span>اختبر حكم النذر في المساجد الثلاثة (المسألتان 2 و 3): لو نذرت الاعتكاف في...</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {(Object.keys(VOW_RULES) as VowMosque[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setVowMosque(key)}
                className={`p-3 rounded-xl text-xs font-semibold border text-center transition-all cursor-pointer ${
                  vowMosque === key
                    ? 'bg-[#1497A6] text-white border-[#1497A6] dark:bg-[#38C6D6] dark:text-[#0B161B] dark:border-[#38C6D6]'
                    : 'bg-[#F3F7F9] text-[#24323D] border-[#1497A6]/15 dark:bg-[#182C36] dark:text-[#EDF4F6] dark:border-[#38C6D6]/15'
                }`}
              >
                {VOW_RULES[key].label}
              </button>
            ))}
          </div>

          <motion.div
            key={vowMosque}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-xl bg-[#F3F7F9] dark:bg-[#182C36]/65 border border-[#1497A6]/10 dark:border-[#38C6D6]/15 space-y-2.5"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-[#5E6B76] dark:text-[#9CB4BE]">يجزئك الوفاء بالنذر في:</span>
              {activeVow.allowed.map((mosque) => (
                <span
                  key={mosque}
                  className="px-2.5 py-1 rounded-md text-xs font-bold bg-[#E5F6F8] text-[#1497A6] border border-[#1497A6]/20 dark:bg-[#1497A6]/40 dark:text-[#4AD7E8]"
                >
                  {mosque}
                </span>
              ))}
            </div>
            <p className="text-sm leading-relaxed text-[#38443F] dark:text-[#D5DFDA]">{activeVow.rule}</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
