import { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, XCircle, AlertTriangle, HelpCircle } from 'lucide-react';

interface ScenarioItem {
  id: string;
  label: string;
  issueRef: string;
  valid: 'valid' | 'invalid-qada' | 'invalid-no-qada';
  rulingTitle: string;
  reason: string;
}

const SCENARIOS: ScenarioItem[] = [
  {
    id: 'sc-sleep',
    label: 'نام جميع النهار بعد أن بيّت النية',
    issueRef: 'مسألة 7',
    valid: 'valid',
    rulingTitle: 'يصح صومه',
    reason: 'لأن النوم عادة ولا يزول به الإحساس بالكلية، فيتحقق منه الإمساك.',
  },
  {
    id: 'sc-faint-all',
    label: 'أُغمي عليه جميع النهار',
    issueRef: 'مسألة 6',
    valid: 'invalid-qada',
    rulingTitle: 'لا يصح صومه وعليه القضاء بلا خلاف',
    reason: 'لأنه لم يتحقق منه إمساك في النهار، ويلزمه القضاء لأنه مكلف (بخلاف ما لو أفاق قليلاً فيصح).',
  },
  {
    id: 'sc-insane-all',
    label: 'جُنّ جميع النهار',
    issueRef: 'مسألة 6',
    valid: 'invalid-no-qada',
    rulingTitle: 'لا يصح صومه ولا قضاء عليه',
    reason: 'لارتفاع التكليف عنه حال جنونه (أما إن أفاق جزءاً من النهار وقد نوى ليلاً صح صومه).',
  },
  {
    id: 'sc-eat-after-niyyah',
    label: 'بيّت النية ثم أكل أو شرب ليلاً قبل الفجر',
    issueRef: 'مسألة 10',
    valid: 'valid',
    rulingTitle: 'يصح صومه ولا يضر ذلك',
    reason: 'لأن الله سبحانه وتعالى أباح الأكل والشرب والجماع إلى آخر الليل (طلوع الفجر).',
  },
  {
    id: 'sc-inshaallah',
    label: 'قال: «أنا صائم غداً إن شاء الله» غير متردد',
    issueRef: 'مسألة 11',
    valid: 'valid',
    rulingTitle: 'يصح صومه ولا تفسد نيته',
    reason: 'لأنه تعليق للتبرك لا للتردد؛ كقوله «أنا مؤمن إن شاء الله».',
  },
  {
    id: 'sc-ramadan-30',
    label: 'علّق النية ليلة 30 رمضان فظهر أنه من رمضان',
    issueRef: 'مسألة 12',
    valid: 'valid',
    rulingTitle: 'أجزأه وصحت نيته',
    reason: 'لأنه بنى على أصل ثابت لم يثبت زواله وهو بقاء شهر رمضان.',
  },
  {
    id: 'sc-shaban-30',
    label: 'علّق النية ليلة 30 شعبان فظهر أنه من رمضان',
    issueRef: 'مسألة 13',
    valid: 'invalid-qada',
    rulingTitle: 'لا تصح نيته ولا صومه',
    reason: 'لعدم جزمه بالنية في ابتداء الشهر مع كون الأصل بقاء شعبان.',
  },
];

export function ConditionsMatrixWidget() {
  const [selectedId, setSelectedId] = useState<string>(SCENARIOS[0].id);
  const current = SCENARIOS.find((s) => s.id === selectedId) ?? SCENARIOS[0];

  const getBadge = (valid: ScenarioItem['valid']) => {
    if (valid === 'valid') {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-[#E5F6F8] text-[#1497A6] border border-[#1497A6]/20 dark:bg-[#1497A6]/35 dark:text-[#4AD7E8]">
          <CheckCircle2 className="w-3.5 h-3.5" />
          صحيح ومجزئ
        </span>
      );
    }
    if (valid === 'invalid-qada') {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-rose-50 text-rose-900 border border-rose-300/60 dark:bg-rose-950/60 dark:text-rose-200">
          <XCircle className="w-3.5 h-3.5" />
          لا يصح (يلزمه القضاء)
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-amber-50 text-amber-900 border border-amber-300/60 dark:bg-amber-950/50 dark:text-amber-200">
        <AlertTriangle className="w-3.5 h-3.5" />
        لا يصح ولا قضاء عليه
      </span>
    );
  };

  return (
    <div className="rounded-2xl border border-[#1497A6]/15 dark:border-[#38C6D6]/20 bg-white dark:bg-[#112028] overflow-hidden shadow-sm">
      <div className="px-5 py-4 border-b border-[#1497A6]/10 dark:border-[#38C6D6]/15 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-medium text-[#8F9919] dark:text-[#38C6D6]">
            مختبر فقهي تفاعلي — العقل وتبييت النية
          </p>
          <h4 className="text-lg font-bold text-[#24323D] dark:text-[#EDF4F6] mt-0.5">
            تطبيق عملي على مسائل شروط صحة الصوم (المسائل 6 – 13)
          </h4>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs text-[#5E6B76] dark:text-[#9CB4BE]">
          <HelpCircle className="w-3.5 h-3.5" />
          اختر حالة لمعرفة الحكم والتعليل
        </span>
      </div>

      <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Scenario Picker */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {SCENARIOS.map((sc) => {
            const active = sc.id === selectedId;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => setSelectedId(sc.id)}
                className={`text-right p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                  active
                    ? 'bg-[#1497A6] text-white border-[#1497A6] dark:bg-[#38C6D6] dark:text-[#0B161B] dark:border-[#38C6D6] shadow-sm'
                    : 'bg-[#F3F7F9] text-[#24323D] border-[#1497A6]/12 hover:border-[#1497A6]/40 dark:bg-[#182C36]/60 dark:text-[#EDF4F6] dark:border-[#38C6D6]/15'
                }`}
              >
                <span className="text-sm font-medium leading-snug">{sc.label}</span>
                <span
                  className={`text-[11px] font-medium ${
                    active ? 'text-white/80 dark:text-[#0B161B]/75' : 'text-[#5E6B76] dark:text-[#9CB4BE]'
                  }`}
                >
                  {sc.issueRef}
                </span>
              </button>
            );
          })}
        </div>

        {/* Result Panel */}
        <motion.div
          key={current.id}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25 }}
          className="lg:col-span-5 rounded-xl p-5 bg-[#F3F7F9] dark:bg-[#182C36] border border-[#1497A6]/12 dark:border-[#38C6D6]/20 flex flex-col justify-between gap-4"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#8F9919] dark:text-[#38C6D6]">{current.issueRef}</span>
              {getBadge(current.valid)}
            </div>
            <h5 className="text-base font-bold text-[#24323D] dark:text-[#EDF4F6] leading-relaxed">
              {current.label}
            </h5>
            <div className="pt-3 border-t border-[#1497A6]/10 dark:border-[#38C6D6]/15 space-y-2">
              <p className="text-sm font-bold text-[#1497A6] dark:text-[#4AD7E8]">الحكم: {current.rulingTitle}</p>
              <p className="text-sm leading-relaxed text-[#38443F] dark:text-[#D5DFDA]">{current.reason}</p>
            </div>
          </div>

          <div className="text-xs text-[#5E6B76] dark:text-[#9CB4BE] pt-3 border-t border-[#1497A6]/10 dark:border-[#38C6D6]/15">
            مبني على شروط الصحة الستة: الإسلام، انقطاع الحيض والنفاس، التمييز، العقل، والنية من الليل.
          </div>
        </motion.div>
      </div>
    </div>
  );
}
