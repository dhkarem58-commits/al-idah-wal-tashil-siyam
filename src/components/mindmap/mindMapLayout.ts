import { MindMapNode, MindMapSpec, MindMapTone } from '../../types/mindmap';

export interface PositionedNode {
  id: string;
  node: MindMapNode;
  side: 'right' | 'left';
  depth: number; // 1 = primary capsule, 2+ = tinted sub-node
  rootBranchId: string;
  x: number; // top-left X in normalized world coordinates
  y: number; // top-left Y in normalized world coordinates
  w: number;
  h: number;
  cx: number;
  cy: number;
  hasChildren: boolean;
  isCollapsed: boolean;
  descendantCount: number;
}

export interface PositionedEdge {
  id: string;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  tone: MindMapTone;
  depth: number;
  rootBranchId: string;
  targetNodeId: string;
}

export interface PositionedBraceSubItem {
  id: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  cx: number;
  cy: number;
  edgeFromX: number;
  edgeFromY: number;
  edgeToX: number;
  edgeToY: number;
}

export interface PositionedBrace {
  id: string;
  side: 'right' | 'left';
  tone: MindMapTone;
  rootBranchId: string;
  /** SVG path for the curly brace */
  bracePath: string;
  /** Capsule at the tip of the curly brace */
  label: string;
  capsuleX: number;
  capsuleY: number;
  capsuleW: number;
  capsuleH: number;
  subItems: PositionedBraceSubItem[];
}

export interface ComputedMindMapLayout {
  width: number;
  height: number;
  center: {
    x: number;
    y: number;
    w: number;
    h: number;
    cx: number;
    cy: number;
  };
  nodes: PositionedNode[];
  edges: PositionedEdge[];
  braces: PositionedBrace[];
}

function countDescendants(node: MindMapNode): number {
  if (!node.children || node.children.length === 0) return 0;
  let total = node.children.length;
  for (const ch of node.children) total += countDescendants(ch);
  return total;
}

function estimateNodeSize(label: string, depth: number, hasDrillDown: boolean): { w: number; h: number } {
  const cleanLen = label.trim().length;
  const charsPerLine = depth === 1 ? 21 : 25;
  const lines = Math.max(1, Math.min(3, Math.ceil(cleanLen / charsPerLine)));

  if (depth === 1) {
    const rawW = Math.min(238, Math.max(154, Math.ceil(cleanLen / lines) * 9.8 + 40));
    const w = hasDrillDown ? Math.max(rawW, 184) : rawW;
    const h = lines === 1 ? 46 : lines === 2 ? 64 : 82;
    return { w, h };
  }

  const rawW = Math.min(242, Math.max(138, Math.ceil(cleanLen / lines) * 8.6 + 34));
  const w = hasDrillDown ? Math.max(rawW, 174) : rawW;
  const h = lines === 1 ? 38 : lines === 2 ? 54 : 70;
  return { w, h };
}

function estimateBraceLabelSize(label: string): { w: number; h: number } {
  const len = label.trim().length;
  const lines = Math.max(1, Math.min(2, Math.ceil(len / 18)));
  const w = Math.min(182, Math.max(114, Math.ceil(len / lines) * 8.6 + 28));
  const h = lines === 1 ? 40 : 56;
  return { w, h };
}

const V_GAP_LEAF = 13;
const V_GAP_TOP_BRANCH = 26;
const H_GAP_ROOT = 88;
const H_GAP_CHILD = 56;

function measureSubtreeHeight(
  node: MindMapNode,
  depth: number,
  collapsedIds: Set<string>
): number {
  const { h } = estimateNodeSize(node.label, depth, Boolean(node.drillDownMapId));
  const children = node.children;
  if (!children || children.length === 0 || collapsedIds.has(node.id)) {
    return h;
  }
  let sum = 0;
  for (let i = 0; i < children.length; i++) {
    sum += measureSubtreeHeight(children[i], depth + 1, collapsedIds);
    if (i < children.length - 1) sum += V_GAP_LEAF;
  }
  return Math.max(h, sum);
}

