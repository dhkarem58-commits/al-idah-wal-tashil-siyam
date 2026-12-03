export type BookId = 'siyam' | 'itikaf';

export type EvidenceType = 'quran' | 'hadith' | 'athar' | 'ijma' | 'scholarly';

export interface EvidenceItem {
  type: EvidenceType;
  text: string;
  source?: string;
  note?: string;
}

export interface ScholarlyOpinion {
  label: string;
  ruling: string;
  attributedTo?: string;
  evidence?: string;
  isPreferred?: boolean;
}

export interface IssueItem {
  id: string;
  number: number;
  book: BookId;
  title: string;
  question?: string;
  ruling: string;
  rationale?: string;
  evidences?: EvidenceItem[];
  opinions?: ScholarlyOpinion[];
  tags?: string[];
  slideRange?: string;
}

export interface PointItem {
  id: string;
  title: string;
  summary: string;
  detail?: string;
  status?: 'wajib' | 'sunnah' | 'mubah' | 'makruh' | 'haram' | 'neutral';
  statusLabel?: string;
  evidences?: EvidenceItem[];
}

export interface ComparisonSide {
  heading: string;
  badge?: string;
  points: string[];
  evidence?: string;
  tone?: 'emerald' | 'gold' | 'amber' | 'crimson' | 'neutral';
}

export interface ComparisonCardData {
  id: string;
  title: string;
  subtitle?: string;
  sides: ComparisonSide[];
  conclusion?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export type InteractiveWidgetType =
  | 'pillars-timeline'
  | 'crescent-sighting'
  | 'conditions-matrix'
  | 'niyyah-night'
  | 'fasting-timeline'
  | 'sunan-fasting'
  | 'travel-excuses'
  | 'nullifiers-explorer'
  | 'expiation-flow'
  | 'qada-shaban'
  | 'voluntary-calendar'
  | 'itikaf-mosque-map'
  | 'itikaf-exit-motion';

export interface VerbatimBlock {
  text: string;
  subBullets?: string[];
}

export interface VerbatimSlide {
  page: number;
  kind: 'cover' | 'divider' | 'content' | 'outro';
  book: BookId;
  bookFooter: string;
  unitId: string;
  sectionId: string;
  title: string;
  subtitle?: string;
  blocks: VerbatimBlock[];
  motionGraphic?: InteractiveWidgetType;
  motionLabel?: string;
  heroImage?: string;
}

export interface OriginalSectionMeta {
  id: string;
  order: number;
  book: BookId;
  unitId: string;
  title: string;
  subtitle?: string;
  startPage: number;
  endPage: number;
  motionGraphics: InteractiveWidgetType[];
}

export interface MotionGraphicMeta {
  id: InteractiveWidgetType;
  title: string;
  subtitle: string;
  book: BookId;
  unitId: string;
  slideRange: string;
  startPage: number;
  matnPage: number;
  concepts: string[];
}

export type MatnSectionCategory = 'frontmatter' | 'siyam' | 'itikaf' | 'notes' | 'toc';

export type MatnBlockKind =
  | 'chapter-banner'
  | 'sub-banner'
  | 'issue-banner'
  | 'diamond'
  | 'opinion'
  | 'ruling'
  | 'rationale'
  | 'evidence-label'
  | 'example'
  | 'prose'
  | 'verse-poem'
  | 'signature'
  | 'separator'
  | 'bismillah';

export interface MatnBlock {
  kind: MatnBlockKind;
  label?: string;
  text: string;
  subText?: string;
}

export interface MatnFootnote {
  num: string;
  text: string;
}

export interface MatnPage {
  page: number;
  category: MatnSectionCategory;
  runningLabel: string;
  kind: 'cover' | 'divider' | 'content' | 'notes' | 'toc';
  chapterId: string;
  chapterTitle: string;
  dividerTitle?: string;
  dividerTopics?: string[];
  blocks: MatnBlock[];
  footnotes?: MatnFootnote[];
  motionGraphic?: InteractiveWidgetType;
  motionLabel?: string;
  slidePage?: number;
}

export interface MatnTocItem {
  title: string;
  page: number;
  level: 1 | 2 | 3;
  category: MatnSectionCategory;
}

export interface UnitSection {
  id: string;
  order: number;
  book: BookId;
  bookLabel: string;
  title: string;
  subtitle: string;
  slideRange: string;
  summary: string;
  heroImage?: string;
  heroCaption?: string;
  keyHighlights: string[];
  evidences?: EvidenceItem[];
  points?: PointItem[];
  issues?: IssueItem[];
  comparisons?: ComparisonCardData[];
  interactiveWidget?: InteractiveWidgetType;
  quiz: QuizQuestion[];
}

export interface DeckSlide {
  id: string;
  index: number;
  unitId: string;
  unitOrder: number;
  unitTitle: string;
  book: BookId;
  slideRef: string;
  kind: 'cover' | 'unit-intro' | 'points' | 'issue' | 'comparison' | 'widget' | 'outro';
  title: string;
  subtitle?: string;
  body?: string;
  points?: PointItem[];
  evidences?: EvidenceItem[];
  issue?: IssueItem;
  comparison?: ComparisonCardData;
  widget?: InteractiveWidgetType;
  heroImage?: string;
}

export interface BookmarkItem {
  id: string;
  unitId: string;
  unitTitle: string;
  title: string;
  excerpt: string;
  kind: 'unit' | 'issue' | 'comparison' | 'slide' | 'matn-page';
  page?: number;
}


