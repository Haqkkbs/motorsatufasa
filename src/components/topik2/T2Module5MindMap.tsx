import React, { useMemo, useState } from 'react';
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  ChevronRight,
  ChevronDown,
  ArrowRight,
} from 'lucide-react';
import { MindMapNode } from '../../data/motorData';
import { T2_MINDMAP } from '../../data/topik2Data';

interface T2Module5MindMapProps {
  onNavigateModule: (moduleId: string) => void;
}

interface PositionedNode {
  node: MindMapNode;
  depth: number;
  x: number;
  y: number;
  width: number;
  height: number;
  parentId: string | null;
}

const BRANCH_PALETTE = [
  { stroke: '#4F46E5', dot: '#4F46E5' },
  { stroke: '#0D9488', dot: '#0D9488' },
  { stroke: '#D97706', dot: '#D97706' },
  { stroke: '#0284C7', dot: '#0284C7' },
  { stroke: '#7C3AED', dot: '#7C3AED' },
  { stroke: '#E11D48', dot: '#E11D48' },
];

function collectAllNodes(root: MindMapNode): MindMapNode[] {
  const list: MindMapNode[] = [root];
  for (const child of root.children) {
    list.push(...collectAllNodes(child));
  }
  return list;
}

function truncateLabel(text: string, maxLen: number): string {
  return text.length > maxLen ? `${text.slice(0, maxLen - 1)}…` : text;
}

