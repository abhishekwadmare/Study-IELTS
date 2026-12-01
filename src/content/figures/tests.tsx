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
