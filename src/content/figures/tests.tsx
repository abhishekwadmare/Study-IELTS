// Figures for the practice tests (redrawn, not scanned).

type Area = { x: number; y: number; w: number; h: number; label: string; kind: 'building' | 'green' | 'grey' | 'open' }

const FILL = { building: '#ffffff', green: '#cfe8d4', grey: '#e2e8f0', open: '#f8fafc' }

function Plan({ year, areas }: { year: string; areas: Area[] }) {
  return (
    <figure className="overflow-hidden rounded-2xl bg-white ring-1 ring-line/10">
      <figcaption className="bg-slate-50 px-3 py-1.5 text-sm font-bold text-slate-900">{year}</figcaption>
      <svg viewBox="0 0 200 124" className="h-auto w-full" role="img" aria-label={`West Park School in ${year}: ${areas.map((a) => a.label).join(', ')}`}>
        <rect x="0" y="0" width="200" height="124" fill={FILL.open} />
        <rect x="0" y="2" width="200" height="16" fill="#94a3b8" />
        <line x1="4" y1="10" x2="76" y2="10" stroke="#fff" strokeDasharray="6 5" strokeWidth="1" />
        <line x1="124" y1="10" x2="196" y2="10" stroke="#fff" strokeDasharray="6 5" strokeWidth="1" />
        <text x="100" y="14" textAnchor="middle" fontSize="7" fontWeight="700" fill="#fff">
          Main road
        </text>
        {areas.map((a) => (
          <g key={a.label}>
            <rect x={a.x} y={a.y} width={a.w} height={a.h} fill={FILL[a.kind]} stroke="#334155" strokeWidth={a.kind === 'building' ? 1.2 : 0.6} />
            {a.label.split('\n').map((line, i, arr) => (
              <text key={i} x={a.x + a.w / 2} y={a.y + a.h / 2 + (i - (arr.length - 1) / 2) * 8 + 2.5} textAnchor="middle" fontSize="7" fill="#0f172a">
                {line}
              </text>
            ))}
          </g>
        ))}
      </svg>
    </figure>
  )
}

