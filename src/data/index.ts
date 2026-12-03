import { DeckSlide, UnitSection } from '../types/content';
import { MEDIA } from './media';
import { SIYAM_UNITS_PART_1 } from './siyamPart1';
import { SIYAM_UNITS_PART_2 } from './siyamPart2';
import { ITIKAF_UNITS } from './itikafData';

export const BOOK_METADATA = {
  mainTitle: 'الإيضاح والتسهيل شرح منار السبيل',
  subtitle: 'بصيغة مدرسية معاصرة — كتابا الصيام والاعتكاف',
  author: 'خادمة العلم الشريف د. كاملة بنت محمد الكواري',
  publisher: 'دار ابن حزم',
  totalSourceSlides: 218,
  siyamIssuesCount: 47,
  itikafIssuesCount: 11,
  closingNote: 'تم بحمد الله وتوفيقه — نهاية كتابي الصيام والاعتكاف من الإيضاح والتسهيل شرح منار السبيل',
} as const;

export const ALL_UNITS: UnitSection[] = [
  ...SIYAM_UNITS_PART_1,
  ...SIYAM_UNITS_PART_2,
  ...ITIKAF_UNITS,
];

export function buildDeckSlides(): DeckSlide[] {
  const slides: DeckSlide[] = [];

  // 1. Cover Slide
  slides.push({
    id: 'slide-cover',
    index: 0,
    unitId: ALL_UNITS[0].id,
    unitOrder: 0,
    unitTitle: 'الغلاف والمدخل',
    book: 'siyam',
    slideRef: 'الشريحة 1',
    kind: 'cover',
    title: BOOK_METADATA.mainTitle,
    subtitle: BOOK_METADATA.subtitle,
    body: `${BOOK_METADATA.author} — ${BOOK_METADATA.publisher}`,
    heroImage: MEDIA.heroRamadanSanctuary,
  });

  // 2. Unit slides (intro -> key points -> interactive widget -> comparisons -> issues)
  for (const unit of ALL_UNITS) {
    slides.push({
      id: `${unit.id}-intro`,
      index: slides.length,
      unitId: unit.id,
      unitOrder: unit.order,
      unitTitle: unit.title,
      book: unit.book,
      slideRef: unit.slideRange,
      kind: 'unit-intro',
      title: unit.title,
      subtitle: unit.subtitle,
      body: unit.summary,
      heroImage: unit.heroImage,
      evidences: unit.evidences,
    });

    if (unit.points && unit.points.length > 0) {
      // Chunk points into clean slides of up to 3 points each for optimal readability
      for (let i = 0; i < unit.points.length; i += 3) {
        const chunk = unit.points.slice(i, i + 3);
        slides.push({
          id: `${unit.id}-pts-${i}`,
          index: slides.length,
          unitId: unit.id,
          unitOrder: unit.order,
          unitTitle: unit.title,
          book: unit.book,
          slideRef: unit.slideRange,
          kind: 'points',
          title: unit.points.length > 3 ? `${unit.title} (${Math.floor(i / 3) + 1})` : `الأحكام والضوابط — ${unit.title}`,
          points: chunk,
        });
      }
    }

    if (unit.interactiveWidget) {
      slides.push({
        id: `${unit.id}-widget`,
        index: slides.length,
        unitId: unit.id,
        unitOrder: unit.order,
        unitTitle: unit.title,
        book: unit.book,
        slideRef: unit.slideRange,
        kind: 'widget',
        title: `المخطط التفاعلي — ${unit.title}`,
        widget: unit.interactiveWidget,
      });
    }

    if (unit.comparisons && unit.comparisons.length > 0) {
      for (const comp of unit.comparisons) {
        slides.push({
          id: `${unit.id}-${comp.id}`,
          index: slides.length,
          unitId: unit.id,
          unitOrder: unit.order,
          unitTitle: unit.title,
          book: unit.book,
          slideRef: unit.slideRange,
          kind: 'comparison',
          title: comp.title,
          subtitle: comp.subtitle,
          comparison: comp,
        });
      }
    }

    if (unit.issues && unit.issues.length > 0) {
      for (const issue of unit.issues) {
        slides.push({
          id: `${unit.id}-${issue.id}`,
          index: slides.length,
          unitId: unit.id,
          unitOrder: unit.order,
          unitTitle: unit.title,
          book: unit.book,
          slideRef: issue.slideRange ?? unit.slideRange,
          kind: 'issue',
          title: `مسألة (${issue.number}): ${issue.title}`,
          issue,
        });
      }
    }
  }

  // 3. Outro Slide
  slides.push({
    id: 'slide-outro',
    index: slides.length,
    unitId: ALL_UNITS[ALL_UNITS.length - 1].id,
    unitOrder: ALL_UNITS.length + 1,
    unitTitle: 'خاتمة الكتابين',
    book: 'itikaf',
    slideRef: 'الشريحة 218',
    kind: 'outro',
    title: 'تم بحمد الله وتوفيقه',
    subtitle: BOOK_METADATA.closingNote,
    body: `${BOOK_METADATA.author} — ${BOOK_METADATA.publisher}`,
    heroImage: MEDIA.itikafMosqueCourtyard,
  });

  return slides;
}
