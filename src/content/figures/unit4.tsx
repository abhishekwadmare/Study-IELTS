// Diagrams for Listening Unit 4 (places and directions), redrawn as SVG.
import type { ReactNode } from 'react'

const INK = '#0b2545'
const SOFT = '#e8eef7'
const BOX = '#ffffff'
const GREEN = '#7cc5a1'
const TREE = '#3f9a6b'
const WATER = '#9fd3f0'
const ROAD = '#c9d3e1'

function Panel({ label, children, vb = '0 0 300 170' }: { label: string; children: ReactNode; vb?: string }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-navy-900/10">
      <p className="bg-navy-900/[0.03] px-3 py-1.5 text-sm font-bold">{label}</p>
      <svg viewBox={vb} className="h-auto w-full" role="img" aria-label={label}>
        {children}
      </svg>
    </div>
  )
}

function Box({ x, y, w = 46, h = 30, text, bold }: { x: number; y: number; w?: number; h?: number; text: string; bold?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={5} fill={BOX} stroke={INK} strokeWidth={1.5} />
      <text x={x + w / 2} y={y + h / 2 + 4} textAnchor="middle" fontSize={bold ? 13 : 10} fontWeight={bold ? 700 : 500} fill={INK}>
        {text}
      </text>
    </g>
  )
}

function Tree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-3} y={0} width={6} height={18} fill="#7a5a3a" />
      <circle cx={0} cy={-8} r={14} fill={TREE} />
      <circle cx={-10} cy={-2} r={9} fill={TREE} />
      <circle cx={10} cy={-2} r={9} fill={TREE} />
    </g>
  )
}

const Txt = ({ x, y, children, size = 10, anchor = 'middle' as const, bold = false }: { x: number; y: number; children: ReactNode; size?: number; anchor?: 'start' | 'middle' | 'end'; bold?: boolean }) => (
  <text x={x} y={y} fontSize={size} textAnchor={anchor} fontWeight={bold ? 700 : 500} fill={INK}>
    {children}
  </text>
)

/** 1.1: six things you might see on a map. */
export function U4Places() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      <Panel label="A" vb="0 0 160 100">
        <rect width="160" height="100" fill={SOFT} />
        <path d="M20 85 L50 85 L120 25 L145 25" stroke={INK} strokeWidth="6" fill="none" strokeLinecap="round" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <line key={i} x1={52 + i * 10} y1={83 - i * 8.6} x2={60 + i * 10} y2={83 - i * 8.6} stroke="#fff" strokeWidth="2" />
        ))}
        <path d="M20 70 L50 70 L120 12 L145 12" stroke={INK} strokeWidth="2" fill="none" />
      </Panel>
      <Panel label="B" vb="0 0 160 100">
        <rect width="160" height="100" fill={SOFT} />
        <ellipse cx="80" cy="85" rx="55" ry="10" fill={WATER} stroke={INK} />
        <rect x="74" y="45" width="12" height="40" fill="#cbd5e1" stroke={INK} />
        <path d="M80 45 C60 20, 45 40, 40 80 M80 45 C100 20, 115 40, 120 80 M80 45 C80 15, 80 15, 80 10" stroke="#3aa0d8" strokeWidth="3" fill="none" />
      </Panel>
      <Panel label="C" vb="0 0 160 100">
        <rect width="160" height="100" fill="#eef6ff" />
        <path d="M0 95 C40 20, 120 20, 160 95 Z" fill={GREEN} stroke={INK} />
      </Panel>
      <Panel label="D" vb="0 0 160 100">
        <rect width="160" height="100" fill={GREEN} opacity="0.4" />
        <ellipse cx="80" cy="55" rx="62" ry="28" fill={WATER} stroke={INK} />
        {[40, 70, 100, 120, 55].map((x, i) => (
          <ellipse key={i} cx={x} cy={45 + (i % 3) * 10} rx="7" ry="4" fill={TREE} />
        ))}
      </Panel>
      <Panel label="E" vb="0 0 160 100">
        <rect width="160" height="100" fill={SOFT} />
        <rect x="65" y="8" width="30" height="78" rx="6" fill={INK} />
        <circle cx="80" cy="24" r="8" fill="#ef4444" />
        <circle cx="80" cy="47" r="8" fill="#f59e0b" />
        <circle cx="80" cy="70" r="8" fill="#22c55e" />
      </Panel>
      <Panel label="F" vb="0 0 160 100">
        <rect width="160" height="100" fill={GREEN} opacity="0.4" />
        <rect x="70" y="0" width="20" height="100" fill={ROAD} />
        <rect x="0" y="40" width="160" height="20" fill={ROAD} />
        <circle cx="80" cy="50" r="24" fill={ROAD} stroke={INK} />
        <circle cx="80" cy="50" r="12" fill={GREEN} stroke={INK} />
      </Panel>
    </div>
  )
}

