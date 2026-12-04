import type { ReactNode } from "react";

export type SceneKind = "forest" | "fog" | "library" | "field" | "portrait";

/** Sammy himself, drawn in a 300x190 box with his belly on the bottom edge. */
export function Slug({
  x = 0,
  y = 0,
  scale = 1,
  glasses = false,
}: {
  x?: number;
  y?: number;
  scale?: number;
  glasses?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g fill="none" stroke="var(--slug-deep)" strokeWidth="9" strokeLinecap="round">
        <path d="M232 70 Q224 46 220 26" />
        <path d="M252 68 Q260 44 266 24" />
      </g>
      <path
        d="M22 178 C8 160 56 124 120 120 C170 117 198 112 213 82 C222 60 252 54 264 76 C278 102 264 142 240 162 C224 176 180 182 120 182 C80 182 40 186 22 178 Z"
        fill="var(--slug)"
        stroke="var(--ink)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M96 132 C120 122 168 122 186 134 C176 150 120 154 96 132 Z"
        fill="var(--slug-deep)"
        opacity="0.55"
      />
      <g fill="var(--slug-deep)" opacity="0.6">
        <circle cx="70" cy="160" r="5" />
        <circle cx="140" cy="166" r="4" />
        <circle cx="200" cy="158" r="5" />
      </g>
      <g stroke="var(--ink)" strokeWidth="4" fill="var(--paper)">
        <circle cx="219" cy="22" r="12" />
        <circle cx="267" cy="20" r="12" />
      </g>
      <g fill="var(--ink)">
        <circle cx="222" cy="23" r="5" />
        <circle cx="270" cy="21" r="5" />
      </g>
      {glasses ? (
        <g fill="none" stroke="var(--redwood)" strokeWidth="4">
          <circle cx="219" cy="22" r="17" />
          <circle cx="267" cy="20" r="17" />
          <path d="M236 21 L250 20" />
        </g>
      ) : null}
      <path
        d="M236 108 Q250 120 264 106"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="232" cy="100" r="6" fill="var(--redwood)" opacity="0.35" />
    </g>
  );
}

function Tree({ x, base, h, w, faded = false }: { x: number; base: number; h: number; w: number; faded?: boolean }) {
  const top = base - h;
  return (
    <g opacity={faded ? 0.45 : 1}>
      <rect x={x - w / 2} y={top + h * 0.25} width={w} height={h * 0.75} fill="var(--redwood)" />
      <polygon
        points={`${x},${top} ${x + w * 2.4},${top + h * 0.34} ${x - w * 2.4},${top + h * 0.34}`}
        fill="var(--fern)"
      />
      <polygon
        points={`${x},${top + h * 0.16} ${x + w * 3},${top + h * 0.56} ${x - w * 3},${top + h * 0.56}`}
        fill="var(--fern)"
      />
    </g>
  );
}

function Fern({ x, y }: { x: number; y: number }) {
  return (
    <g stroke="var(--fern)" strokeWidth="6" strokeLinecap="round" fill="none">
      <path d={`M${x} ${y} q-26 -30 -44 -26`} />
      <path d={`M${x} ${y} q-6 -40 -2 -52`} />
      <path d={`M${x} ${y} q26 -30 46 -24`} />
    </g>
  );
}