/** Practice Test 4, Listening 15–20: Hadley Park Community Gardens Project (letters A–I). */
export function T4Park() {
  const box = (l: string, x: number, y: number) => (
    <g key={l}>
      <rect x={x} y={y} width="26" height="22" fill="#fff" stroke="#0f172a" strokeWidth="1.4" />
      <text x={x + 13} y={y + 15} textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">
        {l}
      </text>
    </g>
  )
  const fence = (x: number, y: number, n: number, vertical = false) => (
    <g stroke="#334155" strokeWidth="1.2">
      {Array.from({ length: n }, (_, i) => (vertical ? <line key={i} x1={x} y1={y + i * 4} x2={x + 8} y2={y + i * 4} /> : <line key={i} x1={x + i * 4} y1={y} x2={x + i * 4} y2={y + 8} />))}
    </g>
  )
  const path = { fill: 'none', stroke: '#475569', strokeWidth: 1.3, strokeDasharray: '4 3' }
  return (
    <figure className="overflow-hidden rounded-2xl bg-white ring-1 ring-line/10">
      <figcaption className="bg-slate-50 px-3 py-1.5 text-sm font-bold text-slate-900">Hadley Park Community Gardens Project</figcaption>
      <svg viewBox="0 0 420 330" className="h-auto w-full" role="img" aria-label="Plan of Hadley Park community gardens with areas labelled A to I">
        {/* lake and island */}
        <path d="M10 40 C60 10, 200 20, 300 25 C360 28, 400 40, 410 70 C300 95, 120 85, 10 55 Z" fill="#cfe3f3" />
        <path d="M120 30 C130 18, 160 20, 158 32 C166 40, 150 52, 136 48 C118 52, 110 40, 120 30 Z" fill="#fff" stroke="#64748b" />
        <text x="138" y="40" textAnchor="middle" fontSize="9" fill="#0f172a">
          Island
        </text>
        {/* bicycle track */}
        <path d="M5 62 C120 98, 300 100, 415 76" fill="none" stroke="#334155" strokeWidth="1.2" />
        <path d="M5 70 C120 106, 300 108, 415 84" fill="none" stroke="#334155" strokeWidth="1.2" />
        <text x="230" y="102" textAnchor="middle" fontSize="8" fill="#334155">
          bicycle track
        </text>
        {/* footpaths */}
        <path d="M70 80 L78 120 L90 160 L110 210 L130 245 L190 250 L205 262" {...path} />
        <path d="M84 120 L68 128" {...path} />
        <path d="M110 125 C140 135, 190 135, 205 150" {...path} />
        <path d="M100 185 L138 185" {...path} />
        <path d="M60 220 L120 220" {...path} />
        <path d="M150 230 L175 215" {...path} />
        <path d="M205 225 L205 285" {...path} />
        <path d="M235 190 L320 190 C350 190, 345 225, 330 230 C300 235, 305 250, 305 260" {...path} />
        <path d="M285 262 L285 272 M325 262 L325 272 M282 262 L328 262" {...path} />
        <path d="M335 100 C345 140, 330 175, 300 185" {...path} />
        {/* circle of seating stones */}
        <circle cx="205" cy="188" r="38" fill="none" stroke="#475569" strokeDasharray="3 3" />
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i / 8) * Math.PI * 2
          return <ellipse key={i} cx={205 + Math.cos(a) * 28} cy={188 + Math.sin(a) * 28} rx="6" ry="4.5" fill="#fff" stroke="#334155" />
        })}
        {/* fruit bushes */}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <circle key={i} cx={60 + (i % 5) * 9 + (i > 4 ? 4 : 0)} cy={i > 4 ? 182 : 168} r="3.5" fill="#bbf7d0" stroke="#15803d" />
        ))}
        <text x="78" y="160" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#14532d">
          FRUIT BUSHES
        </text>
        {/* fences */}
        {fence(280, 132, 13)}
        {fence(130, 208, 13)}
        {fence(301, 262, 9, true)}
        {/* letters */}
        {box('A', 42, 110)}
        {box('B', 98, 98)}
        {box('C', 280, 106)}
        {box('D', 280, 145)}
        {box('E', 140, 175)}
        {box('F', 34, 210)}
        {box('G', 150, 225)}
        {box('H', 268, 272)}
        {box('I', 316, 272)}
        {/* car park */}
        <rect x="160" y="285" width="90" height="36" fill="#f1f5f9" stroke="#0f172a" />
        <text x="205" y="307" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0f172a">
          CAR PARK
        </text>
        {/* key */}
        <g fontSize="7.5" fill="#334155">
          {fence(12, 296, 5)}
          <text x="36" y="303">bamboo fences</text>
          <line x1="12" y1="314" x2="30" y2="314" {...path} />
          <text x="36" y="317">footpath</text>
        </g>
      </svg>
    </figure>
  )
}