function buildCurlyBracePath(
  side: 'right' | 'left',
  x: number,
  yTop: number,
  yBottom: number
): string {
  const dir = side === 'right' ? 1 : -1;
  const yMid = (yTop + yBottom) / 2;
  const span = Math.max(24, yBottom - yTop);
  const r = Math.min(13, span * 0.14);
  const tip = 14;
  const xSpine = x + dir * (tip * 0.55);
  const xTip = x + dir * tip;

  return [
    `M ${x} ${yTop}`,
    `Q ${xSpine} ${yTop}, ${xSpine} ${yTop + r}`,
    `L ${xSpine} ${yMid - r}`,
    `Q ${xSpine} ${yMid}, ${xTip} ${yMid}`,
    `Q ${xSpine} ${yMid}, ${xSpine} ${yMid + r}`,
    `L ${xSpine} ${yBottom - r}`,
    `Q ${xSpine} ${yBottom}, ${x} ${yBottom}`,
  ].join(' ');
}

export function computeMindMapLayout(
  map: MindMapSpec,
  collapsedIds: Set<string>
): ComputedMindMapLayout {
  const centerW = 204;
  const centerH = 84;
  const rawCenter = { x: -centerW / 2, y: -centerH / 2, w: centerW, h: centerH, cx: 0, cy: 0 };

  const rawNodes: PositionedNode[] = [];
  const rawEdges: PositionedEdge[] = [];
  const rawBraces: PositionedBrace[] = [];

  // Track subtree extreme X and Y for brace attachment
  interface SubtreeBounds {
    minX: number;
    maxX: number;
    minY: number;
    maxY: number;
  }

  function placeNode(
    node: MindMapNode,
    side: 'right' | 'left',
    depth: number,
    rootBranchId: string,
    anchorX: number, // inner edge X closest to center
    topY: number,
    subtreeH: number,
    parentEdgeX: number,
    parentEdgeY: number
  ): SubtreeBounds {
    const hasDrillDown = Boolean(node.drillDownMapId);
    const { w, h } = estimateNodeSize(node.label, depth, hasDrillDown);
    const cy = topY + subtreeH / 2;
    const y = cy - h / 2;
    const x = side === 'right' ? anchorX : anchorX - w;
    const cx = x + w / 2;

    const children = node.children ?? [];
    const hasChildren = children.length > 0;
    const isCollapsed = hasChildren && collapsedIds.has(node.id);

    rawNodes.push({
      id: node.id,
      node,
      side,
      depth,
      rootBranchId,
      x,
      y,
      w,
      h,
      cx,
      cy,
      hasChildren,
      isCollapsed,
      descendantCount: countDescendants(node),
    });

    const nodeInnerX = side === 'right' ? x : x + w;
    const nodeOuterX = side === 'right' ? x + w : x;

    rawEdges.push({
      id: `edge-${node.id}`,
      fromX: parentEdgeX,
      fromY: parentEdgeY,
      toX: nodeInnerX,
      toY: cy,
      tone: node.tone,
      depth,
      rootBranchId,
      targetNodeId: node.id,
    });

    let bounds: SubtreeBounds = {
      minX: x - (hasDrillDown && side === 'left' ? 38 : 0),
      maxX: x + w + (hasDrillDown && side === 'right' ? 38 : 0),
      minY: y,
      maxY: y + h,
    };

    if (hasChildren && !isCollapsed) {
      const childHeights = children.map((c) =>
        measureSubtreeHeight(c, depth + 1, collapsedIds)
      );
      const totalChildrenH =
        childHeights.reduce((a, b) => a + b, 0) + (children.length - 1) * V_GAP_LEAF;

      let cursorY = cy - totalChildrenH / 2;
      const nextAnchorX =
        side === 'right' ? nodeOuterX + H_GAP_CHILD : nodeOuterX - H_GAP_CHILD;

      const childBoundsList: SubtreeBounds[] = [];

      for (let i = 0; i < children.length; i++) {
        const ch = children[i];
        const chH = childHeights[i];
        const chBounds = placeNode(
          ch,
          side,
          depth + 1,
          rootBranchId,
          nextAnchorX,
          cursorY,
          chH,
          nodeOuterX,
          cy
        );
        childBoundsList.push(chBounds);
        bounds = {
          minX: Math.min(bounds.minX, chBounds.minX),
          maxX: Math.max(bounds.maxX, chBounds.maxX),
          minY: Math.min(bounds.minY, chBounds.minY),
          maxY: Math.max(bounds.maxY, chBounds.maxY),
        };
        cursorY += chH + V_GAP_LEAF;
      }

      // Render optional curly brace wrapping specified sibling range
      if (node.brace && childBoundsList.length > 0) {
        const startIdx = Math.max(0, node.brace.startIndex ?? 0);
        const endIdx = Math.min(
          childBoundsList.length - 1,
          node.brace.endIndex ?? childBoundsList.length - 1
        );
        if (endIdx >= startIdx) {
          const slice = childBoundsList.slice(startIdx, endIdx + 1);
          const braceMinY = Math.min(...slice.map((b) => b.minY)) + 4;
          const braceMaxY = Math.max(...slice.map((b) => b.maxY)) - 4;
          const braceMidY = (braceMinY + braceMaxY) / 2;
          const braceTone = node.brace.tone ?? node.tone;

          const braceBaseX =
            side === 'right'
              ? Math.max(...slice.map((b) => b.maxX)) + 14
              : Math.min(...slice.map((b) => b.minX)) - 14;

          const bracePath = buildCurlyBracePath(side, braceBaseX, braceMinY, braceMaxY);
          const { w: capW, h: capH } = estimateBraceLabelSize(node.brace.label);
          const capX =
            side === 'right' ? braceBaseX + 24 : braceBaseX - 24 - capW;
          const capY = braceMidY - capH / 2;

          bounds = {
            minX: Math.min(bounds.minX, capX),
            maxX: Math.max(bounds.maxX, capX + capW),
            minY: Math.min(bounds.minY, capY),
            maxY: Math.max(bounds.maxY, capY + capH),
          };

          const positionedSubItems: PositionedBraceSubItem[] = [];
          const subLabels = node.brace.subItems ?? [];
          if (subLabels.length > 0) {
            const subGapY = 12;
            const subSizes = subLabels.map((lbl) => estimateBraceLabelSize(lbl));
            const totalSubH =
              subSizes.reduce((a, s) => a + s.h, 0) + (subLabels.length - 1) * subGapY;
            let subCursorY = braceMidY - totalSubH / 2;
            const capOuterX = side === 'right' ? capX + capW : capX;

            for (let j = 0; j < subLabels.length; j++) {
              const sw = subSizes[j].w;
              const sh = subSizes[j].h;
              const sx = side === 'right' ? capOuterX + 34 : capOuterX - 34 - sw;
              const sy = subCursorY;
              const scy = sy + sh / 2;
              const subInnerX = side === 'right' ? sx : sx + sw;

              positionedSubItems.push({
                id: `brace-sub-${node.id}-${j}`,
                label: subLabels[j],
                x: sx,
                y: sy,
                w: sw,
                h: sh,
                cx: sx + sw / 2,
                cy: scy,
                edgeFromX: capOuterX,
                edgeFromY: braceMidY,
                edgeToX: subInnerX,
                edgeToY: scy,
              });

              bounds = {
                minX: Math.min(bounds.minX, sx),
                maxX: Math.max(bounds.maxX, sx + sw),
                minY: Math.min(bounds.minY, sy),
                maxY: Math.max(bounds.maxY, sy + sh),
              };
              subCursorY += sh + subGapY;
            }
          }

          rawBraces.push({
            id: `brace-${node.id}`,
            side,
            tone: braceTone,
            rootBranchId,
            bracePath,
            label: node.brace.label,
            capsuleX: capX,
            capsuleY: capY,
            capsuleW: capW,
            capsuleH: capH,
            subItems: positionedSubItems,
          });
        }
      }
    }

    return bounds;
  }

  function layoutSide(branches: MindMapNode[], side: 'right' | 'left') {
    if (branches.length === 0) return;
    const heights = branches.map((b) => measureSubtreeHeight(b, 1, collapsedIds));
    const totalH =
      heights.reduce((a, b) => a + b, 0) + (branches.length - 1) * V_GAP_TOP_BRANCH;

    let cursorY = -totalH / 2;
    const rootEdgeX = side === 'right' ? centerW / 2 : -centerW / 2;
    const firstAnchorX =
      side === 'right' ? centerW / 2 + H_GAP_ROOT : -centerW / 2 - H_GAP_ROOT;

    for (let i = 0; i < branches.length; i++) {
      const branch = branches[i];
      const bH = heights[i];
      // Slight vertical spread of attachment points along the central capsule edge
      const ratio = branches.length === 1 ? 0 : i / (branches.length - 1) - 0.5;
      const rootEdgeY = ratio * (centerH * 0.44);

      placeNode(
        branch,
        side,
        1,
        branch.id,
        firstAnchorX,
        cursorY,
        bH,
        rootEdgeX,
        rootEdgeY
      );
      cursorY += bH + V_GAP_TOP_BRANCH;
    }
  }

  layoutSide(map.rightBranches, 'right');
  layoutSide(map.leftBranches, 'left');

  // Compute global bounding box across center, all nodes, and all braces
  let minX = rawCenter.x;
  let maxX = rawCenter.x + rawCenter.w;
  let minY = rawCenter.y;
  let maxY = rawCenter.y + rawCenter.h;

  for (const n of rawNodes) {
    const drillExtraL = n.node.drillDownMapId && n.side === 'left' ? 42 : 0;
    const drillExtraR = n.node.drillDownMapId && n.side === 'right' ? 42 : 0;
    minX = Math.min(minX, n.x - drillExtraL);
    maxX = Math.max(maxX, n.x + n.w + drillExtraR);
    minY = Math.min(minY, n.y);
    maxY = Math.max(maxY, n.y + n.h);
  }

  for (const b of rawBraces) {
    minX = Math.min(minX, b.capsuleX);
    maxX = Math.max(maxX, b.capsuleX + b.capsuleW);
    minY = Math.min(minY, b.capsuleY);
    maxY = Math.max(maxY, b.capsuleY + b.capsuleH);
    for (const s of b.subItems) {
      minX = Math.min(minX, s.x);
      maxX = Math.max(maxX, s.x + s.w);
      minY = Math.min(minY, s.y);
      maxY = Math.max(maxY, s.y + s.h);
    }
  }

  const padX = 76;
  const padY = 64;
  const shiftX = -minX + padX;
  const shiftY = -minY + padY;

  const width = Math.ceil(maxX - minX + padX * 2);
  const height = Math.ceil(maxY - minY + padY * 2);

  return {
    width,
    height,
    center: {
      x: rawCenter.x + shiftX,
      y: rawCenter.y + shiftY,
      w: rawCenter.w,
      h: rawCenter.h,
      cx: rawCenter.cx + shiftX,
      cy: rawCenter.cy + shiftY,
    },
    nodes: rawNodes.map((n) => ({
      ...n,
      x: n.x + shiftX,
      y: n.y + shiftY,
      cx: n.cx + shiftX,
      cy: n.cy + shiftY,
    })),
    edges: rawEdges.map((e) => ({
      ...e,
      fromX: e.fromX + shiftX,
      fromY: e.fromY + shiftY,
      toX: e.toX + shiftX,
      toY: e.toY + shiftY,
    })),
    braces: rawBraces.map((b) => ({
      ...b,
      bracePath: b.bracePath.replace(
        /(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g,
        (_, xStr, yStr) =>
          `${(Number(xStr) + shiftX).toFixed(1)} ${(Number(yStr) + shiftY).toFixed(1)}`
      ),
      capsuleX: b.capsuleX + shiftX,
      capsuleY: b.capsuleY + shiftY,
      subItems: b.subItems.map((s) => ({
        ...s,
        x: s.x + shiftX,
        y: s.y + shiftY,
        cx: s.cx + shiftX,
        cy: s.cy + shiftY,
        edgeFromX: s.edgeFromX + shiftX,
        edgeFromY: s.edgeFromY + shiftY,
        edgeToX: s.edgeToX + shiftX,
        edgeToY: s.edgeToY + shiftY,
      })),
    })),
  };
}
