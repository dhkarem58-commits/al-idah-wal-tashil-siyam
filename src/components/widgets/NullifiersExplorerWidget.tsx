import { useState } from 'react';
import { motion } from 'motion/react';
import { XCircle, CheckCircle2, Scale, Filter } from 'lucide-react';

type NullifierCategory = 'all' | 'breaks' | 'safe' | 'disputed';

interface NullifierEntry {
  id: string;
  title: string;
  category: Exclude<NullifierCategory, 'all'>;
  categoryLabel: string;
  ref: string;
  note: string;
}

const ENTRIES: NullifierEntry[] = [
  { id: 'nf-1', title: 'خروج دم الحيض والنفاس', category: 'breaks', categoryLabel: 'مُفطر', ref: 'مفطر 1', note: 'يفسد الصوم ولو قبل الغروب بلحظة ويجب القضاء.' },
  { id: 'nf-2', title: 'الموت أو الردة', category: 'breaks', categoryLabel: 'مُفطر', ref: 'مفطر 2 و 3', note: 'ينقطع العمل بالموت ويحبط بالردة ﴿لَئِنْ أَشْرَكْتَ لَيَحْبَطَنَّ عَمَلُكَ﴾.' },
  { id: 'nf-3', title: 'العزم على الفطر أو التردد فيه', category: 'breaks', categoryLabel: 'مُفطر', ref: 'مفطر 4 و 5', note: 'لقطعه النية أو عدم الجزم بها في نهار رمضان.' },
  { id: 'nf-4', title: 'القيء عمداً', category: 'breaks', categoryLabel: 'مُفطر', ref: 'مفطر 6', note: '«من استقاء عمداً فليقض» بإجماع ابن المنذر، أما من غلبه فلا قضاء عليه.' },
  { id: 'nf-5', title: 'الاحتقان من الدبر', category: 'breaks', categoryLabel: 'مُفطر', ref: 'مفطر 7', note: 'نصّ عليه في المذهب.' },
  { id: 'nf-6', title: 'الحجامة للحاجم والمحجوم', category: 'breaks', categoryLabel: 'مُفطر', ref: 'مفطر 9', note: 'بمصّ الدم بفمه عامدين ذاكرين: «أفطر الحاجم والمحجوم».' },
  { id: 'nf-7', title: 'إنزال المني بتكرار النظر أو بمباشرة دون الفرج', category: 'breaks', categoryLabel: 'مُفطر', ref: 'مفطر 10 و 11', note: 'وكذلك خروج المذي بمباشرة دون الفرج كتقبيل أو لمس أو استمناء.' },
  { id: 'nf-8', title: 'كل ما وصل للجوف أو الحلق أو الدماغ', category: 'breaks', categoryLabel: 'مُفطر', ref: 'مفطر 12', note: 'كالأكل والشرب وقطرة الأذن للدماغ ومداواة الجائفة والكحل الواصل للحلق.' },
  { id: 'nf-9', title: 'بلع الريق بعد وصوله للشفتين أو ريق غيره', category: 'breaks', categoryLabel: 'مُفطر', ref: 'مسألة 27', note: 'أفطر لأنه ابتلعه من غير موضع فمه.' },
  { id: 'nf-10', title: 'بلع النخامة بعد وصولها للفم', category: 'disputed', categoryLabel: 'فيه خلاف', ref: 'مسألة 21', note: 'المذهب: يُفطر لإمكان التحرز؛ وعن أحمد: لا يُفطر لأنها أشبه بالريق.' },
  { id: 'nf-11', title: 'مضغ العلك أو ذوق الطعام للحاجة', category: 'disputed', categoryLabel: 'بحسب الوصول للحلق', ref: 'مسألة 26', note: 'إن وجد طعمه في حلقه فسد صومه، وإلا لم يفسد (مع كراهة العلك).' },
  { id: 'nf-12', title: 'الاحتلام أثناء النوم', category: 'safe', categoryLabel: 'لا يُفطر', ref: 'مسألة 23', note: 'لا يفسد الصوم بلا نزاع لأنه بغير اختياره.' },
  { id: 'nf-13', title: 'نزول المني بنظرة واحدة أو تفكر', category: 'safe', categoryLabel: 'لا يُفطر', ref: 'مسألة 22', note: 'لا يفسد به الصوم لعدم تكرار النظر أو المباشرة.' },
  { id: 'nf-14', title: 'نزول المذي بتكرار النظر', category: 'safe', categoryLabel: 'لا يُفطر', ref: 'مسألة 24', note: 'لا يفسد الصوم لأنه ليس بمباشرة.' },
  { id: 'nf-15', title: 'الأكل أو الشرب أو فعل مفطر ناسياً أو مكرهاً', category: 'safe', categoryLabel: 'لا يُفطر', ref: 'مسألة 28', note: 'يتم صومه: «فإنما أطعمه الله وسقاه» وقيس المكره على من ذرعه القيء.' },
  { id: 'nf-16', title: 'دخول الغبار أو الذباب بغير قصد أو ابتلاع الريق المجموع', category: 'safe', categoryLabel: 'لا يُفطر', ref: 'مسألة 29', note: 'لا يفطر بلا خلاف لعدم القصد ولأن الريق من داخل الفم.' },
  { id: 'nf-17', title: 'الشك في وصول الشيء اليسير إلى الحلق', category: 'safe', categoryLabel: 'لا يُفطر', ref: 'مسألة 25', note: 'إذا لم يجد طعمه في حلقه لم يفطر وبقي على أصل صحة الصوم.' },
];