/** Practice Test 5, Listening 11–15: a mountain town (letters A–H). */
export function T5Town() {
  const box = (l: string, x: number, y: number, rot = 0) => (
    <g key={l} transform={`rotate(${rot} ${x + 11} ${y + 11})`}>
      <rect x={x} y={y} width="22" height="22" fill="#fff" stroke="#0f172a" strokeWidth="1.4" />
      <text x={x + 11} y={y + 15} textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a" transform={`rotate(${-rot} ${x + 11} ${y + 11})`}>
        {l}
      </text>
    </g>
  )
  const label = (lines: string[], x: number, y: number, w: number) => (
    <g>
      <rect x={x} y={y} width={w} height={lines.length * 11 + 8} fill="#fff" stroke="#0f172a" />
      {lines.map((t, i) => (
        <text key={t} x={x + w / 2} y={y + 13 + i * 11} textAnchor="middle" fontSize="9" fill="#0f172a">
          {t}
        </text>
      ))}
    </g>
  )
  const road = { fill: 'none', stroke: '#334155', strokeWidth: 1.3 }
  return (
    <figure className="overflow-hidden rounded-2xl bg-white ring-1 ring-line/10">
      <figcaption className="bg-slate-50 px-3 py-1.5 text-sm font-bold text-slate-900">Town map</figcaption>
      <svg viewBox="0 0 440 280" className="h-auto w-full" role="img" aria-label="Town map with Pine Street, Willow Lane, Mountain Road, a pond and places labelled A to H">
        {/* old railway line */}
        <path d="M10 70 C60 80, 120 92, 180 94 L330 94 C370 94, 400 80, 430 40" fill="none" stroke="#475569" strokeWidth="5" />
        <path d="M10 70 C60 80, 120 92, 180 94 L330 94 C370 94, 400 80, 430 40" fill="none" stroke="#fff" strokeWidth="2.5" strokeDasharray="3 3" />
        {/* mountain road */}
        <path d="M175 100 L215 10" {...road} />
        <path d="M187 100 L227 10" {...road} />
        <text x="203" y="58" fontSize="8" fill="#334155" transform="rotate(-66 203 58)" textAnchor="middle">
          MOUNTAIN ROAD
        </text>
        {/* Pine Street and loop */}
        <path d="M70 250 L70 150 C70 115, 90 104, 120 104 L330 104 C370 104, 400 92, 430 60" {...road} />
        <path d="M84 250 L84 175 C84 168, 90 164, 100 164 L170 164 C180 164, 186 158, 186 150 L186 120 L84 120 C70 120, 70 140, 70 150" {...road} />
        <text x="256" y="117" textAnchor="middle" fontSize="8" fill="#334155">
          PINE STREET
        </text>
        {/* Willow Lane around the pond */}
        <path d="M205 104 C205 150, 225 180, 255 182 C285 180, 305 150, 305 104" {...road} />
        <path d="M218 104 C218 140, 232 166, 255 168 C278 166, 292 140, 292 104" {...road} />
        <circle cx="255" cy="134" r="24" fill="#cbd5e1" stroke="#64748b" />
        <text x="255" y="137" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0f172a">
          POND
        </text>
        <text x="255" y="192" textAnchor="middle" fontSize="8" fill="#334155">
          WILLOW LANE
        </text>
        <path d="M250 182 L250 200 M260 182 L260 200" {...road} />
        {label(['Tourist', 'information', 'centre'], 222, 200, 66)}
        {label(['Town', 'hall'], 150, 120, 34)}
        {label(['Ski', 'passes'], 20, 180, 40)}
        {label(['Old', 'railway', 'station'], 360, 40, 46)}
        {box('A', 140, 72, -20)}
        {box('B', 240, 68)}
        {box('C', 320, 68)}
        {box('D', 36, 140)}
        {box('E', 160, 152)}
        {box('F', 318, 116, 45)}
        {box('G', 370, 118)}
        {box('H', 100, 180)}
        {/* key */}
        <rect x="20" y="246" width="120" height="22" fill="#fff" stroke="#0f172a" />
        <line x1="28" y1="257" x2="60" y2="257" stroke="#475569" strokeWidth="5" />
        <line x1="28" y1="257" x2="60" y2="257" stroke="#fff" strokeWidth="2.5" strokeDasharray="3 3" />
        <text x="66" y="260" fontSize="8.5" fill="#0f172a">
          old railway line
        </text>
      </svg>
    </figure>
  )
}

/** Practice Test 3, Writing Task 1: West Park Secondary School in 1950, 1980 and 2010. */
export function T3School() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <Plan
        year="1950"
        areas={[
          { x: 4, y: 22, w: 92, h: 44, label: 'Houses', kind: 'grey' },
          { x: 104, y: 24, w: 92, h: 40, label: 'School', kind: 'building' },
          { x: 4, y: 70, w: 96, h: 50, label: 'Farmland', kind: 'green' },
          { x: 100, y: 70, w: 96, h: 50, label: 'Playground', kind: 'open' },
        ]}
      />
      <Plan
        year="1980"
        areas={[
          { x: 4, y: 22, w: 46, h: 44, label: 'Car\npark', kind: 'grey' },
          { x: 52, y: 24, w: 44, h: 40, label: 'Science\nblock', kind: 'building' },
          { x: 98, y: 24, w: 98, h: 40, label: 'School\n(main building)', kind: 'building' },
          { x: 4, y: 70, w: 96, h: 50, label: 'Sports\nfield', kind: 'green' },
          { x: 100, y: 70, w: 96, h: 50, label: 'Playground', kind: 'open' },
        ]}
      />
      <Plan
        year="2010"
        areas={[
          { x: 4, y: 22, w: 46, h: 98, label: 'Car park', kind: 'grey' },
          { x: 52, y: 24, w: 44, h: 40, label: 'Science\nblock', kind: 'building' },
          { x: 98, y: 24, w: 98, h: 40, label: 'School\n(main building)', kind: 'building' },
          { x: 52, y: 70, w: 50, h: 50, label: 'Sports\nfield', kind: 'green' },
          { x: 104, y: 70, w: 92, h: 50, label: 'Playground', kind: 'open' },
        ]}
      />
    </div>
  )
}
