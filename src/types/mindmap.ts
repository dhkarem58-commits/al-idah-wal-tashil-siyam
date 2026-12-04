import { BookId, InteractiveWidgetType } from './content';

export type MindMapTone = 'slate' | 'olive' | 'cyan' | 'gray';

export interface MindMapBrace {
  /** Label shown on the condition/summary capsule attached to the outer tip of the curly brace */
  label: string;
  /** Optional sub-conditions branching out from the brace capsule (e.g. أن يكون عامداً / أن يكون ذاكراً) */
  subItems?: string[];
  /** Color tone for the brace and its capsule; defaults to parent node tone */
  tone?: MindMapTone;
  /** Which child indices (inclusive) to wrap; defaults to all children of the node */
  startIndex?: number;
  endIndex?: number;
}

export interface MindMapNode {
  id: string;
  label: string;
  /** Short optional sub-caption inside or beside the node */
  shortNote?: string;
  tone: MindMapTone;
  /** Child nodes radiating outward */
  children?: MindMapNode[];
  /** Optional curly brace grouping children under a shared legal rule/order */
  brace?: MindMapBrace;
  /** Renders the iconic (+) drill-down portal badge linking to a dedicated sub-map */
  drillDownMapId?: string;
  /** Concise Fiqh summary shown in the detail drawer when clicked */
  detail?: string;
  /** Highlighted ruling line (e.g., واجب / مسنون / مكروه / محرم / يُفطّر) */
  rulingTag?: string;
  /** Quranic verse or Hadith evidence (verses wrapped in ﴿...﴾ render in Uthmanic HAFS) */
  evidence?: string;
  evidenceSource?: string;
  /** Issue reference from Al-Idah wal-Tashil (e.g. مسألة ١٤) */
  issueRef?: string;
  /** Direct jump targets across the app */
  matnPage?: number;
  slidePage?: number;
  motionGraphic?: InteractiveWidgetType;
  unitId?: string;
}

export interface MindMapSpec {
  id: string;
  order: number;
  title: string;
  centerLabel: string;
  subtitle: string;
  book: BookId | 'both';
  matnRange: string;
  slideRange: string;
  defaultMatnPage: number;
  defaultSlidePage: number;
  defaultMotionGraphic?: InteractiveWidgetType;
  parentMapId?: string;
  rightBranches: MindMapNode[];
  leftBranches: MindMapNode[];
}
