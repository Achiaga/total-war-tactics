const UNIT_TYPES = [
  {
    id: 'spear',
    name: 'Spear Infantry',
    icon: '🗡️',
    description: 'Yari Ashigaru & Yari Samurai. Your frontline. Cheap to field, excellent at holding ground.',
    beats: ['Cavalry'],
    losesTo: ['Sword Infantry', 'Naginata'],
    neutral: ['Bow', 'Matchlock'],
    color: '#2d5a3d',
    bg: '#1a3a28',
  },
  {
    id: 'sword',
    name: 'Sword Infantry',
    icon: '⚔️',
    description: 'Katana Samurai. Expensive elite units. Exceptional in melee, devastating in a charge.',
    beats: ['Spear Infantry', 'Bow'],
    losesTo: ['Cavalry (in open)', 'Naginata'],
    neutral: ['Matchlock'],
    color: '#8b3030',
    bg: '#3d1515',
  },
  {
    id: 'bow',
    name: 'Bow Infantry',
    icon: '🏹',
    description: 'Bow Ashigaru & Bow Samurai. Your ranged damage. Keep them safe — they fold in melee.',
    beats: ['Enemy at range', 'Routing units'],
    losesTo: ['Any melee contact', 'Cavalry charge'],
    neutral: ['Other ranged'],
    color: '#4a4020',
    bg: '#2a2510',
  },
  {
    id: 'cavalry',
    name: 'Cavalry',
    icon: '🐎',
    description: 'Your strike force. A cavalry charge breaks routing enemies and flanks exposed infantry.',
    beats: ['Bow Infantry (flank)', 'Routing units', 'Artillery'],
    losesTo: ['Spear Infantry', 'Naginata', 'Chokepoints'],
    neutral: ['Sword Infantry'],
    color: '#3a2d5a',
    bg: '#20182d',
  },
  {
    id: 'matchlock',
    name: 'Matchlock / Firearms',
    icon: '💥',
    description: 'Matchlock Ashigaru. Devastating at range, helpless in melee. Position carefully.',
    beats: ['Cavalry in the open', 'Dense formations'],
    losesTo: ['Any melee contact', 'Fast flanking'],
    neutral: ['Bow', 'Spear'],
    color: '#5a4a20',
    bg: '#302810',
  },
  {
    id: 'naginata',
    name: 'Naginata / Heavy Infantry',
    icon: '🪖',
    description: 'Naginata Samurai. Versatile elite units — effective against both infantry and cavalry.',
    beats: ['Cavalry', 'Sword Infantry'],
    losesTo: ['Matchlock at range', 'Massed bow fire'],
    neutral: ['Spear Infantry'],
    color: '#2d4a5a',
    bg: '#152530',
  },
]

const UNIT_COLOR: Record<string, string> = {
  'Cavalry':             '#4a3878',
  'Spear Infantry':      '#2d6644',
  'Bow Infantry':        '#7a6020',
  'Sword Infantry':      '#8b3030',
  'Matchlock':           '#5a4820',
  'Naginata':            '#2d4a5a',
  'Routing enemies':     '#555',
  'Melee contact':       '#8b3030',
  'Cavalry (at range)':  '#4a3878',
}

const UNIT_ICON: Record<string, string> = {
  'Cavalry':            '🐎',
  'Spear Infantry':     '🗡️',
  'Bow Infantry':       '🏹',
  'Sword Infantry':     '⚔️',
  'Matchlock':          '💥',
  'Naginata':           '🪖',
  'Routing enemies':    '💨',
  'Melee contact':      '⚔️',
  'Cavalry (at range)': '🐎',
}

const MATCHUPS = [
  { attacker: 'Cavalry',       defender: 'Spear Infantry',     result: 'loss', note: 'Spears counter all cavalry charges' },
  { attacker: 'Cavalry',       defender: 'Bow Infantry',        result: 'win',  note: 'Cavalry devastates unprotected archers' },
  { attacker: 'Cavalry',       defender: 'Routing enemies',     result: 'win',  note: 'Pursuit is the cavalry\'s best role' },
  { attacker: 'Sword Infantry',defender: 'Spear Infantry',      result: 'win',  note: 'Katana samurai win sustained melee' },
  { attacker: 'Spear Infantry',defender: 'Cavalry',             result: 'win',  note: 'The fundamental counter-cavalry unit' },
  { attacker: 'Bow Infantry',  defender: 'Melee contact',       result: 'loss', note: 'Archers fold instantly in close combat' },
  { attacker: 'Matchlock',     defender: 'Cavalry (at range)',  result: 'win',  note: 'Firearms shred charging cavalry' },
  { attacker: 'Naginata',      defender: 'Cavalry',             result: 'win',  note: 'Versatile — beats both infantry and cavalry' },
]

