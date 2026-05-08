import type { HistoricalBattle } from '../types'

const nagashino: HistoricalBattle = {
  id: 'nagashino',
  title: 'Battle of Nagashino',
  year: 1575,
  location: 'Nagashino, Mikawa Province (modern Aichi Prefecture)',
  commanders: {
    victor: {
      name: 'Oda Nobunaga & Tokugawa Ieyasu',
      clan: 'Oda-Tokugawa Alliance',
      forces: '38,000 men, including 3,000 matchlock ashigaru',
    },
    defeated: {
      name: 'Takeda Katsuyori',
      clan: 'Takeda',
      forces: '15,000 men, heavy cavalry arm',
    },
  },
  context: `In 1575, Takeda Katsuyori marched his army — the feared Takeda cavalry, inheritors of his father Shingen's legendary mounted shock force — to relieve Nagashino Castle, which Nobunaga's ally Tokugawa Ieyasu held. The Takeda cavalry had dominated Japanese warfare for decades. No one had broken a Takeda charge in open battle.

Nobunaga understood that he could not match the Takeda horsemen in a traditional engagement. Instead, he chose the ground, the fortification, and the tactic. He constructed a series of wooden palisades along a river bend, creating an artificial chokepoint across the open ground the Takeda cavalry needed to build their charge. Behind the palisades, he massed 3,000 matchlock ashigaru in rotating volley formations.

The battle was not decided by the fighting — it was decided before the fighting began. By the time Katsuyori's cavalry reached the palisades, their charge momentum had been spent on broken ground and obstacle crossing. They arrived tired and disordered, directly into the massed volley fire of organised matchlock rotation. Unit after unit charged and was destroyed. The Takeda clan never recovered.`,
  odds: {
    victorForce: '38,000 (Oda-Tokugawa)',
    defeatedForce: '15,000 (Takeda)',
    notation: '2.5:1 numerical advantage for victor — but the Takeda cavalry was qualitatively dominant before the battle',
  },
  tacticsUsed: ['chokepoint-defence', 'focus-fire-rout'],
  phases: [
    {
      number: 1,
      title: 'The Palisade Construction',
      description: 'Nobunaga erected wooden palisade barriers along the Rengogawa river bend, channelling the battlefield into a narrow killing ground. The palisades were not walls — they were designed to break cavalry momentum and funnel attackers into a kill zone.',
      diagramHighlights: ['palisade-1', 'palisade-2', 'palisade-3'],
    },
    {
      number: 2,
      title: 'The First Takeda Charge',
      description: 'Takeda cavalry units charged across the river and into the palisade line. The crossing broke their formation and speed. As they attempted to clear the obstacles, matchlock volleys fired in rotation: one rank fires, steps back to reload, next rank fires. The effect was a continuous wall of shot.',
      diagramHighlights: ['takeda-cav-1', 'takeda-cav-2', 'matchlock-line'],
    },
    {
      number: 3,
      title: 'Volley Rotation and Unit Destruction',
      description: 'Wave after wave of Takeda cavalry charged and was destroyed. The matchlock rotation — a technique Nobunaga had trained specifically for this engagement — meant there was no pause in fire for reloading. As each Takeda unit was annihilated, the next charged into the same kill zone. The Takeda commanders had no counter.',
      diagramHighlights: ['matchlock-line', 'takeda-cav-3', 'kill-zone'],
    },
    {
      number: 4,
      title: 'The Collapse and Pursuit',
      description: 'After the cavalry charges failed, the Takeda infantry also advanced and was repulsed. With their elite cavalry arm destroyed and commanders killed, the Takeda army collapsed. Oda-Tokugawa forces pursued aggressively, killing many of the Takeda senior commanders including several of Shingen\'s old generals.',
      diagramHighlights: ['oda-pursuit', 'takeda-retreat'],
    },
  ],
  outcome: 'Decisive Oda-Tokugawa victory. The Takeda lost an estimated 10,000 men including most of their senior commanders. The Takeda cavalry — the most feared mounted arm in Japan — was effectively destroyed as a fighting force. The Takeda clan never threatened Oda power again and collapsed within seven years.',
  whyItWorked: `Nobunaga won by refusing to fight the battle the Takeda expected. Katsuyori had inherited the finest cavalry force in Japan and expected to use it the same way his father always had — shock charges that broke infantry lines before they could respond. Nobunaga removed the conditions that made cavalry effective: space, speed, and a soft target.

The palisades were not a defensive wall — they were a morale and momentum trap. Cavalry charging into obstacles slows, disorders, and arrives at the fight already fatigued. Combined with the psychological terror of continuous matchlock fire that could not be dodged or deflected, even the bravest Takeda horsemen had no viable tactical option once the charge began.

The deeper lesson is that the battle was decided by preparation, not execution. Nobunaga spent months training his matchlock rotation. He chose the river bend specifically. He built the palisades the night before. By the time swords were drawn, the outcome was determined. Katsuyori charged because he had no other idea. Nobunaga waited because he had already won.`,
  diagram: {
    width: 680,
    height: 500,
    terrain: [
      { type: 'river', x: 0, y: 200, width: 680, height: 50, label: 'Rengogawa River' },
      { type: 'wall', x: 130, y: 250, width: 420, height: 20, label: 'Palisade Line' },
    ],
    units: [
      // Oda matchlock lines behind palisades
      { id: 'matchlock-1', x: 155, y: 290, width: 90, height: 40, type: 'matchlock-ashigaru', faction: 'ally', label: 'Matchlock Rank 1', role: 'volley fire' },
      { id: 'matchlock-2', x: 270, y: 290, width: 90, height: 40, type: 'matchlock-ashigaru', faction: 'ally', label: 'Matchlock Rank 1', role: 'volley fire' },
      { id: 'matchlock-3', x: 385, y: 290, width: 90, height: 40, type: 'matchlock-ashigaru', faction: 'ally', label: 'Matchlock Rank 1', role: 'volley fire' },
      { id: 'matchlock-4', x: 155, y: 340, width: 90, height: 40, type: 'matchlock-ashigaru', faction: 'ally', label: 'Matchlock Rank 2', role: 'reloading' },
      { id: 'matchlock-5', x: 270, y: 340, width: 90, height: 40, type: 'matchlock-ashigaru', faction: 'ally', label: 'Matchlock Rank 2', role: 'reloading' },
      { id: 'matchlock-6', x: 385, y: 340, width: 90, height: 40, type: 'matchlock-ashigaru', faction: 'ally', label: 'Matchlock Rank 2', role: 'reloading' },
      // Oda-Tokugawa infantry flanks
      { id: 'oda-spear-left', x: 55, y: 300, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Oda Spear', role: 'guard left flank' },
      { id: 'oda-spear-right', x: 510, y: 300, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Oda Spear', role: 'guard right flank' },
      { id: 'oda-general', x: 295, y: 420, width: 90, height: 40, type: 'general', faction: 'ally', label: 'Nobunaga', role: 'commanding' },
      // Takeda cavalry charges
      { id: 'takeda-cav-1', x: 155, y: 80, width: 90, height: 40, type: 'cavalry', faction: 'enemy', label: 'Takeda Cavalry' },
      { id: 'takeda-cav-2', x: 295, y: 80, width: 90, height: 40, type: 'cavalry', faction: 'enemy', label: 'Takeda Cavalry' },
      { id: 'takeda-cav-3', x: 435, y: 80, width: 90, height: 40, type: 'cavalry', faction: 'enemy', label: 'Takeda Cavalry' },
      { id: 'takeda-infantry', x: 295, y: 30, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Takeda Infantry' },
      { id: 'takeda-general', x: 510, y: 40, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Katsuyori' },
    ],
    arrows: [
      // Cavalry charges
      { id: 'charge-1', type: 'attack', path: 'M200 120 L200 200', dashed: true, label: 'Charge' },
      { id: 'charge-2', type: 'attack', path: 'M340 120 L340 200', dashed: true, label: 'Charge' },
      { id: 'charge-3', type: 'attack', path: 'M480 120 L480 200', dashed: true, label: 'Charge' },
      // Volley fire
      { id: 'volley-1', type: 'attack', path: 'M200 288 L200 252' },
      { id: 'volley-2', type: 'attack', path: 'M315 288 L315 252' },
      { id: 'volley-3', type: 'attack', path: 'M430 288 L430 252' },
    ],
    labels: [
      { id: 'palisade-label', x: 340, y: 242, text: 'PALISADE LINE', fontSize: 10 },
      { id: 'volley-label', x: 340, y: 275, text: 'ROTATING VOLLEY FIRE', fontSize: 10 },
      { id: 'charge-label', x: 340, y: 68, text: 'TAKEDA CAVALRY CHARGES', fontSize: 10 },
    ],
    zones: [
      { id: 'kill-zone', type: 'kill-zone', shape: 'rect', props: { x: 130, y: 195, w: 420, h: 100 }, label: 'Kill zone', opacity: 0.18 },
    ],
  },
  historicalAccuracy: 'verified',
  sources: [
    'Shinchō-kō ki (Chronicle of Lord Nobunaga)',
    'Mikawa Go Fudoki',
    'Stephen Turnbull — Nagashino 1575: Slaughter at the Barricades',
  ],
}

export default nagashino
