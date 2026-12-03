import { BookOpen } from 'lucide-react';
import { EvidenceItem } from '../types/content';
import { RichArabicText } from '../utils/arabicText';

interface EvidenceBlockProps {
  evidence: EvidenceItem;
  compact?: boolean;
}

const TYPE_LABEL: Record<EvidenceItem['type'], string> = {
  quran: 'الدليل من القرآن الكريم',
  hadith: 'الدليل من السنة النبوية',
  athar: 'أثر عن الصحابة',
  ijma: 'إجماع أهل العلم',
  scholarly: 'تحرير علمي',
};

export function EvidenceBlock({ evidence, compact = false }: EvidenceBlockProps) {
  const isQuran = evidence.type === 'quran';

  return (
    <figure
      className={`${
        compact ? 'py-3 px-4' : 'py-4 px-5'
      } border-y border-[#8CD8E3]/60 dark:border-[#38C6D6]/25 bg-[#F6FAFB] dark:bg-[#0D1A21] rounded-xl`}
    >
      <div className="flex items-center gap-2 text-[11px] font-bold text-[#8F9919] dark:text-[#C5D142] mb-2">
        <BookOpen className="w-3.5 h-3.5 shrink-0" />
        <span>{TYPE_LABEL[evidence.type]}</span>
      </div>
      <blockquote
        className={
          isQuran
            ? 'font-quran text-lg sm:text-xl text-[#0D7E8C] dark:text-[#4AD7E8]'
            : 'font-matn text-base sm:text-lg leading-relaxed text-[#24323D] dark:text-[#EDF4F6]'
        }
      >
        <RichArabicText text={evidence.text} />
      </blockquote>
      {(evidence.source || evidence.note) && (
        <figcaption className="mt-2.5 space-y-1 text-xs text-[#5E6B76] dark:text-[#9CB4BE]">
          {evidence.source && <p className="font-semibold">— {evidence.source}</p>}
          {evidence.note && <p className="leading-relaxed opacity-90">{evidence.note}</p>}
        </figcaption>
      )}
    </figure>
  );
}