/** 1.4: four location questions. */
export function U4Locate() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Panel label="1 Where is the gift shop?">
        <rect width="300" height="170" fill={SOFT} />
        <Box x={30} y={20} w={60} text="toilets" />
        <Box x={150} y={20} text="A" bold />
        <Box x={205} y={20} text="B" bold />
        <Box x={150} y={58} w={40} text="lifts" />
        <Box x={170} y={125} text="C" bold />
        <Txt x={120} y={150}>
          entrance
        </Txt>
        <path d="M120 160 L120 135" stroke={INK} strokeWidth="2" markerEnd="url(#arr)" />
      </Panel>
      <Panel label="2 Where can you buy stamps?">
        <rect width="300" height="170" fill="#e6f3ea" />
        <Box x={95} y={20} text="A" bold />
        <ellipse cx="185" cy="90" rx="55" ry="22" fill="#fff" stroke={INK} strokeDasharray="4 3" />
        <Tree x={185} y={70} />
        <Box x={235} y={30} text="B" bold />
        <path d="M40 95 c 20 -18, 70 -10, 70 10 c 0 20, -60 25, -75 5 z" fill={WATER} stroke={INK} />
        <Txt x={72} y={104}>
          pond
        </Txt>
        <path d="M25 70 L45 60 L65 70 Z" fill="#fff" stroke={INK} />
        <Box x={210} y={125} text="C" bold />
        <Txt x={120} y={163}>
          entrance
        </Txt>
      </Panel>
      <Panel label="3 What is the proposed location of the new bridge?">
        <rect width="300" height="170" fill={SOFT} />
        <path d="M40 110 Q150 10 260 110" fill="none" stroke={INK} />
        <Box x={30} y={70} text="A" bold />
        <Box x={127} y={70} text="B" bold />
        <Box x={225} y={70} text="C" bold />
        <rect x="0" y="125" width="300" height="34" fill={ROAD} />
        <line x1="0" y1="142" x2="300" y2="142" stroke="#fff" strokeWidth="2" strokeDasharray="12 8" />
        <Txt x={150} y={156} size={9}>
          motorway
        </Txt>
        <g transform="translate(275 25)">
          <circle r="13" fill="#fff" stroke={INK} />
          <path d="M0 -10 L4 0 L0 10 L-4 0 Z" fill={INK} />
          <Txt x={0} y={-16} size={9} bold>
            N
          </Txt>
          <Txt x={19} y={4} size={9} bold>
            E
          </Txt>
          <Txt x={-19} y={4} size={9} bold>
            W
          </Txt>
        </g>
      </Panel>
      <Panel label="4 Where is the ideal habitat for the Traviston Frog?">
        <rect width="300" height="170" fill="#e6f3ea" />
        {[40, 62, 84].map((x, i) => (
          <circle key={i} cx={x} cy={118 - (i % 2) * 8} r="18" fill={TREE} opacity={0.85} />
        ))}
        <Txt x={62} y={124} bold size={13}>
          A
        </Txt>
        <path d="M120 120 c 20 -25, 90 -20, 100 0 c 5 15, -80 25, -100 0 z" fill={WATER} stroke={INK} />
        <Txt x={170} y={124} bold size={13}>
          B
        </Txt>
        <Tree x={255} y={70} s={1.3} />
        <Txt x={255} y={63} bold size={13}>
          C
        </Txt>
      </Panel>
      <svg width="0" height="0" className="absolute">
        <defs>
          <marker id="arr" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
            <path d="M0 0 L8 4 L0 8 Z" fill={INK} />
          </marker>
        </defs>
      </svg>
    </div>
  )
}

function Streets({ route, arrowAt }: { route: string; arrowAt: [number, number, number] }) {
  const [ax, ay, rot] = arrowAt
  return (
    <>
      <rect width="300" height="170" fill={SOFT} />
      {/* streets */}
      <rect x="82" y="0" width="18" height="170" fill={ROAD} />
      <rect x="232" y="0" width="18" height="170" fill={ROAD} />
      <rect x="0" y="82" width="300" height="18" fill={ROAD} />
      <text x="91" y="40" fontSize="9" fill={INK} transform="rotate(-90 91 40)" textAnchor="middle">
        Bridge Street
      </text>
      <text x="241" y="140" fontSize="9" fill={INK} transform="rotate(-90 241 140)" textAnchor="middle">
        Queens Road
      </text>
      <Txt x={160} y={95} size={9}>
        Riverside Street
      </Txt>
      {/* traffic lights */}
      {[
        [78, 78],
        [104, 104],
        [228, 78],
        [254, 104],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3" fill="#ef4444" />
      ))}
      <Box x={20} y={115} w={52} text="Hotel" />
      <Box x={110} y={110} w={52} h={34} text="Post Office" />
      <Box x={172} y={110} w={52} h={34} text="" />
      <Box x={110} y={42} w={52} h={32} text="" />
      <Box x={172} y={42} w={52} h={32} text="Bank" />
      <Box x={172} y={6} w={52} h={32} text="" />
      <path d={route} fill="none" stroke="#0fa3a3" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M0 -7 L12 0 L0 7 Z" fill="#0fa3a3" transform={`translate(${ax} ${ay}) rotate(${rot})`} />
    </>
  )
}