export const T2Module5MindMap: React.FC<T2Module5MindMapProps> = ({
  onNavigateModule,
}) => {
  const [collapsedIds, setCollapsedIds] = useState<Record<string, boolean>>({});
  const [selectedNodeId, setSelectedNodeId] = useState<string>(T2_MINDMAP.id);
  const [zoom, setZoom] = useState<number>(1);

  const activeTree = T2_MINDMAP;

  const allNodes = useMemo(() => collectAllNodes(activeTree), [activeTree]);
  const selectedNode =
    allNodes.find((n) => n.id === selectedNodeId) || activeTree;

  const layout = useMemo(() => {
    const positions: PositionedNode[] = [];
    const ROW_GAP = 64;
    const COL_X = [40, 355, 675];
    const WIDTHS = [245, 245, 255];
    const HEIGHT = 46;

    let leafCursor = 0;

    const placeNode = (
      node: MindMapNode,
      depth: number,
      parentId: string | null
    ): number => {
      const isCollapsed = Boolean(collapsedIds[node.id]);
      const visibleChildren = isCollapsed ? [] : node.children;

      let centerY: number;
      if (visibleChildren.length === 0) {
        centerY = 56 + leafCursor * ROW_GAP;
        leafCursor += 1;
      } else {
        const childYs = visibleChildren.map((ch) =>
          placeNode(ch, Math.min(depth + 1, 2), node.id)
        );
        centerY = (childYs[0] + childYs[childYs.length - 1]) / 2;
      }

      positions.push({
        node,
        depth,
        x: COL_X[depth],
        y: centerY - HEIGHT / 2,
        width: WIDTHS[depth],
        height: HEIGHT,
        parentId,
      });

      return centerY;
    };

    placeNode(activeTree, 0, null);
    const totalHeight = Math.max(400, 56 + leafCursor * ROW_GAP + 30);
    return { positions, totalWidth: 970, totalHeight };
  }, [activeTree, collapsedIds]);

  const posMap = useMemo(() => {
    const map = new Map<string, PositionedNode>();
    for (const p of layout.positions) {
      map.set(p.node.id, p);
    }
    return map;
  }, [layout.positions]);

  const toggleCollapse = (id: string) => {
    setCollapsedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAll = () => setCollapsedIds({});
  const collapseLevel1 = () => {
    const next: Record<string, boolean> = {};
    for (const ch of activeTree.children) {
      if (ch.children.length > 0) next[ch.id] = true;
    }
    setCollapsedIds(next);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
            Topik 2 · Modul 05
          </span>
          <span aria-hidden="true">·</span>
          <span>Ringkasan Visual Keseluruhan Topik (2.1 – 2.5)</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Peta Minda Interaktif Topik 2
        </h1>

        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Klik mana-mana nod konsep perlindungan, jenis kawalan atau komponen untuk menyemak isi penting nota PDF dan melompat terus ke modul pembelajaran berkaitan.
        </p>
      </section>

      {/* Interactive Mind Map Stage + Node Inspector */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={expandAll}
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-indigo-400 cursor-pointer whitespace-nowrap"
              >
                Kembang Semua
              </button>
              <button
                type="button"
                onClick={collapseLevel1}
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-indigo-400 cursor-pointer whitespace-nowrap"
              >
                Ringkaskan Cabang
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setZoom((z) => Math.max(0.7, Number((z - 0.1).toFixed(2))))
                }
                aria-label="Kecilkan paparan"
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-indigo-400 cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="font-mono text-xs sm:text-sm tabular-nums text-slate-600 dark:text-slate-300 w-12 text-center">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() =>
                  setZoom((z) => Math.min(1.4, Number((z + 0.1).toFixed(2))))
                }
                aria-label="Besarkan paparan"
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-indigo-400 cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                aria-label="Set semula zum"
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-indigo-400 cursor-pointer"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* SVG Mind Map Canvas */}
          <div className="overflow-auto max-h-[620px] p-4 bg-[#F8FAFE] dark:bg-[#0B1121]">
            <div
              style={{
                width: `${layout.totalWidth * zoom}px`,
                height: `${layout.totalHeight * zoom}px`,
              }}
              className="mx-auto"
            >
              <svg
                viewBox={`0 0 ${layout.totalWidth} ${layout.totalHeight}`}
                className="w-full h-full select-none"
                role="img"
                aria-label={`Peta minda interaktif bagi ${activeTree.label}`}
              >
                {layout.positions.map((pos) => {
                  if (!pos.parentId) return null;
                  const parent = posMap.get(pos.parentId);
                  if (!parent) return null;
                  const x1 = parent.x + parent.width;
                  const y1 = parent.y + parent.height / 2;
                  const x2 = pos.x;
                  const y2 = pos.y + pos.height / 2;
                  const midX = (x1 + x2) / 2;
                  const palette =
                    BRANCH_PALETTE[pos.node.colorIndex % BRANCH_PALETTE.length];
                  const isHighlighted =
                    selectedNode.id === pos.node.id ||
                    selectedNode.id === pos.parentId;

                  return (
                    <path
                      key={`edge-${pos.parentId}-${pos.node.id}`}
                      d={`M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`}
                      fill="none"
                      stroke={palette.stroke}
                      strokeWidth={isHighlighted ? 3 : 2}
                      strokeOpacity={isHighlighted ? 0.95 : 0.45}
                    />
                  );
                })}

                {layout.positions.map((pos) => {
                  const { node, depth, x, y, width, height } = pos;
                  const palette =
                    BRANCH_PALETTE[node.colorIndex % BRANCH_PALETTE.length];
                  const isSelected = selectedNode.id === node.id;
                  const hasChildren = node.children.length > 0;
                  const isCollapsed = Boolean(collapsedIds[node.id]);

                  return (
                    <g key={node.id} className="cursor-pointer">
                      <rect
                        x={x}
                        y={y}
                        width={width}
                        height={height}
                        rx={depth === 0 ? 14 : 11}
                        onClick={() => setSelectedNodeId(node.id)}
                        className={
                          depth === 0
                            ? 'fill-indigo-700 dark:fill-indigo-600'
                            : isSelected
                              ? 'fill-indigo-50 dark:fill-indigo-950'
                              : 'fill-white dark:fill-slate-900'
                        }
                        stroke={
                          depth === 0
                            ? '#4338CA'
                            : isSelected
                              ? palette.stroke
                              : '#CBD5E1'
                        }
                        strokeWidth={isSelected || depth === 0 ? 2.6 : 1.5}
                      />

                      {depth > 0 && (
                        <circle
                          cx={x + 16}
                          cy={y + height / 2}
                          r={5}
                          fill={palette.dot}
                          onClick={() => setSelectedNodeId(node.id)}
                        />
                      )}

                      <text
                        x={depth === 0 ? x + 16 : x + 30}
                        y={y + height / 2 + 5}
                        onClick={() => setSelectedNodeId(node.id)}
                        className={
                          depth === 0
                            ? 'fill-white font-display text-[14px] font-bold'
                            : 'fill-slate-900 dark:fill-slate-100 font-sans text-[13px] font-semibold'
                        }
                      >
                        {truncateLabel(node.label, depth === 0 ? 27 : 26)}
                      </text>

                      {hasChildren && depth > 0 && (
                        <g
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleCollapse(node.id);
                          }}
                        >
                          <circle
                            cx={x + width}
                            cy={y + height / 2}
                            r={11}
                            fill={palette.dot}
                            stroke="#FFFFFF"
                            strokeWidth={2}
                          />
                          <text
                            x={x + width}
                            y={y + height / 2 + 4}
                            textAnchor="middle"
                            className="fill-white font-mono text-[12px] font-bold"
                          >
                            {isCollapsed ? `+` : `−`}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>

        {/* Right: Selected Node Detail Inspector */}
        <div className="xl:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
          <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
            <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
              Halaman {selectedNode.page}
            </span>
            <span>
              {selectedNode.children.length > 0
                ? `${selectedNode.children.length} sub-cabang`
                : 'Nod Perincian'}
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50 leading-snug">
            {selectedNode.label}
          </h2>

          <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {selectedNode.summary ||
              'Pilih sub-topik di bawah atau klik cabang lain untuk membaca nota ringkas.'}
          </p>

          {selectedNode.points.length > 0 && (
            <div className="space-y-2.5 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Isi Penting Nota:
              </div>
              <ul className="space-y-2 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                {selectedNode.points.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-1" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {selectedNode.children.length > 0 && (
            <div className="space-y-2 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Sub-topik Berkaitan (Klik untuk pilih):
              </div>
              <div className="space-y-1.5">
                {selectedNode.children.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      if (collapsedIds[selectedNode.id])
                        toggleCollapse(selectedNode.id);
                      setSelectedNodeId(ch.id);
                    }}
                    className="w-full text-left px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:border-indigo-400 text-sm font-medium text-slate-800 dark:text-slate-200 flex items-center justify-between gap-2 cursor-pointer interactive-transition"
                  >
                    <span className="truncate">{ch.label}</span>
                    <ChevronDown className="w-4 h-4 -rotate-90 text-slate-400 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {selectedNode.moduleTarget && (
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => onNavigateModule(selectedNode.moduleTarget!)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap"
              >
                Buka Modul Berkaitan
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Next Action */}
      <div className="flex justify-end pt-4 border-t border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onNavigateModule('t2-kuiz')}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-base font-semibold interactive-transition cursor-pointer whitespace-nowrap"
        >
          Seterusnya: Kuiz Formatif Topik 2
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
