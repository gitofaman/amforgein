// Generic technical line drawings (half sections) of the four product types.
// Not customer drawings: shapes and letters only, no real dimensions.
import type { DrawingKey } from "../content";

type Pt = readonly [number, number];
const C = 120; // vertical centre-line
const mirror = (pts: readonly Pt[]): Pt[] => pts.map(([x, y]) => [2 * C - x, y] as const);
const d = (pts: readonly Pt[], close = false) =>
  `M${pts.map(([x, y]) => `${x} ${y}`).join("L")}${close ? "Z" : ""}`;

function Hatch({ id }: { id: string }) {
  return (
    <defs>
      <pattern id={id} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="5" className="dw-hatch" />
      </pattern>
    </defs>
  );
}

/** Horizontal dimension: extension lines from `from`, arrows, label above. */
function DimH({ x1, x2, y, from, label }: { x1: number; x2: number; y: number; from: number; label: string }) {
  const s = from > y ? 1 : -1; // extension lines run from the feature to just past the dimension line
  return (
    <g>
      <path className="dw-d" d={`M${x1} ${from - s * 3}V${y - s * 3}M${x2} ${from - s * 3}V${y - s * 3}M${x1} ${y}H${x2}`} />
      <path className="dw-a" d={`M${x1} ${y}l6 -2.2v4.4Z M${x2} ${y}l-6 -2.2v4.4Z`} />
      <text className="dw-t" x={(x1 + x2) / 2} y={y - 4} textAnchor="middle">
        {label}
      </text>
    </g>
  );
}

function DimV({ y1, y2, x, from, label }: { y1: number; y2: number; x: number; from: number; label: string }) {
  return (
    <g>
      <path className="dw-d" d={`M${from + 3} ${y1}H${x + 3}M${from + 3} ${y2}H${x + 3}M${x} ${y1}V${y2}`} />
      <path className="dw-a" d={`M${x} ${y1}l-2.2 6h4.4Z M${x} ${y2}l-2.2 -6h4.4Z`} />
      <text className="dw-t" x={x + 6} y={(y1 + y2) / 2 + 3}>
        {label}
      </text>
    </g>
  );
}

function CasingHead({ uid }: { uid: string }) {
  const outer: Pt[] = [
    [156, 30], [200, 30], [200, 52], [170, 52], [170, 85], [205, 85], [205, 78], [213, 78],
    [213, 122], [205, 122], [205, 115], [170, 115], [170, 150], [164, 150], [164, 170], [148, 170],
  ];
  const inner: Pt[] = [[148, 170], [148, 72], [156, 30]];
  const left: Pt[] = [[C, 30], ...mirror(outer.slice(1, -1)), [C, 170]];
  const h = `h-casing-${uid}`;
  return (
    <>
      <Hatch id={h} />
      <path d={d([...outer, ...inner.slice(1, -1)], true)} fill={`url(#${h})`} className="dw-fill" />
      <path className="dw-o" d={`${d(outer)}${d(inner)}`} />
      <rect className="dw-gap" x="147" y="93" width="67.5" height="14" />
      <path className="dw-o" d="M148 93H213M148 107H213" />
      <path className="dw-o" d={d(left)} />
      <path className="dw-c" d="M120 20V180M16 100H224" />
      <DimH x1={40} x2={200} y={16} from={30} label="Ø A" />
    </>
  );
}

function ValveBody({ uid }: { uid: string }) {
  const outer: Pt[] = [
    [144, 30], [172, 30], [172, 44], [156, 44], [156, 70], [176, 78], [176, 92], [210, 92], [210, 80],
    [220, 80], [220, 140], [210, 140], [210, 128], [176, 128], [176, 142], [160, 154], [120, 154],
  ];
  const inner: Pt[] = [[120, 140], [160, 140], [160, 76], [144, 70], [144, 30]];
  const left: Pt[] = [[C, 30], ...mirror(outer.slice(1, -1)), [C, 154]];
  const h = `h-valve-${uid}`;
  return (
    <>
      <Hatch id={h} />
      <path d={d([...outer, ...inner.slice(0, -1)], true)} fill={`url(#${h})`} className="dw-fill" />
      <path className="dw-o" d={`${d(outer)}${d(inner)}`} />
      <rect className="dw-gap" x="159" y="99" width="62.5" height="22" />
      <path className="dw-o" d="M160 99H220M160 121H220" />
      <path className="dw-o" d={d(left)} />
      <path className="dw-c" d="M120 18V166M8 110H232" />
      <DimH x1={20} x2={220} y={176} from={140} label="L" />
    </>
  );
}

function Flange({ uid }: { uid: string }) {
  const section: Pt[] = [
    [140, 34], [150, 34], [150, 54], [168, 110], [204, 110], [204, 140], [170, 140], [170, 146], [140, 146],
  ];
  const left: Pt[] = [[C, 34], [90, 34], [90, 54], [72, 110], [36, 110], [36, 140], [70, 140], [70, 146], [C, 146]];
  const h = `h-flange-${uid}`;
  return (
    <>
      <Hatch id={h} />
      <path d={d(section, true)} fill={`url(#${h})`} className="dw-fill" />
      <path className="dw-o" d={d(section, true)} />
      <rect className="dw-gap" x="184" y="109" width="8" height="32" />
      <path className="dw-o" d="M184 110V140M192 110V140" />
      <path className="dw-o" d={d(left)} />
      <path className="dw-h" d="M48 110V140M56 110V140" />
      <path className="dw-c" d="M120 22V158M188 104V146M52 104V146" />
      <DimH x1={36} x2={204} y={168} from={140} label="Ø D" />
    </>
  );
}

function Ring({ uid }: { uid: string }) {
  const h = `h-ring-${uid}`;
  return (
    <>
      <Hatch id={h} />
      <path d="M28 70H62V120H28ZM178 70H212V120H178Z" fill={`url(#${h})`} className="dw-fill" />
      <path className="dw-o" d="M28 70H62V120H28ZM178 70H212V120H178ZM62 70H178M62 120H178" />
      <path className="dw-c" d="M120 36V156" />
      <DimH x1={28} x2={212} y={48} from={70} label="Ø D" />
      <DimH x1={62} x2={178} y={144} from={120} label="Ø d" />
      <DimV y1={70} y2={120} x={226} from={212} label="H" />
    </>
  );
}

const LABELS: Record<DrawingKey, string> = {
  casing: "Line drawing of a casing head, half section",
  valve: "Line drawing of a forged valve body, half section",
  flange: "Line drawing of a weld-neck flange, half section",
  ring: "Line drawing of a forged ring, section",
};

export function Drawing({ kind, uid, className = "" }: { kind: DrawingKey; uid: string; className?: string }) {
  return (
    <svg viewBox="0 0 240 190" className={`dwg ${className}`} role="img" aria-label={LABELS[kind]}>
      {kind === "casing" && <CasingHead uid={uid} />}
      {kind === "valve" && <ValveBody uid={uid} />}
      {kind === "flange" && <Flange uid={uid} />}
      {kind === "ring" && <Ring uid={uid} />}
    </svg>
  );
}