export function NullifiersExplorerWidget() {
  const [filter, setFilter] = useState<NullifierCategory>('all');

  const filtered = filter === 'all' ? ENTRIES : ENTRIES.filter((e) => e.category === filter);

  const tabs: { id: NullifierCategory; label: string; count: number }[] = [
    { id: 'all', label: 'الكل', count: ENTRIES.length },
    { id: 'breaks', label: 'مُفطرات', count: ENTRIES.filter((e) => e.category === 'breaks').length },
    { id: 'safe', label: 'لا يُفطر', count: ENTRIES.filter((e) => e.category === 'safe').length },
    { id: 'disputed', label: 'فيه تفصيل أو خلاف', count: ENTRIES.filter((e) => e.category === 'disputed').length },
  ];

  const getVisual = (cat: NullifierEntry['category']) => {
    if (cat === 'breaks') {
      return {
        icon: <XCircle className="w-4 h-4 shrink-0 text-rose-700 dark:text-rose-400" />,
        badge: 'bg-rose-50 text-rose-900 border-rose-200 dark:bg-rose-950/60 dark:text-rose-200 dark:border-rose-800/60',
      };
    }
    if (cat === 'safe') {
      return {
        icon: <CheckCircle2 className="w-4 h-4 shrink-0 text-[#1497A6] dark:text-[#4AD7E8]" />,
        badge: 'bg-[#E5F6F8] text-[#1497A6] border-[#1497A6]/20 dark:bg-[#1497A6]/35 dark:text-[#4AD7E8] dark:border-[#00A5B8]/35',
      };
    }
    return {
      icon: <Scale className="w-4 h-4 shrink-0 text-[#8F9919] dark:text-[#38C6D6]" />,
      badge: 'bg-amber-50 text-[#8F6516] border-[#8F9919]/30 dark:bg-[#8F9919]/20 dark:text-[#F0CB73] dark:border-[#38C6D6]/35',
    };
  };

  return (
    <div className="rounded-2xl border border-[#1497A6]/15 dark:border-[#38C6D6]/20 bg-white dark:bg-[#112028] overflow-hidden shadow-sm">
      <div className="px-5 py-4 border-b border-[#1497A6]/10 dark:border-[#38C6D6]/15 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#8F9919] dark:text-[#38C6D6]">
            مصفوفة تفاعلية — ضابط المفطرات (المسائل 21 – 29)
          </p>
          <h4 className="text-lg font-bold text-[#24323D] dark:text-[#EDF4F6] mt-0.5">
            ميّز بين ما يُفطر الصائم وما لا يُفطره
          </h4>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-[#5E6B76] dark:text-[#9CB4BE]">
          <Filter className="w-3.5 h-3.5" />
          <span>صفّ الحالات حسب الحكم</span>
        </div>
      </div>

      <div className="p-5 space-y-4">
        {/* Filter Bar */}
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all border cursor-pointer flex items-center gap-2 ${
                  active
                    ? 'bg-[#1497A6] text-white border-[#1497A6] dark:bg-[#38C6D6] dark:text-[#0B161B] dark:border-[#38C6D6]'
                    : 'bg-[#F3F7F9] text-[#24323D] border-[#1497A6]/15 hover:border-[#1497A6]/40 dark:bg-[#182C36] dark:text-[#EDF4F6] dark:border-[#38C6D6]/15'
                }`}
              >
                <span>{tab.label}</span>
                <span className={`text-[11px] opacity-80`}>({tab.count})</span>
              </button>
            );
          })}
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filtered.map((item) => {
            const vis = getVisual(item.category);
            return (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-xl bg-[#F3F7F9] dark:bg-[#182C36]/65 border border-[#1497A6]/10 dark:border-[#38C6D6]/15 flex flex-col justify-between gap-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2">
                    <span className="mt-0.5">{vis.icon}</span>
                    <h5 className="text-sm font-bold text-[#24323D] dark:text-[#EDF4F6] leading-snug">
                      {item.title}
                    </h5>
                  </div>
                  <span className={`shrink-0 px-2.5 py-0.5 rounded-md text-[11px] font-semibold border ${vis.badge}`}>
                    {item.categoryLabel}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#38443F] dark:text-[#CBD7D1]">{item.note}</p>
                <div className="text-[11px] font-medium text-[#5E6B76] dark:text-[#9CB4BE]">{item.ref}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
