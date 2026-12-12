// Isometric objects for the service cards. Each one is a stack of rounded
// plates; repeating a plate a few pixels lower gives it thickness.

const ISO = "matrix(0.866 0.5 -0.866 0.5 0 0)";

type PlateProps = {
  x?: number;
  y?: number;
  z?: number;
  w: number;
  h: number;
  r?: number;
  depth?: number;
  fill: string;
  side: string;
  children?: React.ReactNode;
};

function Plate({ x = 0, y = 0, z = 0, w, h, r = 12, depth = 10, fill, side, children }: PlateProps) {
  const rect = { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: r };
  return (
    <g transform={`translate(0 ${-z})`}>
      {Array.from({ length: depth }, (_, i) => (
        <g key={i} transform={`translate(0 ${depth - i})`}>
          <rect {...rect} transform={ISO} fill={side} />
        </g>
      ))}
      <g transform={ISO}>
        <rect {...rect} fill={fill} stroke="#fff" strokeOpacity={0.55} />
        {children}
      </g>
    </g>
  );
}

function Frame({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <svg viewBox="-150 -130 300 260" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-silver`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fdfdfd" />
          <stop offset="0.5" stopColor="#d3d4da" />
          <stop offset="1" stopColor="#a9abb4" />
        </linearGradient>
        <linearGradient id={`${id}-dark`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5c5c62" />
          <stop offset="1" stopColor="#2b2b2f" />
        </linearGradient>
        <linearGradient id={`${id}-lime`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f5ff7d" />
          <stop offset="1" stopColor="#c9d420" />
        </linearGradient>
        <linearGradient id={`${id}-orange`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffb071" />
          <stop offset="1" stopColor="#eb731c" />
        </linearGradient>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" stopColor="#fff" stopOpacity="0.2" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse rx="150" ry="125" fill={`url(#${id}-glow)`} />
      {children}
    </svg>
  );
}

export function WebsiteArt() {
  const c = (name: string) => `url(#web-${name})`;
  return (
    <Frame id="web">
      <Plate w={172} h={132} z={-34} r={16} depth={12} fill={c("dark")} side="#1f1f22" />
      <Plate w={172} h={132} z={4} r={16} depth={12} fill={c("silver")} side="#85878f">
        <rect x={-70} y={-24} width={62} height={74} rx={8} fill="#fff" opacity={0.75} />
        <rect x={4} y={-24} width={66} height={10} rx={5} fill="#6d6f77" />
        <rect x={4} y={-6} width={48} height={8} rx={4} fill="#9a9ca5" />
        <rect x={4} y={10} width={56} height={8} rx={4} fill="#9a9ca5" />
      </Plate>
      <Plate w={148} h={22} y={-48} z={18} r={8} depth={8} fill={c("lime")} side="#98a114">
        <circle cx={-62} cy={-48} r={4} fill="#131400" />
        <circle cx={-48} cy={-48} r={4} fill="#131400" />
      </Plate>
      <Plate w={46} h={20} x={28} y={40} z={16} r={10} depth={7} fill={c("dark")} side="#1f1f22" />
    </Frame>
  );
}

export function BrandingArt() {
  const c = (name: string) => `url(#brand-${name})`;
  return (
    <Frame id="brand">
      <Plate w={118} h={118} z={-50} r={22} depth={13} fill={c("silver")} side="#85878f" />
      <Plate w={118} h={118} z={-22} r={22} depth={13} fill={c("dark")} side="#1f1f22" />
      <Plate w={118} h={118} z={6} r={22} depth={13} fill={c("orange")} side="#a84c0c" />
      <Plate w={118} h={118} z={34} r={22} depth={13} fill={c("silver")} side="#85878f">
        <path d="M-32 -24 L0 28 L32 -24" fill="none" stroke="#2b2b2f" strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" />
      </Plate>
    </Frame>
  );
}

export function PresenceArt() {
  const c = (name: string) => `url(#pin-${name})`;
  return (
    <Frame id="pin">
      <Plate w={168} h={168} z={-44} r={20} depth={12} fill={c("silver")} side="#85878f">
        <path d="M-84 -30 H10 V84 M10 20 H84 M44 -84 V20" fill="none" stroke="#fff" strokeWidth={12} />
        <rect x={-70} y={-16} width={64} height={34} rx={6} fill="#b9bbc3" />
        <rect x={26} y={36} width={44} height={34} rx={6} fill={c("lime")} />
      </Plate>
      <ellipse cx="0" cy="44" rx="24" ry="11" fill="#000" opacity="0.28" />
      <path d="M0 44 C-14 14 -50 -8 -50 -46 A50 50 0 0 1 50 -46 C50 -8 14 14 0 44Z" fill="#a84c0c" transform="translate(7 3)" />
      <path d="M0 44 C-14 14 -50 -8 -50 -46 A50 50 0 0 1 50 -46 C50 -8 14 14 0 44Z" fill={c("orange")} />
      <circle cx="3" cy="-44" r="23" fill="#85878f" />
      <circle cx="0" cy="-46" r="23" fill={c("silver")} />
    </Frame>
  );
}

export function AppArt() {
  const c = (name: string) => `url(#app-${name})`;
  const tiles = [
    [-22, -52], [22, -52], [-22, -10], [22, 32],
  ];
  return (
    <Frame id="app">
      <Plate w={112} h={198} z={-22} r={24} depth={18} fill={c("silver")} side="#85878f">
        <rect x={-48} y={-91} width={96} height={182} rx={18} fill={c("dark")} />
        {tiles.map(([x, y]) => (
          <rect key={`${x}${y}`} x={x - 16} y={y - 16} width={32} height={32} rx={9} fill="#77787f" />
        ))}
        <rect x={-16} y={78} width={32} height={4} rx={2} fill="#fff" opacity={0.7} />
      </Plate>
      <Plate w={36} h={36} x={22} y={-10} z={18} r={10} depth={12} fill={c("lime")} side="#98a114" />
      <Plate w={36} h={36} x={-22} y={32} z={4} r={10} depth={12} fill={c("orange")} side="#a84c0c" />
    </Frame>
  );
}