/** 2.1: which diagram shows the directions? */
export function U4Directions() {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Panel label="A">
        <Streets route="M0 91 L241 91 L241 128 L228 128" arrowAt={[228, 128, 180]} />
      </Panel>
      <Panel label="B">
        <Streets route="M91 170 L91 91 L241 91 L241 22 L230 22" arrowAt={[228, 22, 180]} />
      </Panel>
      <Panel label="C">
        <Streets route="M241 170 L241 91 L91 91 L91 58 L100 58" arrowAt={[102, 58, 0]} />
      </Panel>
    </div>
  )
}

function Stall({ x, y, w = 50 }: { x: number; y: number; w?: number }) {
  return (
    <g>
      <rect x={x} y={y + 12} width={w} height={26} fill="#fff" stroke={INK} />
      {Array.from({ length: Math.floor(w / 10) }).map((_, i) => (
        <rect key={i} x={x + i * 10} y={y} width="10" height="14" fill={i % 2 ? '#fff' : '#f0624d'} stroke={INK} strokeWidth="0.8" />
      ))}
    </g>
  )
}

function Blank({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g>
      <rect x={x} y={y} width="70" height="24" rx="5" fill="#fff8e1" stroke="#f5b72e" strokeWidth="2" />
      <Txt x={x + 10} y={y + 16} bold size={12} anchor="start">
        {n}
      </Txt>
      <line x1={x + 22} y1={y + 17} x2={x + 62} y2={y + 17} stroke={INK} strokeDasharray="2 2" />
    </g>
  )
}

/** 3.2: Brookside Market map. */
export function U4Market() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-navy-900/10">
      <p className="bg-navy-900/[0.03] px-3 py-1.5 text-center text-sm font-bold">Brookside Market</p>
      <svg viewBox="0 0 480 300" className="h-auto w-full" role="img" aria-label="Map of Brookside Market">
        <rect width="480" height="300" fill="#f4f7fb" />
        {/* paths */}
        <rect x="110" y="40" width="210" height="150" rx="10" fill="#e3e9f2" />
        <rect x="130" y="200" width="350" height="40" fill="#e3e9f2" />
        {/* left stalls */}
        <Stall x={8} y={10} w={60} />
        <Stall x={8} y={60} w={60} />
        <Stall x={8} y={110} w={60} />
        <Blank x={80} y={14} n={2} />
        <Box x={165} y={12} w={70} h={30} text="Barbecue" />
        <Tree x={265} y={85} s={1.6} />
        <rect x="230" y="118" width="26" height="8" rx="2" fill="#7a5a3a" />
        <rect x="275" y="118" width="26" height="8" rx="2" fill="#7a5a3a" />
        <Blank x={315} y={14} n={3} />
        <Box x={400} y={12} w={66} h={30} text="Toilets" />
        {/* fountain */}
        <ellipse cx="115" cy="190" rx="34" ry="12" fill={WATER} stroke={INK} />
        <rect x="108" y="150" width="14" height="40" fill="#cbd5e1" stroke={INK} />
        <path d="M115 150 C100 125, 90 140, 88 175 M115 150 C130 125, 140 140, 142 175" stroke="#3aa0d8" strokeWidth="2.5" fill="none" />
        {/* playground */}
        <rect x="380" y="95" width="100" height="95" fill="#d9dee8" stroke={INK} />
        <path d="M395 180 L410 110 L425 180 M440 180 L455 110 L470 180 M410 110 L455 110" stroke={INK} strokeWidth="2" fill="none" />
        <Txt x={430} y={105} size={9}>
          playground
        </Txt>
        {/* bottom stalls */}
        <Stall x={250} y={240} w={60} />
        <Stall x={318} y={240} w={60} />
        <Stall x={386} y={240} w={60} />
        <Blank x={400} y={210} n={4} />
        <Blank x={12} y={250} n={1} />
        <Box x={175} y={250} w={74} h={30} text="Information" />
        <Txt x={130} y={292} bold size={11}>
          Entrance ↑
        </Txt>
      </svg>
    </div>
  )
}