const DOS = [
  'Send cavalry only against exposed flanks or routing enemies',
  'Keep your archers and matchlocks behind your spear infantry',
  'Use terrain — hills give bow units massive range and damage bonuses',
  'Never split your general from your main force until you are winning',
  'Let the enemy come to you when defending — uphill attacks drain morale',
  'Focus your fire on one enemy unit at a time to rout them faster',
  'Charge routing enemies with cavalry to maximise kills',
  'Leave a reserve — at least one unit held back for emergencies',
]

const DONTS = [
  "Don't charge cavalry into spear infantry — you'll lose every time",
  "Don't leave archers unprotected on an open flank",
  "Don't spread attacks — converge fire on your weakest enemy unit",
  "Don't forget morale — units rout when morale breaks, not when they die",
  "Don't send your general to fight until the battle is already decided",
  "Don't attack uphill into a prepared defence — use flanking instead",
  "Don't overextend — chasing half the map leaves gaps for counterattacks",
  "Don't ignore routing enemies — pursue to destroy them completely",
]

// Formation diagrams rendered as SVG
interface FormationDef {
  title: string
  desc: string
  tip: string
  diagram: React.ReactNode
}

function UnitBlock({
  x, y, w = 56, h = 20, color, label, angle = 0,
}: {
  x: number; y: number; w?: number; h?: number; color: string; label: string; angle?: number
}) {
  return (
    <g transform={`translate(${x},${y}) rotate(${angle})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={color} fillOpacity={0.85} rx={2} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" stroke={color} strokeOpacity={0.6} strokeWidth={1} rx={2} />
      <text x={0} y={1} textAnchor="middle" dominantBaseline="middle" fill="white" fontSize={7} fontWeight={600} fontFamily="monospace" letterSpacing="0.04em">{label}</text>
    </g>
  )
}

function Arrow({ x1, y1, x2, y2, color = '#888', dashed = false }: { x1: number; y1: number; x2: number; y2: number; color?: string; dashed?: boolean }) {
  return (
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={1.5} strokeDasharray={dashed ? '4 3' : undefined} markerEnd="url(#arr)" opacity={0.7} />
  )
}

const SPEAR = '#2d6644'
const BOW = '#7a6020'
const CAV = '#4a3878'
const ENEMY = '#8b3030'
const HILL = '#3a3020'

function FormationSVG({ children, height = 160 }: { children: React.ReactNode; height?: number }) {
  return (
    <svg viewBox={`0 0 280 ${height}`} width="100%" style={{ display: 'block', background: '#0d0b08' }}>
      <defs>
        <marker id="arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L0,6 L6,3 z" fill="#888" />
        </marker>
      </defs>
      {children}
    </svg>
  )
}

const FORMATIONS: FormationDef[] = [
  {
    title: 'Standard Battle Line',
    desc: 'Spears hold the centre. Bows fire over them from behind. Cavalry sits wide on both flanks, ready to strike when the enemy line breaks.',
    tip: 'Keep cavalry stationary until you see a routing enemy or an exposed flank.',
    diagram: (
      <FormationSVG height={160}>
        {/* Ground line */}
        <line x1={20} y1={130} x2={260} y2={130} stroke="#333" strokeWidth={1} />
        {/* Bow row */}
        <UnitBlock x={90} y={60} w={56} h={18} color={BOW} label="BOW" />
        <UnitBlock x={155} y={60} w={56} h={18} color={BOW} label="BOW" />
        <UnitBlock x={220} y={60} w={56} h={18} color={BOW} label="BOW" />
        {/* Spear row */}
        <UnitBlock x={90} y={88} w={56} h={18} color={SPEAR} label="SPEAR" />
        <UnitBlock x={155} y={88} w={56} h={18} color={SPEAR} label="SPEAR" />
        <UnitBlock x={220} y={88} w={56} h={18} color={SPEAR} label="SPEAR" />
        {/* Cavalry flanks */}
        <UnitBlock x={32} y={88} w={44} h={18} color={CAV} label="CAV" />
        <UnitBlock x={15} y={60} w={44} h={18} color={BOW} label="BOW" />
        {/* Right cav */}
        <UnitBlock x={265} y={88} w={44} h={18} color={CAV} label="CAV" />
        {/* Fire arrows */}
        <Arrow x1={90} y1={70} x2={90} y2={83} color={BOW} />
        <Arrow x1={155} y1={70} x2={155} y2={83} color={BOW} />
        <Arrow x1={220} y1={70} x2={220} y2={83} color={BOW} />
        {/* Labels */}
        <text x={155} y={20} textAnchor="middle" fill="#555" fontSize={8} fontFamily="monospace" letterSpacing="0.06em">REAR (BOW)</text>
        <text x={155} y={112} textAnchor="middle" fill="#555" fontSize={8} fontFamily="monospace" letterSpacing="0.06em">FRONT LINE (SPEAR)</text>
        <text x={32} y={112} textAnchor="middle" fill={CAV} fillOpacity={0.6} fontSize={7} fontFamily="monospace">L.FLANK</text>
        <text x={265} y={112} textAnchor="middle" fill={CAV} fillOpacity={0.6} fontSize={7} fontFamily="monospace">R.FLANK</text>
      </FormationSVG>
    ),
  },
  {
    title: 'Refused Flank',
    desc: 'Pull back one flank at an angle. The refused wing cannot be outflanked and can pivot to face threats from the side or rear.',
    tip: 'Use when the enemy has more cavalry than you — your refused wing denies them an easy target.',
    diagram: (
      <FormationSVG height={180}>
        <line x1={20} y1={155} x2={260} y2={155} stroke="#333" strokeWidth={1} />
        {/* Main line (left side) */}
        <UnitBlock x={60} y={80} w={56} h={18} color={SPEAR} label="SPEAR" />
        <UnitBlock x={120} y={80} w={56} h={18} color={SPEAR} label="SPEAR" />
        <UnitBlock x={180} y={80} w={56} h={18} color={SPEAR} label="SPEAR" />
        {/* Bows behind main line */}
        <UnitBlock x={60} y={55} w={56} h={18} color={BOW} label="BOW" />
        <UnitBlock x={120} y={55} w={56} h={18} color={BOW} label="BOW" />
        {/* Refused right flank — angled back */}
        <UnitBlock x={222} y={108} w={52} h={18} color={SPEAR} label="SPEAR" angle={18} />
        <UnitBlock x={242} y={132} w={52} h={18} color={SPEAR} label="SPEAR" angle={18} />
        {/* Enemy arrows trying to flank */}
        <Arrow x1={255} y1={68} x2={235} y2={100} color={ENEMY} dashed />
        <text x={258} y={62} fill={ENEMY} fillOpacity={0.7} fontSize={7} fontFamily="monospace">ENEMY</text>
        {/* Angle indicator */}
        <path d="M 198 80 Q 215 93 208 112" fill="none" stroke="#555" strokeWidth={1} strokeDasharray="3 2" />
        {/* Labels */}
        <text x={110} y={30} textAnchor="middle" fill="#555" fontSize={8} fontFamily="monospace" letterSpacing="0.06em">MAIN LINE</text>
        <text x={235} y={148} textAnchor="middle" fill={SPEAR} fillOpacity={0.7} fontSize={7} fontFamily="monospace">REFUSED WING</text>
      </FormationSVG>
    ),
  },
  {
    title: 'Hill Defence',
    desc: 'Hold a ridgeline with spears across the crest. Bows fire from elevation at maximum range. The enemy must charge uphill — exhausted, disordered, and under fire the whole way.',
    tip: 'Never chase the enemy off the hill mid-battle. Your advantage disappears the moment you leave the high ground.',
    diagram: (
      <FormationSVG height={180}>
        {/* Hill shape */}
        <path d="M 20 150 Q 140 50 260 150" fill={HILL} fillOpacity={0.35} />
        <path d="M 20 150 Q 140 50 260 150" fill="none" stroke={HILL} strokeOpacity={0.6} strokeWidth={1} />
        {/* Bow at crest */}
        <UnitBlock x={100} y={78} w={52} h={18} color={BOW} label="BOW" />
        <UnitBlock x={160} y={78} w={52} h={18} color={BOW} label="BOW" />
        {/* Spear on slope */}
        <UnitBlock x={85} y={103} w={52} h={18} color={SPEAR} label="SPEAR" />
        <UnitBlock x={145} y={103} w={52} h={18} color={SPEAR} label="SPEAR" />
        <UnitBlock x={205} y={103} w={52} h={18} color={SPEAR} label="SPEAR" />
        {/* Enemy below */}
        <UnitBlock x={80} y={143} w={44} h={16} color={ENEMY} label="ENEMY" />
        <UnitBlock x={140} y={143} w={44} h={16} color={ENEMY} label="ENEMY" />
        <UnitBlock x={200} y={143} w={44} h={16} color={ENEMY} label="ENEMY" />
        {/* Enemy charge arrows */}
        <Arrow x1={80} y1={134} x2={80} y2={118} color={ENEMY} />
        <Arrow x1={140} y1={134} x2={140} y2={118} color={ENEMY} />
        <Arrow x1={200} y1={134} x2={200} y2={118} color={ENEMY} />
        {/* Bow fire arrows */}
        <Arrow x1={100} y1={88} x2={84} y2={132} color={BOW} dashed />
        <Arrow x1={160} y1={88} x2={145} y2={132} color={BOW} dashed />
        {/* Labels */}
        <text x={130} y={62} textAnchor="middle" fill={BOW} fillOpacity={0.7} fontSize={7} fontFamily="monospace" letterSpacing="0.05em">HILLTOP · BOW</text>
        <text x={130} y={168} textAnchor="middle" fill={ENEMY} fillOpacity={0.6} fontSize={7} fontFamily="monospace" letterSpacing="0.05em">ENEMY CHARGES UPHILL</text>
      </FormationSVG>
    ),
  },
  {
    title: 'Hammer and Anvil',
    desc: 'Pin the enemy frontally with spears (the anvil). Once they are locked in, sweep cavalry around the flank to hit them from the side (the hammer).',
    tip: 'Commit your cavalry only after the spear line has fully engaged — a cavalry charge into a free enemy line is easily countered.',
    diagram: (
      <FormationSVG height={180}>
        <line x1={20} y1={155} x2={260} y2={155} stroke="#333" strokeWidth={1} />
        {/* Enemy line */}
        <UnitBlock x={90} y={65} w={52} h={18} color={ENEMY} label="ENEMY" />
        <UnitBlock x={150} y={65} w={52} h={18} color={ENEMY} label="ENEMY" />
        <UnitBlock x={210} y={65} w={52} h={18} color={ENEMY} label="ENEMY" />
        {/* Spear anvil */}
        <UnitBlock x={90} y={100} w={52} h={18} color={SPEAR} label="SPEAR" />
        <UnitBlock x={150} y={100} w={52} h={18} color={SPEAR} label="SPEAR" />
        <UnitBlock x={210} y={100} w={52} h={18} color={SPEAR} label="SPEAR" />
        {/* Clash indicators */}
        <text x={90} y={85} textAnchor="middle" fill="#e07070" fontSize={9}>✕</text>
        <text x={150} y={85} textAnchor="middle" fill="#e07070" fontSize={9}>✕</text>
        <text x={210} y={85} textAnchor="middle" fill="#e07070" fontSize={9}>✕</text>
        {/* Cavalry sweeping around */}
        <UnitBlock x={35} y={100} w={44} h={18} color={CAV} label="CAV" />
        <path d="M 35 90 Q 20 60 75 62" fill="none" stroke={CAV} strokeOpacity={0.8} strokeWidth={1.5} markerEnd="url(#arr)" />
        {/* Labels */}
        <text x={150} y={45} textAnchor="middle" fill={ENEMY} fillOpacity={0.6} fontSize={8} fontFamily="monospace">ENEMY (LOCKED IN MELEE)</text>
        <text x={150} y={122} textAnchor="middle" fill={SPEAR} fillOpacity={0.7} fontSize={7} fontFamily="monospace">ANVIL — HOLDS FRONTALLY</text>
        <text x={27} y={136} textAnchor="middle" fill={CAV} fillOpacity={0.8} fontSize={7} fontFamily="monospace">HAMMER</text>
        <text x={27} y={144} textAnchor="middle" fill={CAV} fillOpacity={0.8} fontSize={7} fontFamily="monospace">SWEEPS</text>
      </FormationSVG>
    ),
  },
]

export default function UnitMatchupPage() {
  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 24px 80px' }}>
      {/* Header */}
      <div style={{ marginBottom: 48 }}>
        <h1
          style={{
            fontSize: 'clamp(24px, 3vw, 36px)',
            fontWeight: 700,
            color: 'var(--color-text-primary)',
            marginBottom: 10,
          }}
        >
          Basics
        </h1>
        <p
          style={{
            fontSize: 15,
            color: 'var(--color-text-secondary)',
            lineHeight: 1.7,
            maxWidth: 580,
          }}
        >
          Everything a new commander needs before stepping onto the battlefield. Learn the
          rock-paper-scissors of unit matchups, the golden rules, and the formations that work.
        </p>
      </div>

      {/* Unit types */}
      <section style={{ marginBottom: 64 }}>
        <SectionHeading>Unit types</SectionHeading>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: 12,
          }}
        >
          {UNIT_TYPES.map((unit) => (
            <div
              key={unit.id}
              style={{
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                borderLeft: `4px solid ${unit.color}`,
                padding: '18px 20px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <span style={{ fontSize: 22 }}>{unit.icon}</span>
                <h3
                  style={{
                    fontSize: 15,
                    fontWeight: 700,
                    color: 'var(--color-text-primary)',
                    margin: 0,
                  }}
                >
                  {unit.name}
                </h3>
              </div>
              <p
                style={{
                  fontSize: 12,
                  color: 'var(--color-text-secondary)',
                  lineHeight: 1.6,
                  marginBottom: 14,
                }}
              >
                {unit.description}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <MatchRow label="Beats" items={unit.beats} color="#4a9a6a" />
                <MatchRow label="Loses to" items={unit.losesTo} color="#c06060" />
                <MatchRow label="Even" items={unit.neutral} color="#888" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Key matchups */}
      <section style={{ marginBottom: 64 }}>
        <SectionHeading>Key matchups at a glance</SectionHeading>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {MATCHUPS.map((m, i) => {
            const win = m.result === 'win'
            const aColor = UNIT_COLOR[m.attacker] ?? '#555'
            const dColor = UNIT_COLOR[m.defender] ?? '#555'
            const aIcon = UNIT_ICON[m.attacker] ?? ''
            const dIcon = UNIT_ICON[m.defender] ?? ''
            return (
              <div
                key={i}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 48px 1fr',
                  gap: 0,
                  alignItems: 'stretch',
                  background: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  overflow: 'hidden',
                }}
              >
                {/* Attacker */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '12px 16px',
                    borderLeft: `3px solid ${aColor}`,
                    background: `${aColor}11`,
                  }}
                >
                  <span style={{ fontSize: 18, flexShrink: 0 }}>{aIcon}</span>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-text-primary)', lineHeight: 1.2 }}>
                      {m.attacker}
                    </div>
                    <div style={{ fontSize: 10, color: 'var(--color-text-tertiary)', marginTop: 2 }}>
                      attacker
                    </div>
                  </div>
                </div>

                {/* Outcome badge */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: win ? '#1a3a28' : '#3d1515',
                    flexDirection: 'column',
                    gap: 2,
                  }}
                >
                  <span style={{ fontSize: 14, color: win ? '#4a9a6a' : '#c06060', lineHeight: 1 }}>
                    {win ? '▶' : '✕'}
                  </span>
                  <span style={{
                    fontSize: 8,
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: win ? '#4a9a6a' : '#c06060',
                  }}>
                    {win ? 'wins' : 'loses'}
                  </span>
                </div>

                {/* Defender + note */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '12px 16px',
                    borderRight: `3px solid ${dColor}`,
                    background: `${dColor}11`,
                  }}
                >
                  <span style={{ fontSize: 18, flexShrink: 0 }}>{dIcon}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-text-primary)', lineHeight: 1.2 }}>
                      {m.defender}
                    </div>
                    <div style={{ fontSize: 10, color: 'var(--color-text-tertiary)', marginTop: 4, lineHeight: 1.5 }}>
                      {m.note}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Formations */}
      <section style={{ marginBottom: 64 }}>
        <SectionHeading>Basic formations</SectionHeading>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 16 }}>
          {FORMATIONS.map((f) => (
            <div
              key={f.title}
              style={{
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                overflow: 'hidden',
              }}
            >
              {/* Diagram */}
              <div style={{ borderBottom: '1px solid var(--color-border)' }}>
                {f.diagram}
              </div>
              {/* Text */}
              <div style={{ padding: '16px 18px' }}>
                <h3
                  style={{
                    fontSize: 14,
                    fontWeight: 700,
                    color: 'var(--color-text-primary)',
                    marginBottom: 8,
                    fontFamily: 'var(--font-heading)',
                    letterSpacing: '0.03em',
                  }}
                >
                  {f.title}
                </h3>
                <p style={{ fontSize: 12, color: 'var(--color-text-secondary)', lineHeight: 1.65, marginBottom: 10 }}>
                  {f.desc}
                </p>
                <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#c4943a', flexShrink: 0, paddingTop: 1 }}>
                    Tip
                  </span>
                  <span style={{ fontSize: 12, color: '#c4943a', lineHeight: 1.55, opacity: 0.85 }}>
                    {f.tip}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Dos and Don'ts */}
      <section style={{ marginBottom: 64 }}>
        <SectionHeading>The golden rules</SectionHeading>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 16,
          }}
        >
          <div>
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: '#4a9a6a',
                marginBottom: 12,
                paddingBottom: 8,
                borderBottom: '2px solid #2d5a3d',
              }}
            >
              Do
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {DOS.map((rule, i) => (
                <li
                  key={i}
                  style={{
                    display: 'flex',
                    gap: 10,
                    alignItems: 'flex-start',
                    fontSize: 13,
                    color: 'var(--color-text-primary)',
                    lineHeight: 1.6,
                  }}
                >
                  <span style={{ color: '#4a9a6a', flexShrink: 0, fontWeight: 700, marginTop: 1 }}>✓</span>
                  {rule}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: '#c06060',
                marginBottom: 12,
                paddingBottom: 8,
                borderBottom: '2px solid #8b3030',
              }}
            >
              Don't
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {DONTS.map((rule, i) => (
                <li
                  key={i}
                  style={{
                    display: 'flex',
                    gap: 10,
                    alignItems: 'flex-start',
                    fontSize: 13,
                    color: 'var(--color-text-primary)',
                    lineHeight: 1.6,
                  }}
                >
                  <span style={{ color: '#c06060', flexShrink: 0, fontWeight: 700, marginTop: 1 }}>✕</span>
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Morale primer */}
      <section>
        <SectionHeading>Morale — the real battlefield</SectionHeading>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: 12,
          }}
        >
          {[
            {
              title: 'Units rout, not die',
              desc: 'Most battles are decided by morale, not attrition. A unit that routs is out of the fight — you don\'t need to kill every soldier.',
              color: '#c4943a',
            },
            {
              title: 'Morale is contagious',
              desc: 'When one unit routs near others, those units take a morale hit too. Chain routs can collapse an entire army in seconds.',
              color: '#c4943a',
            },
            {
              title: 'The general matters',
              desc: 'Your general\'s presence boosts nearby unit morale dramatically. A dead or fleeing general can instantly cascade the whole army into rout.',
              color: '#c4943a',
            },
            {
              title: 'Flanks break morale fast',
              desc: 'A unit attacked from the rear or flank suffers massive morale penalties even if they are winning the melee. Always protect your flanks.',
              color: '#c4943a',
            },
          ].map((card) => (
            <div
              key={card.title}
              style={{
                background: '#3d3010',
                border: '1px solid #6b5020',
                padding: '16px 18px',
              }}
            >
              <h3
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: card.color,
                  marginBottom: 8,
                }}
              >
                {card.title}
              </h3>
              <p style={{ fontSize: 12, color: '#c4943a', lineHeight: 1.65, opacity: 0.85 }}>
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2
      style={{
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        color: 'var(--color-text-secondary)',
        marginBottom: 20,
        paddingBottom: 10,
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      {children}
    </h2>
  )
}

function MatchRow({ label, items, color }: { label: string; items: string[]; color: string }) {
  return (
    <div style={{ display: 'flex', gap: 6, alignItems: 'flex-start' }}>
      <span
        style={{
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          color,
          minWidth: 48,
          paddingTop: 2,
        }}
      >
        {label}
      </span>
      <span style={{ fontSize: 11, color: 'var(--color-text-tertiary)' }}>
        {items.join(', ')}
      </span>
    </div>
  )
}
