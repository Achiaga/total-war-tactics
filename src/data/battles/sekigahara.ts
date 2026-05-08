import type { HistoricalBattle } from '../types'

const sekigahara: HistoricalBattle = {
  id: 'sekigahara',
  title: 'Battle of Sekigahara',
  year: 1600,
  location: 'Sekigahara, Mino Province (modern Gifu Prefecture)',
  commanders: {
    victor: {
      name: 'Tokugawa Ieyasu',
      clan: 'Tokugawa',
      forces: '75,000 (Eastern Coalition)',
    },
    defeated: {
      name: 'Ishida Mitsunari',
      clan: 'Western Coalition',
      forces: '80,000+ men (nominal), various committed loyalties',
    },
  },
  context: `Sekigahara was the battle that unified Japan under the Tokugawa — but it was decided before the first shot was fired. After Toyotomi Hideyoshi\'s death in 1598, his five-year-old son Hideyori was left as nominal heir. The Council of Five Regents, established to govern until Hideyori came of age, immediately began fracturing. Tokugawa Ieyasu, the most powerful daimyo in Japan, began consolidating power. Ishida Mitsunari, Hideyoshi\'s loyalist administrator, organised opposition.

The nominal Western Coalition army outnumbered Ieyasu\'s Eastern forces. But Ieyasu had spent the preceding years in strategic diplomacy that the battle itself merely ratified. He had communicated privately with Kobayakawa Hideaki — commanding a 15,000-man force on the Western Coalition\'s southern flank — and received assurances that Kobayakawa would defect at the decisive moment. He had also reached agreements with several other Western commanders.

The battle at Sekigahara was thus a trap. The Western Coalition believed they outnumbered and could encircle Ieyasu\'s eastern force in the mountain pass. Ieyasu knew that the moment the battle tilted, Kobayakawa and others would switch sides, turning a Western encirclement into a catastrophic collapse. He arranged the battle so that tilting moment would come at the right time.`,
  odds: {
    victorForce: '75,000 (Eastern Coalition)',
    defeatedForce: '80,000+ nominally (Western Coalition), but actual committed forces far fewer due to planned defections',
    notation: 'Nominal Western numerical advantage masked by pre-arranged defections that Ieyasu had secured before the battle',
  },
  tacticsUsed: ['double-envelopment', 'crescent-collapse'],
  phases: [
    {
      number: 1,
      title: 'The Fog and the Opening',
      description: 'Heavy morning fog blanketed Sekigahara at dawn on October 21, 1600. Visibility was near zero. Both armies were in position but could not see each other clearly. Ieyasu moved his force into a central position. Western forces occupied the surrounding hills — an apparent advantage that Ieyasu had anticipated and accounted for.',
      diagramHighlights: ['eastern-centre', 'western-hills'],
    },
    {
      number: 2,
      title: 'The Fukushima Charge and Early Fighting',
      description: 'Fukushima Masanori, an Eastern commander, opened the battle before Ieyasu was ready by charging Ukita forces. This triggered a general engagement. The Western forces, on the hills, appeared to have positional advantage. But several key Western commanders — including Shimazu Yoshihiro — refused to fully commit. The battle ground into a bloody stalemate.',
      diagramHighlights: ['fukushima', 'ukita-force', 'western-main'],
    },
    {
      number: 3,
      title: 'Ieyasu\'s Provocation of Kobayakawa',
      description: 'By mid-morning, the battle had stalled. Kobayakawa\'s 15,000-man force on the southern hill had not moved. Ieyasu ordered his matchlock ashigaru to fire warning shots toward Kobayakawa\'s position — a signal that their pre-arranged defection was overdue. Under this pressure, Kobayakawa made his decision and began descending the hill.',
      diagramHighlights: ['kobayakawa', 'ieyasu-command'],
    },
    {
      number: 4,
      title: 'The Defection and Total Collapse',
      description: 'Kobayakawa\'s 15,000 men descended the southern hill and attacked Otani Yoshitsugu\'s force — one of the few Western commanders who had actively prepared for defection and set up a rear guard. Otani\'s forces held briefly, then collapsed. Other pre-arranged defections followed. The Western flank folded. Within hours, the Western Coalition — which had held a nominal numerical advantage — was in full rout.',
      diagramHighlights: ['kobayakawa-charge', 'otani', 'western-collapse'],
    },
  ],
  outcome: `Total Eastern/Tokugawa victory. The battle lasted approximately six hours. Western casualties are estimated at 30,000–40,000. Ishida Mitsunari escaped but was captured and executed three days later. Konishi Yukinaga and Ankokuji Ekei were also captured and executed. Tokugawa Ieyasu was appointed Seii Taishogun — Shogun — in 1603, establishing the Tokugawa shogunate that would rule Japan for 265 years.`,
  whyItWorked: `Ieyasu understood something fundamental that Mitsunari did not: battles are decided by preparation, not execution. Mitsunari assembled a coalition that was large on paper and incoherent in practice. The Western lords had no shared loyalty except opposition to Ieyasu — and opposition is not a battle plan.

Ieyasu spent months before Sekigahara negotiating private agreements with Western commanders. He knew the Western numerical advantage was illusory. He knew which units would fight, which would hold back, and which would switch sides. He positioned his forces to give Kobayakawa's defection maximum effect when it came.

The real lesson of Sekigahara is that a battle against an enemy with divided loyalties is already half-won before it begins. Mitsunari built his coalition on fear and obligation. Ieyasu built his on self-interest — he gave his allies personal reasons to commit. Sekigahara was the day those reasons cashed out.

In game terms: never trust allied units with passive AI in a coalition battle. And never assume the enemy's nominal numbers equal their actual fighting strength. The general who understands his enemy's internal politics wins before moving a single unit.`,
  diagram: {
    width: 680,
    height: 520,
    terrain: [
      { type: 'hill', x: 0, y: 0, width: 200, height: 260, label: 'Matsuo Hill (Kobayakawa)' },
      { type: 'hill', x: 480, y: 0, width: 200, height: 260, label: 'Nangu Hill (Western)' },
      { type: 'road', x: 200, y: 0, width: 280, height: 520, label: 'Nakasendo Road' },
    ],
    units: [
      // Kobayakawa — on southern hill, about to defect
      { id: 'kobayakawa', x: 30, y: 80, width: 90, height: 40, type: 'cavalry', faction: 'enemy', label: 'Kobayakawa', role: 'defects to East' },
      // Western main forces
      { id: 'western-main-1', x: 235, y: 80, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Ukita Force' },
      { id: 'western-main-2', x: 355, y: 80, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Western Main' },
      { id: 'mitsunari', x: 510, y: 80, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Mitsunari CMD' },
      { id: 'otani', x: 235, y: 140, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Otani Force', role: 'aware of defection' },
      // Eastern main forces
      { id: 'ieyasu', x: 295, y: 360, width: 90, height: 40, type: 'general', faction: 'ally', label: 'Tokugawa Ieyasu', role: 'commanding' },
      { id: 'eastern-main-1', x: 215, y: 280, width: 90, height: 40, type: 'yari-samurai', faction: 'ally', label: 'Eastern Force', role: 'advance' },
      { id: 'eastern-main-2', x: 355, y: 280, width: 90, height: 40, type: 'yari-samurai', faction: 'ally', label: 'Eastern Force', role: 'advance' },
      { id: 'fukushima', x: 215, y: 200, width: 90, height: 40, type: 'katana-samurai', faction: 'ally', label: 'Fukushima', role: 'early charge' },
      // Eastern cavalry flanking
      { id: 'eastern-cav-left', x: 80, y: 300, width: 90, height: 40, type: 'cavalry', faction: 'ally', label: 'Eastern Cav.', role: 'envelop left' },
      { id: 'eastern-cav-right', x: 510, y: 300, width: 90, height: 40, type: 'cavalry', faction: 'ally', label: 'Eastern Cav.', role: 'envelop right' },
    ],
    arrows: [
      // Kobayakawa defects — descends hill into Otani
      { id: 'defection', type: 'attack', path: 'M75 120 Q100 140 235 143', label: 'DEFECTS' },
      // Eastern centre advancing
      { id: 'eastern-advance', type: 'move', path: 'M340 278 L340 182' },
      // Fukushima early charge
      { id: 'fukushima-charge', type: 'attack', path: 'M260 198 L260 82' },
      // Eastern envelopment
      { id: 'env-left', type: 'sweep', path: 'M125 298 Q80 180 175 82', dashed: true },
      { id: 'env-right', type: 'sweep', path: 'M555 298 Q600 180 505 82', dashed: true },
      // Ieyasu fire at Kobayakawa — provocation
      { id: 'provocation', type: 'attack', path: 'M340 358 Q150 300 75 122', dashed: true, label: 'Warning shots' },
    ],
    labels: [
      { id: 'defect-label', x: 75, y: 65, text: 'DEFECTS', fontSize: 10 },
      { id: 'eastern-label', x: 340, y: 268, text: 'EASTERN COALITION', fontSize: 10 },
      { id: 'trap', x: 340, y: 155, text: 'THE TRAP CLOSES', fontSize: 10 },
    ],
    zones: [
      { id: 'collapse-zone', type: 'danger', shape: 'rect', props: { x: 200, y: 68, w: 280, h: 140 }, label: 'Western collapse', opacity: 0.12 },
    ],
  },
  historicalAccuracy: 'verified',
  sources: [
    'Tokugawa Jikki (True Records of the Tokugawa)',
    'Conrad Totman — Tokugawa Ieyasu: Shogun',
    'Stephen Turnbull — Sekigahara 1600: The Final Struggle for Power',
    'Anthony J. Bryant — Sekigahara',
  ],
}

export default sekigahara