const scenes: Record<SceneKind, () => ReactNode> = {
  forest: () => (
    <>
      <rect width="600" height="400" fill="var(--sky)" />
      <circle cx="486" cy="84" r="46" fill="var(--slug)" />
      <path d="M0 250 Q150 222 300 246 T600 236 V400 H0 Z" fill="var(--ink)" opacity="0.25" />
      <Tree x={70} base={340} h={330} w={30} />
      <Tree x={190} base={330} h={250} w={22} faded />
      <Tree x={540} base={340} h={300} w={28} />
      <Tree x={420} base={330} h={220} w={20} faded />
      <path d="M0 322 Q300 296 600 322 V400 H0 Z" fill="var(--moss)" />
      <rect x="150" y="318" width="330" height="46" rx="23" fill="var(--redwood)" />
      <circle cx="468" cy="341" r="15" fill="var(--paper)" opacity="0.5" />
      <Slug x={170} y={140} scale={0.98} glasses />
      <Fern x={110} y={372} />
      <Fern x={520} y={376} />
    </>
  ),
  fog: () => (
    <>
      <rect width="600" height="400" fill="var(--muted)" />
      <Tree x={90} base={350} h={340} w={30} faded />
      <Tree x={250} base={350} h={300} w={26} faded />
      <Tree x={400} base={350} h={340} w={30} faded />
      <Tree x={540} base={350} h={280} w={24} faded />
      <g fill="var(--paper)" opacity="0.75">
        <ellipse cx="150" cy="170" rx="240" ry="26" />
        <ellipse cx="440" cy="230" rx="260" ry="30" />
        <ellipse cx="220" cy="290" rx="280" ry="24" />
      </g>
      <path d="M0 340 Q300 320 600 340 V400 H0 Z" fill="var(--moss)" />
      <path
        d="M20 372 q20 -10 40 0 t40 0 t40 0 t40 0 t40 0"
        fill="none"
        stroke="var(--slug)"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <Slug x={230} y={258} scale={0.6} />
    </>
  ),
  library: () => (
    <>
      <rect width="600" height="400" fill="var(--ink)" />
      <rect x="350" y="40" width="200" height="190" rx="10" fill="var(--sky)" opacity="0.35" />
      <Tree x={400} base={230} h={170} w={14} faded />
      <Tree x={490} base={230} h={150} w={14} faded />
      <polygon points="90,110 230,330 -50,330" fill="var(--slug)" opacity="0.22" />
      <path d="M90 300 V120" stroke="var(--redwood)" strokeWidth="8" />
      <path d="M60 120 h60 l-12 -34 h-36 Z" fill="var(--slug)" />
      <Slug x={180} y={128} scale={0.94} glasses />
      <rect x="0" y="300" width="600" height="100" fill="var(--redwood)" />
      <g>
        <rect x="430" y="270" width="120" height="30" rx="4" fill="var(--fern)" />
        <rect x="440" y="244" width="100" height="26" rx="4" fill="var(--slug)" />
        <rect x="436" y="218" width="110" height="26" rx="4" fill="var(--paper)" />
        <rect x="446" y="194" width="90" height="24" rx="4" fill="var(--moss)" />
        <rect x="120" y="274" width="110" height="26" rx="4" fill="var(--paper)" />
        <rect x="130" y="250" width="90" height="24" rx="4" fill="var(--fern)" />
      </g>
    </>
  ),
  field: () => (
    <>
      <rect width="600" height="400" fill="var(--sky)" />
      <rect y="170" width="600" height="70" fill="var(--ink)" opacity="0.8" />
      <path d="M0 230 Q300 170 600 220 V400 H0 Z" fill="var(--moss)" />
      <path d="M0 330 Q300 300 600 334 V400 H0 Z" fill="var(--fern)" opacity="0.5" />
      <Slug x={130} y={150} scale={1} />
      <path d="M430 330 V150" stroke="var(--redwood)" strokeWidth="8" strokeLinecap="round" />
      <polygon points="434,154 540,184 434,214" fill="var(--ink)" />
      <polygon points="434,172 492,184 434,196" fill="var(--slug)" />
      <g>
        <circle cx="80" cy="70" r="8" fill="var(--slug)" />
        <circle cx="190" cy="40" r="6" fill="var(--ink)" />
        <circle cx="300" cy="90" r="7" fill="var(--redwood)" />
        <circle cx="520" cy="60" r="8" fill="var(--slug)" />
        <circle cx="560" cy="120" r="6" fill="var(--fern)" />
        <circle cx="40" cy="140" r="6" fill="var(--ink)" />
        <rect x="240" y="30" width="12" height="12" fill="var(--fern)" transform="rotate(20 246 36)" />
        <rect x="400" y="50" width="12" height="12" fill="var(--slug)" transform="rotate(-15 406 56)" />
      </g>
    </>
  ),
  portrait: () => (
    <>
      <rect width="600" height="400" fill="var(--ink)" />
      <circle cx="300" cy="210" r="170" fill="var(--slug)" opacity="0.18" />
      <Slug x={110} y={70} scale={1.35} glasses />
      <path d="M0 330 Q300 300 600 330 V400 H0 Z" fill="var(--fern)" />
      <Fern x={70} y={350} />
      <Fern x={540} y={352} />
    </>
  ),
};

export function Scene({
  kind,
  label,
  className,
}: {
  kind: SceneKind;
  label: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 600 400"
      role="img"
      aria-label={label}
      preserveAspectRatio="xMidYMid slice"
      className={className}
    >
      {scenes[kind]()}
    </svg>
  );
}
