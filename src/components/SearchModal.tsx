import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, BookText, Presentation, BookOpen, Network } from 'lucide-react';
import { UnitSection } from '../types/content';
import { MATN_PAGES } from '../data/matnPages';
import { ALL_VERBATIM_SLIDES } from '../data/verbatimSlides';
import { FLATTENED_MIND_MAP_NODES } from '../data/mindMaps';
import { toArabicDigits } from '../utils/arabicText';

interface SearchResult {
  id: string;
  source: 'matn' | 'slide' | 'mindmap' | 'issue' | 'unit';
  title: string;
  subtitle: string;
  snippet: string;
  matnPage?: number;
  slidePage?: number;
  mapId?: string;
  unitId?: string;
  issueId?: string;
}

interface SearchModalProps {
  open: boolean;
  units: UnitSection[];
  onClose: () => void;
  onSelectUnit: (unitId: string, issueId?: string) => void;
  onSelectMatnPage: (page: number) => void;
  onSelectSlidePage: (page: number) => void;
  onSelectMindMap: (mapId: string) => void;
}

function normalizeArabic(str: string): string {
  return str
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .toLowerCase();
}

export function SearchModal({
  open,
  units,
  onClose,
  onSelectUnit,
  onSelectMatnPage,
  onSelectSlidePage,
  onSelectMindMap,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<'all' | 'matn' | 'slide' | 'mindmap' | 'review'>('all');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo<SearchResult[]>(() => {
    const q = normalizeArabic(query.trim());
    if (q.length < 2) return [];

    const found: SearchResult[] = [];

    // 1. Search all 71 Matn pages + Footnotes
    if (scope === 'all' || scope === 'matn') {
      for (const p of MATN_PAGES) {
        const blockText = p.blocks.map((b) => `${b.label ?? ''} ${b.text}`).join(' ');
        const fnText = (p.footnotes ?? []).map((f) => f.text).join(' ');
        const combined = `${p.chapterTitle} ${blockText} ${fnText}`;
        if (normalizeArabic(combined).includes(q)) {
          const matchedBlock =
            p.blocks.find((b) => normalizeArabic(`${b.label ?? ''} ${b.text}`).includes(q))?.text ??
            p.footnotes?.find((f) => normalizeArabic(f.text).includes(q))?.text ??
            p.chapterTitle;
          found.push({
            id: `m-${p.page}`,
            source: 'matn',
            title: `المتن ص ${toArabicDigits(p.page)} — ${p.chapterTitle}`,
            subtitle: p.runningLabel,
            snippet: matchedBlock.slice(0, 140),
            matnPage: p.page,
          });
        }
        if (found.length >= 45) break;
      }
    }

    // 2. Search all 218 Verbatim Slides
    if (scope === 'all' || scope === 'slide') {
      for (const s of ALL_VERBATIM_SLIDES) {
        const slideText = `${s.title} ${s.subtitle ?? ''} ${s.blocks
          .map((b) => `${b.text} ${(b.subBullets ?? []).join(' ')}`)
          .join(' ')}`;
        if (normalizeArabic(slideText).includes(q)) {
          found.push({
            id: `s-${s.page}`,
            source: 'slide',
            title: `الشريحة ${toArabicDigits(s.page)} — ${s.title}`,
            subtitle: s.bookFooter,
            snippet: (s.blocks[0]?.text ?? s.subtitle ?? s.title).slice(0, 140),
            slidePage: s.page,
          });
        }
        if (found.length >= 65) break;
      }
    }

    // 2.5 Search all 10 Interactive Mind Maps & nodes
    if (scope === 'all' || scope === 'mindmap') {
      const seenMapNode = new Set<string>();
      for (const entry of FLATTENED_MIND_MAP_NODES) {
        const text = `${entry.mapTitle} ${entry.label} ${entry.detail}`;
        if (normalizeArabic(text).includes(q)) {
          const dedupKey = `${entry.mapId}:${entry.nodeId}`;
          if (seenMapNode.has(dedupKey)) continue;
          seenMapNode.add(dedupKey);
          found.push({
            id: `mm-${dedupKey}`,
            source: 'mindmap',
            title: `خريطة ذهنية: ${entry.label}`,
            subtitle: entry.mapTitle,
            snippet: (entry.detail || entry.mapTitle).slice(0, 140),
            mapId: entry.mapId,
          });
        }
        if (found.length >= 80) break;
      }
    }

    // 3. Search Review Units & Issues
    if (scope === 'all' || scope === 'review') {
      for (const u of units) {
        if (normalizeArabic(`${u.title} ${u.summary}`).includes(q)) {
          found.push({
            id: `u-${u.id}`,
            source: 'unit',
            title: u.title,
            subtitle: `${u.bookLabel} · ${u.slideRange}`,
            snippet: u.summary.slice(0, 140),
            unitId: u.id,
          });
        }
        for (const issue of u.issues ?? []) {
          const text = `${issue.title} ${issue.ruling} ${issue.rationale ?? ''}`;
          if (normalizeArabic(text).includes(q)) {
            found.push({
              id: `i-${issue.id}`,
              source: 'issue',
              title: `مسألة (${toArabicDigits(issue.number)}): ${issue.title}`,
              subtitle: u.title,
              snippet: issue.ruling.slice(0, 140),
              unitId: u.id,
              issueId: issue.id,
            });
          }
        }
      }
    }

    return found.slice(0, 36);
  }, [query, scope, units]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 sm:pt-24">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#0B161B]/55 backdrop-blur-xs"
      />
      <div className="relative z-10 w-full max-w-2xl rounded-2xl bg-white dark:bg-[#112028] border border-[#8CD8E3]/70 dark:border-[#38C6D6]/30 shadow-2xl overflow-hidden">
        {/* Search Input */}
        <div className="p-4 border-b border-[#8CD8E3]/50 dark:border-[#38C6D6]/20 space-y-3">
          <div className="flex items-center gap-3">
            <Search className="w-5 h-5 text-[#1497A6] dark:text-[#4AD7E8] shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث في صفحات المتن الـ ٧١ وحواشيه، أو الشرائح الـ ٢١٨، أو المسائل..."
              className="flex-1 bg-transparent text-sm sm:text-base font-medium text-[#24323D] dark:text-[#EDF4F6] placeholder:text-[#7B8D98] focus:outline-none"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق البحث"
              className="p-1.5 rounded-lg hover:bg-[#F3F7F9] dark:hover:bg-[#182C36] text-[#5E6B76] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Scope Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'all', label: 'الكل' },
              { id: 'matn', label: 'المتن والحواشي (٧١ص)' },
              { id: 'slide', label: 'الشرائح (٢١٨)' },
              { id: 'mindmap', label: 'الخرائط الذهنية (١٠)' },
              { id: 'review', label: 'المسائل والمراجعة' },
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setScope(s.id as typeof scope)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  scope === s.id
                    ? 'bg-[#1497A6] text-white'
                    : 'bg-[#F3F7F9] dark:bg-[#182C36] text-[#4E5D6C] dark:text-[#9CB4BE]'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto p-3 space-y-1.5">
          {query.trim().length < 2 ? (
            <div className="py-10 text-center space-y-2 text-xs text-[#5E6B76] dark:text-[#9CB4BE]">
              <p className="font-bold text-sm text-[#1497A6] dark:text-[#4AD7E8]">
                بحث شامل في المتن الأصلي والحواشي والشرائح
              </p>
              <p>جرّب البحث عن: «الفجر المستطير»، «يوم الغيم»، «اللبدي»، «النخامة»، «الرحبة»، «عاشوراء»...</p>
            </div>
          ) : results.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#5E6B76] dark:text-[#9CB4BE]">
              لم يُعثر على نتائج مطابقة لعبارة «{query}».
            </p>
          ) : (
            results.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  if (r.source === 'matn' && r.matnPage) onSelectMatnPage(r.matnPage);
                  else if (r.source === 'slide' && r.slidePage) onSelectSlidePage(r.slidePage);
                  else if (r.source === 'mindmap' && r.mapId) onSelectMindMap(r.mapId);
                  else if (r.unitId) onSelectUnit(r.unitId, r.issueId);
                  onClose();
                }}
                className="w-full text-right p-3 rounded-xl hover:bg-[#E5F6F8]/65 dark:hover:bg-[#16313C] border border-transparent hover:border-[#8CD8E3]/60 transition-colors space-y-1 cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#24323D] dark:text-[#EDF4F6] flex items-center gap-1.5">
                    {r.source === 'matn' ? (
                      <BookText className="w-3.5 h-3.5 text-[#1497A6] shrink-0" />
                    ) : r.source === 'slide' ? (
                      <Presentation className="w-3.5 h-3.5 text-[#8F9919] shrink-0" />
                    ) : r.source === 'mindmap' ? (
                      <Network className="w-3.5 h-3.5 text-[#5C6985] dark:text-[#9CB0CE] shrink-0" />
                    ) : (
                      <BookOpen className="w-3.5 h-3.5 text-[#1497A6] shrink-0" />
                    )}
                    <span>{r.title}</span>
                  </span>
                  <span className="text-[11px] font-semibold text-[#5E6B76] dark:text-[#9CB4BE] shrink-0">
                    {r.subtitle}
                  </span>
                </div>
                <p className="font-matn text-sm text-[#4E5D6C] dark:text-[#B5C6CE] line-clamp-2">
                  {r.snippet}
                </p>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
