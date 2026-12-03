import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2, ShieldAlert, Users, HeartHandshake } from 'lucide-react';

interface StepData {
  step: number;
  title: string;
  subtitle: string;
  detail: string;
}

const STEPS: StepData[] = [
  {
    step: 1,
    title: 'عتق رقبة مؤمنة',
    subtitle: 'المرتبة الأولى',
    detail: 'يجب أولاً تحرير رقبة مؤمنة إن وُجدت وكان قادراً عليها، ولا ينتقل لما بعدها مع القدرة.',
  },
  {
    step: 2,
    title: 'صيام شهرين متتابعين',
    subtitle: 'المرتبة الثانية (عند عدم الرقبة)',
    detail: 'فإن لم يجد رقبة وجب عليه صيام شهرين متتابعين لا يفصل بينهما بلا عذر شرعي.',
  },
  {
    step: 3,
    title: 'إطعام ستين مسكيناً',
    subtitle: 'المرتبة الثالثة (عند العجز عن الصيام)',
    detail: 'فإن لم يستطع صيام شهرين متتابعين انتقل إلى إطعام ستين مسكيناً لكل مسكين مدّ بر أو نصف صاع من غيره.',
  },
  {
    step: 4,
    title: 'تسقط عنه الكفارة',
    subtitle: 'عند العجز التام عن الخصال الثلاث',
    detail: 'إن لم يجد شيئاً وعجز عن الجميع سقطت عنه الكفارة بخلاف غيرها من الكفارات (لحديث الأعرابي: «أطعمه أهلك»).',
  },
];

