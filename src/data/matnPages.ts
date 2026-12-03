import { MatnPage, MatnSectionCategory, MatnTocItem } from '../types/content';
import { MATN_PAGES_PART_1 } from './matnPagesPart1';
import { MATN_PAGES_PART_2 } from './matnPagesPart2';
import { MATN_PAGES_PART_3 } from './matnPagesPart3';

export const MATN_PAGES: MatnPage[] = [
  ...MATN_PAGES_PART_1,
  ...MATN_PAGES_PART_2,
  ...MATN_PAGES_PART_3,
];

export const MATN_TOC_PAGE_70: MatnTocItem[] = [
  { title: 'تقديم', page: 2, level: 1, category: 'frontmatter' },
  { title: 'المقدمة', page: 8, level: 1, category: 'frontmatter' },
  { title: 'كتاب الصيام', page: 10, level: 1, category: 'siyam' },
  { title: 'تعريف الصوم', page: 11, level: 2, category: 'siyam' },
  { title: 'صوم رمضان', page: 11, level: 3, category: 'siyam' },
  { title: 'متى فُرض صوم رمضان؟', page: 11, level: 3, category: 'siyam' },
  { title: 'متى يجب صوم رمضان؟', page: 12, level: 2, category: 'siyam' },
  { title: 'حكم يوم الشك', page: 15, level: 3, category: 'siyam' },
  { title: 'هلال رمضان', page: 16, level: 2, category: 'siyam' },
  { title: 'فصل في شروط وجوب الصوم', page: 18, level: 2, category: 'siyam' },
  { title: 'شروط صحة الصوم', page: 19, level: 2, category: 'siyam' },
  { title: 'فرض الصوم', page: 24, level: 2, category: 'siyam' },
  { title: 'سنن الصوم', page: 25, level: 2, category: 'siyam' },
  { title: 'فصل: يحرم على من لا عذر له الفطر', page: 28, level: 2, category: 'siyam' },
  { title: 'الفطر في رمضان', page: 29, level: 2, category: 'siyam' },
  { title: 'موجبات الفطر', page: 29, level: 3, category: 'siyam' },
  { title: 'يسن الفطر', page: 30, level: 3, category: 'siyam' },
  { title: 'يباح الفطر', page: 31, level: 3, category: 'siyam' },
  { title: 'فصل في المفطرات', page: 34, level: 2, category: 'siyam' },
  { title: 'فصل فيمن جامع في نهار رمضان', page: 44, level: 2, category: 'siyam' },
  { title: 'الكفارة', page: 46, level: 3, category: 'siyam' },
  { title: 'فصل في القضاء', page: 47, level: 2, category: 'siyam' },
];

export const MATN_TOC_PAGE_71: MatnTocItem[] = [
  { title: 'صوم التطوع', page: 50, level: 2, category: 'siyam' },
  { title: 'أفضل التطوع', page: 50, level: 3, category: 'siyam' },
  { title: 'متى يستحب صوم التطوع؟', page: 50, level: 3, category: 'siyam' },
  { title: 'متى يكره صوم التطوع؟', page: 54, level: 3, category: 'siyam' },
  { title: 'متى يحرم صوم التطوع؟', page: 56, level: 3, category: 'siyam' },
  { title: 'كتاب الاعتكاف', page: 59, level: 1, category: 'itikaf' },
  { title: 'تعريف الاعتكاف', page: 60, level: 2, category: 'itikaf' },
  { title: 'حكم الاعتكاف', page: 60, level: 2, category: 'itikaf' },
  { title: 'شروط صحة الاعتكاف', page: 61, level: 2, category: 'itikaf' },
  { title: 'أفضل المساجد', page: 63, level: 2, category: 'itikaf' },
  { title: 'مبطلات الاعتكاف', page: 65, level: 2, category: 'itikaf' },
];

export const ALL_MATN_TOC_ITEMS: MatnTocItem[] = [...MATN_TOC_PAGE_70, ...MATN_TOC_PAGE_71];

export interface MatnChapterGroup {
  id: string;
  title: string;
  category: MatnSectionCategory;
  startPage: number;
  endPage: number;
}

export const MATN_CHAPTER_GROUPS: MatnChapterGroup[] = [
  { id: 'matn-cover', title: 'غلاف الكتاب', category: 'frontmatter', startPage: 1, endPage: 1 },
  { id: 'matn-taqdim', title: 'تقديم أ.د. تركي آل مهران المري', category: 'frontmatter', startPage: 2, endPage: 7 },
  { id: 'matn-muqaddimah', title: 'مقدمة المؤلفة د. كاملة الكواري', category: 'frontmatter', startPage: 8, endPage: 9 },
  { id: 'matn-siyam-intro', title: 'كتاب الصيام: التعريف والفرضية', category: 'siyam', startPage: 10, endPage: 11 },
  { id: 'matn-crescent', title: 'ثبوت شهر رمضان وهلاله ويوم الشك', category: 'siyam', startPage: 12, endPage: 17 },
  { id: 'matn-conditions', title: 'شروط الوجوب وشروط الصحة والنية', category: 'siyam', startPage: 18, endPage: 23 },
  { id: 'matn-pillar-sunan', title: 'فرض الصوم وسننه الستة', category: 'siyam', startPage: 24, endPage: 27 },
  { id: 'matn-breaking-fast', title: 'حرمة الفطر وموجباته ومسنونه ومباحه', category: 'siyam', startPage: 28, endPage: 33 },
  { id: 'matn-nullifiers', title: 'فصل في المفطرات الاثني عشر', category: 'siyam', startPage: 34, endPage: 43 },
  { id: 'matn-expiation', title: 'الجماع في نهار رمضان والكفارة', category: 'siyam', startPage: 44, endPage: 46 },
  { id: 'matn-qada', title: 'فصل في القضاء', category: 'siyam', startPage: 47, endPage: 49 },
  { id: 'matn-voluntary', title: 'صوم التطوع والمكروه والمحرم', category: 'siyam', startPage: 50, endPage: 58 },
  { id: 'matn-itikaf-intro', title: 'كتاب الاعتكاف وشروط الصحة والمساجد الثلاثة', category: 'itikaf', startPage: 59, endPage: 64 },
  { id: 'matn-itikaf-nullifiers', title: 'مبطلات الاعتكاف والخروج الجائز وآدابه', category: 'itikaf', startPage: 65, endPage: 68 },
  { id: 'matn-notes', title: 'صفحة الملاحظات التفاعلية', category: 'notes', startPage: 69, endPage: 69 },
  { id: 'matn-toc', title: 'فهرس الموضوعات', category: 'toc', startPage: 70, endPage: 71 },
];
