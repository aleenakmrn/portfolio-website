import type { ResearchMapBranch } from '@/lib/caseStudies';

type MindMapData = {
  center: string[];
  meta: string;
  branches: ResearchMapBranch[];
};

const VIEW_W = 1100;
const VIEW_H = 600;

const CENTER = { x: 430, y: 248, w: 240, h: 104 };
const CENTER_Y = CENTER.y + CENTER.h / 2;

const BRANCH_W = 190;
const BRANCH_H = 56;
const LEAF_W = 186;
const LEAF_H = 48;

const LEFT_BRANCH_X = 212;
const RIGHT_BRANCH_X = 698;
const LEFT_LEAF_X = 0;
const RIGHT_LEAF_X = 914;
const LEFT_BRANCH_Y = [165, 435];
const RIGHT_BRANCH_Y = [105, 300, 495];
const LEAF_OFFSET = 55;

const BRANCH_FONT = 16.5;
const BRANCH_LH = 19;
const LEAF_FONT = 13.5;
const LEAF_LH = 17.5;

function wrapText(text: string, maxChars: number, maxLines: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let line = '';

  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (candidate.length <= maxChars || !line) {
      line = candidate;
    } else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);

  if (lines.length <= maxLines) return lines;

  const trimmed = lines.slice(0, maxLines);
  trimmed[maxLines - 1] = `${trimmed[maxLines - 1].replace(/[.,;:]$/, '')}…`;
  return trimmed;
}

function firstBaseline(cy: number, lineCount: number, lineHeight: number, fontSize: number) {
  return cy - ((lineCount - 1) * lineHeight) / 2 + fontSize * 0.34;
}

type BranchNode = {
  branch: ResearchMapBranch;
  side: 'left' | 'right';
  x: number;
  cy: number;
};

function leafCenters(cy: number, count: number) {
  if (count <= 1) return [cy];
  if (count === 2) return [cy - LEAF_OFFSET, cy + LEAF_OFFSET];
  const step = (LEAF_OFFSET * 2) / (count - 1);
  return Array.from({ length: count }, (_, index) => cy - LEAF_OFFSET + step * index);
}