export function ExpiationFlowWidget() {
  const [selectedStep, setSelectedStep] = useState(0);
  const [party, setParty] = useState<'husband' | 'wife' | 'forced'>('husband');

  const partyInfo = {
    husband: {
      title: 'المجامِع في نهار رمضان (يلزمه الإمساك)',
      badge: 'القضاء + الكفارة المغلظة',
      note: 'يفسد صومه ويلزمه قضاء يوم مكانه مع الكفارة المغلظة على الترتيب المبين أعلاه (والمذهب أنها تلزمه حتى ناسياً أو مكرهاً بخلاف سائر المفطرات).',
    },
    wife: {
      title: 'المرأة المطاوعة المختارة (مسألة 30)',
      badge: 'روايتان عن الإمام أحمد',
      note: 'الرأي الأول: عليها القضاء والكفارة كالرجل. الرأي الثاني (عن أحمد): عليها القضاء ولا كفارة عليها لأن النبي ﷺ لم يأمر امرأة المواقع بكفارة.',
    },
    forced: {
      title: 'المجامَع الجاهل أو الناسي أو المكره (مسألة 31)',
      badge: 'لا كفارة عليه رواية واحدة',
      note: 'من جُومِع وهو جاهل أو ناسٍ أو مكره فلا كفارة عليه رواية واحدة؛ لحديث: «عفي لأمتي عن الخطأ والنسيان وما استكرهوا عليه».',
    },
  };

  return (
    <div className="rounded-2xl border border-[#1497A6]/15 dark:border-[#38C6D6]/20 bg-white dark:bg-[#112028] overflow-hidden shadow-sm">
      <div className="px-5 py-4 border-b border-[#1497A6]/10 dark:border-[#38C6D6]/15">
        <p className="text-xs font-medium text-[#8F9919] dark:text-[#38C6D6]">
          مخطط تفاعلي — ترتيب الكفارة المغلظة (الشرائح 145 – 149)
        </p>
        <h4 className="text-lg font-bold text-[#24323D] dark:text-[#EDF4F6] mt-0.5">
          مسار خصال كفارة الجماع التتابعي وأحكام الأطراف
        </h4>
      </div>

      <div className="p-5 space-y-6">
        {/* Sequential Cascade */}
        <div>
          <p className="text-xs text-[#5E6B76] dark:text-[#9CB4BE] mb-3">
            انقر على أي مرتبة لتتبع التدرج الشرعي الملزم عند العجز عن المرتبة السابقة:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {STEPS.map((st, idx) => {
              const active = idx === selectedStep;
              const passed = idx < selectedStep;
              return (
                <button
                  key={st.step}
                  type="button"
                  onClick={() => setSelectedStep(idx)}
                  className={`relative text-right p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                    active
                      ? 'bg-[#1497A6] text-white border-[#1497A6] dark:bg-[#38C6D6] dark:text-[#0B161B] dark:border-[#38C6D6] shadow-md'
                      : passed
                      ? 'bg-[#F3F7F9] text-[#5E6B76] border-dashed border-[#1497A6]/25 dark:bg-[#182C36]/40 dark:text-[#9AB0A6] dark:border-[#38C6D6]/25'
                      : 'bg-[#F3F7F9] text-[#24323D] border-[#1497A6]/15 hover:border-[#1497A6]/40 dark:bg-[#182C36]/80 dark:text-[#EDF4F6] dark:border-[#38C6D6]/15'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${
                        active
                          ? 'bg-white/20 text-white dark:bg-[#0B161B]/20 dark:text-[#0B161B]'
                          : 'bg-[#1497A6]/10 text-[#1497A6] dark:bg-[#38C6D6]/15 dark:text-[#38C6D6]'
                      }`}
                    >
                      {st.step}
                    </span>
                    {idx < STEPS.length - 1 && (
                      <ArrowLeft className="w-3.5 h-3.5 opacity-60 hidden lg:block" />
                    )}
                  </div>
                  <div>
                    <p className="text-[11px] opacity-80">{passed ? 'تعذّرت / لم يجد' : st.subtitle}</p>
                    <h5 className="text-sm font-bold mt-0.5">{st.title}</h5>
                  </div>
                </button>
              );
            })}
          </div>

          <motion.div
            key={selectedStep}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-4 rounded-xl bg-[#F3F7F9] dark:bg-[#182C36] border border-[#1497A6]/12 dark:border-[#38C6D6]/20 flex items-start gap-3"
          >
            {selectedStep === 3 ? (
              <HeartHandshake className="w-5 h-5 text-[#1497A6] dark:text-[#4AD7E8] shrink-0 mt-0.5" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-[#8F9919] dark:text-[#38C6D6] shrink-0 mt-0.5" />
            )}
            <div className="space-y-1">
              <p className="text-sm font-bold text-[#24323D] dark:text-[#EDF4F6]">
                المرتبة ({STEPS[selectedStep].step}): {STEPS[selectedStep].title}
              </p>
              <p className="text-sm text-[#38443F] dark:text-[#D5DFDA] leading-relaxed">
                {STEPS[selectedStep].detail}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Party Comparison Toggle */}
        <div className="pt-4 border-t border-[#1497A6]/10 dark:border-[#38C6D6]/15 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#24323D] dark:text-[#EDF4F6]">
            <Users className="w-4 h-4 text-[#1497A6] dark:text-[#38C6D6]" />
            <span>قارن حكم الأطراف (المسألتان 30 و 31):</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'husband', label: 'المجامِع' },
                { id: 'wife', label: 'المرأة المطاوعة (مسألة 30)' },
                { id: 'forced', label: 'المجامَع المكره/الناسي (مسألة 31)' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setParty(btn.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  party === btn.id
                    ? 'bg-[#1497A6] text-white border-[#1497A6] dark:bg-[#38C6D6] dark:text-[#0B161B] dark:border-[#38C6D6]'
                    : 'bg-[#F3F7F9] text-[#24323D] border-[#1497A6]/15 dark:bg-[#182C36] dark:text-[#EDF4F6] dark:border-[#38C6D6]/15'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <motion.div
            key={party}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-4 rounded-xl bg-[#F3F7F9] dark:bg-[#182C36]/65 border border-[#1497A6]/10 dark:border-[#38C6D6]/15 space-y-1.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-bold text-[#24323D] dark:text-[#EDF4F6]">{partyInfo[party].title}</span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-amber-50 text-[#8F6516] border border-[#8F9919]/30 dark:bg-[#8F9919]/20 dark:text-[#F0CB73]">
                <ShieldAlert className="w-3.5 h-3.5" />
                {partyInfo[party].badge}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#38443F] dark:text-[#D5DFDA]">{partyInfo[party].note}</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
