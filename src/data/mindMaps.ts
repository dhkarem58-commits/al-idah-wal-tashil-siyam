import { MindMapNode, MindMapSpec } from '../types/mindmap';
import { MIND_MAPS_PART_1 } from './mindMapsPart1';
import { MIND_MAPS_PART_2 } from './mindMapsPart2';

export const ALL_MIND_MAPS: MindMapSpec[] = [
  ...MIND_MAPS_PART_1,
  ...MIND_MAPS_PART_2,
];

export function getMindMapById(id: string): MindMapSpec {
  return ALL_MIND_MAPS.find((m) => m.id === id) ?? ALL_MIND_MAPS[0];
}

export function getMindMapIdForMatnPage(page: number): string {
  if (page <= 10 || page >= 69) return 'map-master';
  if (page <= 17) return 'map-intro-crescent';
  if (page <= 23) return 'map-conditions-niyyah';
  if (page <= 27) return 'map-pillar-sunan';
  if (page <= 33) return 'map-breaking-excuses';
  if (page <= 43) return 'map-nullifiers';
  if (page <= 46) return 'map-expiation';
  if (page <= 49) return 'map-qada';
  if (page <= 58) return 'map-voluntary';
  return 'map-itikaf';
}

export function getMindMapIdForSlidePage(slidePage: number): string {
  if (slidePage <= 1) return 'map-master';
  if (slidePage <= 28) return 'map-intro-crescent';
  if (slidePage <= 56) return 'map-conditions-niyyah';
  if (slidePage <= 74) return 'map-pillar-sunan';
  if (slidePage <= 107) return 'map-breaking-excuses';
  if (slidePage <= 139) return 'map-nullifiers';
  if (slidePage <= 152) return 'map-expiation';
  if (slidePage <= 162) return 'map-qada';
  if (slidePage <= 190) return 'map-voluntary';
  return 'map-itikaf';
}

export interface FlattenedMindMapEntry {
  mapId: string;
  mapTitle: string;
  nodeId: string;
  label: string;
  detail: string;
  matnPage?: number;
}

function collectNodes(
  nodes: MindMapNode[],
  map: MindMapSpec,
  acc: FlattenedMindMapEntry[]
) {
  for (const n of nodes) {
    acc.push({
      mapId: map.id,
      mapTitle: map.title,
      nodeId: n.id,
      label: n.label,
      detail: `${n.detail ?? ''} ${n.evidence ?? ''} ${n.rulingTag ?? ''} ${n.issueRef ?? ''}`.trim(),
      matnPage: n.matnPage ?? map.defaultMatnPage,
    });
    if (n.children) collectNodes(n.children, map, acc);
  }
}

export const FLATTENED_MIND_MAP_NODES: FlattenedMindMapEntry[] = (() => {
  const acc: FlattenedMindMapEntry[] = [];
  for (const map of ALL_MIND_MAPS) {
    collectNodes(map.rightBranches, map, acc);
    collectNodes(map.leftBranches, map, acc);
  }
  return acc;
})();