export default function ResearchMindMap({ map }: { map: MindMapData }) {
  const leftBranches = map.branches.slice(0, 2);
  const rightBranches = map.branches.slice(2, 5);

  const branchNodes: BranchNode[] = [
    ...leftBranches.map((branch, index) => ({
      branch,
      side: 'left' as const,
      x: LEFT_BRANCH_X,
      cy: LEFT_BRANCH_Y[index],
    })),
    ...rightBranches.map((branch, index) => ({
      branch,
      side: 'right' as const,
      x: RIGHT_BRANCH_X,
      cy: RIGHT_BRANCH_Y[index],
    })),
  ];

  const ariaLabel = `Mind map: ${map.center.join(' ')}. ${map.branches
    .map((branch) => `${branch.label}: ${branch.leaves.join('; ')}`)
    .join('. ')}.`;

  const centerTitleLines = map.center;
  const centerTitleHeight = centerTitleLines.length * 27;
  const centerBlockHeight = centerTitleHeight + 22;
  const centerBlockTop = CENTER_Y - centerBlockHeight / 2;
  const centerTitleStart = centerBlockTop + 21;
  const centerMetaBaseline = centerBlockTop + centerTitleHeight + 21;

  return (
    <>
      <div className="mm-svg-wrap">
        <svg className="mm-svg" viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} role="img" aria-label={ariaLabel}>
          {branchNodes.map(({ branch, side, cy }) => {
            const d =
              side === 'left'
                ? `M ${CENTER.x} ${CENTER_Y} C 416 ${CENTER_Y} 416 ${cy} ${LEFT_BRANCH_X + BRANCH_W} ${cy}`
                : `M ${CENTER.x + CENTER.w} ${CENTER_Y} C 684 ${CENTER_Y} 684 ${cy} ${RIGHT_BRANCH_X} ${cy}`;
            return (
              <path
                key={`trunk-${branch.label}`}
                d={d}
                className={branch.accent ? 'mm-link mm-link-accent' : 'mm-link'}
              />
            );
          })}

          <rect x={CENTER.x} y={CENTER.y} width={CENTER.w} height={CENTER.h} className="mm-center-box" />
          <text className="mm-center-title" x={CENTER.x + CENTER.w / 2} textAnchor="middle">
            {centerTitleLines.map((line, index) => (
              <tspan key={line} x={CENTER.x + CENTER.w / 2} y={centerTitleStart + index * 27}>
                {line}
              </tspan>
            ))}
          </text>
          <text className="mm-center-meta" x={CENTER.x + CENTER.w / 2} y={centerMetaBaseline} textAnchor="middle">
            {map.meta}
          </text>

          {branchNodes.map(({ branch, side, x, cy }) => {
            const branchLines = wrapText(branch.label, 18, 2);
            const branchTextX = x + BRANCH_W / 2;
            const branchBaseline = firstBaseline(cy, branchLines.length, BRANCH_LH, BRANCH_FONT);
            const leafX = side === 'left' ? LEFT_LEAF_X : RIGHT_LEAF_X;
            const centers = leafCenters(cy, branch.leaves.length);

            return (
              <g key={branch.label}>
                {branch.leaves.map((leaf, index) => {
                  const leafCy = centers[index];
                  const leafTop = leafCy - LEAF_H / 2;
                  const branchEdgeX = side === 'left' ? x : x + BRANCH_W;
                  const leafEdgeX = side === 'left' ? leafX + LEAF_W : leafX;
                  const bendX = side === 'left' ? branchEdgeX - 14 : branchEdgeX + 14;
                  const leafLines = wrapText(leaf, 23, 2);
                  const leafBaseline = firstBaseline(leafCy, leafLines.length, LEAF_LH, LEAF_FONT);

                  return (
                    <g key={leaf}>
                      <path
                        d={`M ${branchEdgeX} ${cy} C ${bendX} ${cy} ${bendX} ${leafCy} ${leafEdgeX} ${leafCy}`}
                        className={branch.accent ? 'mm-link mm-link-accent' : 'mm-link'}
                      />
                      <circle cx={leafEdgeX} cy={leafCy} r={2.4} className="mm-leaf-anchor" />
                      <rect x={leafX} y={leafTop} width={LEAF_W} height={LEAF_H} className="mm-leaf-box" />
                      <text className="mm-leaf-label" x={leafX + LEAF_W / 2} textAnchor="middle">
                        {leafLines.map((line, lineIndex) => (
                          <tspan
                            key={line}
                            x={leafX + LEAF_W / 2}
                            y={leafBaseline + lineIndex * LEAF_LH}
                          >
                            {line}
                          </tspan>
                        ))}
                      </text>
                    </g>
                  );
                })}

                <circle
                  cx={side === 'left' ? x + BRANCH_W : x}
                  cy={cy}
                  r={3.2}
                  className={branch.accent ? 'mm-anchor mm-anchor-accent' : 'mm-anchor'}
                />
                <rect
                  x={x}
                  y={cy - BRANCH_H / 2}
                  width={BRANCH_W}
                  height={BRANCH_H}
                  className={branch.accent ? 'mm-branch-box mm-branch-box-accent' : 'mm-branch-box'}
                />
                <text
                  className={branch.accent ? 'mm-branch-label mm-branch-label-accent' : 'mm-branch-label'}
                  x={branchTextX}
                  textAnchor="middle"
                >
                  {branchLines.map((line, lineIndex) => (
                    <tspan key={line} x={branchTextX} y={branchBaseline + lineIndex * BRANCH_LH}>
                      {line}
                    </tspan>
                  ))}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <ol className="mm-stack">
        <li className="mm-stack-root">
          <b>{map.center.join(' ')}</b>
          <span>{map.meta}</span>
        </li>
        {map.branches.map((branch) => (
          <li
            key={branch.label}
            className={branch.accent ? 'mm-stack-branch is-accent' : 'mm-stack-branch'}
          >
            <b>{branch.label}</b>
            <ul>
              {branch.leaves.map((leaf) => (
                <li key={leaf}>{leaf}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </>
  );
}
