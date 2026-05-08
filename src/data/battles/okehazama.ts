import type { HistoricalBattle } from '../types'

const okehazama: HistoricalBattle = {
  id: 'okehazama',
  title: 'Battle of Okehazama',
  year: 1560,
  location: 'Okehazama, Owari Province (modern Nagoya area)',
  commanders: {
    victor: {
      name: 'Oda Nobunaga',
      clan: 'Oda',
      forces: '2,000–3,000 men',
    },
    defeated: {
      name: 'Imagawa Yoshimoto',
      clan: 'Imagawa',
      forces: '25,000–40,000 men',
    },
  },
  context: `In 1560, Imagawa Yoshimoto led one of the largest armies seen in central Japan on a march toward Kyoto, using Owari Province — Nobunaga's domain — as his road. The Imagawa force was overwhelming. Yoshimoto commanded at least 25,000 men, possibly more. Nobunaga had perhaps 2,000 available. Every rational analysis said Nobunaga was finished.

Nobunaga refused the rational analysis. He could not win a pitched battle. He could not defend his castles — Imagawa would simply bypass or besiege them. What he could do was find the one scenario where his disadvantage in numbers became irrelevant, and strike there with everything.

Yoshimoto, confident in his overwhelming strength, had halted his vanguard at Okehazama for a rest. His main force was strung out along the road. A violent summer thunderstorm struck at midday, reducing visibility to near zero and masking sound. Nobunaga's entire force emerged from concealment in a nearby gorge and attacked the Imagawa command camp directly. In the confusion and chaos of the storm, Yoshimoto's bodyguards could not react in time. He was killed within minutes of the attack beginning. The greatest army in central Japan collapsed and retreated without a battle.`,
  odds: {
    victorForce: '2,000–3,000 (Oda)',
    defeatedForce: '25,000–40,000 (Imagawa)',
    notation: 'Approximately 13:1 numerical disadvantage for the victor',
  },
  tacticsUsed: ['forest-concealment', 'general-kill-strike'],
  phases: [
    {
      number: 1,
      title: 'Refusing the Impossible Battle',
      description: 'Nobunaga\'s senior commanders advocated for a last stand defence of Kiyosu Castle. Nobunaga rejected this — a siege would eventually fail against such numbers. Instead, he marched his small force out to find the single moment where numbers did not matter: a direct strike at Imagawa Yoshimoto\'s command position.',
      diagramHighlights: ['oda-force'],
    },
    {
      number: 2,
      title: 'Concealment and the Storm',
      description: 'Nobunaga\'s force moved under cover of the Okehazama gorge and surrounding woodland, approaching the Imagawa camp unseen. The midday thunderstorm arrived at the critical moment — rain, wind, and thunder masked the sound of the approaching Oda force and reduced visibility to a few metres.',
      diagramHighlights: ['oda-concealed', 'storm-zone'],
    },
    {
      number: 3,
      title: 'The Strike on the Command Camp',
      description: 'Oda forces emerged from the tree line directly into the Imagawa command encampment. The attack was completely unexpected — Yoshimoto\'s bodyguards initially thought the sudden movement was a drunken brawl among their own men. By the time they understood it was an assault, Nobunaga\'s samurai were already in the camp.',
      diagramHighlights: ['oda-force', 'imagawa-camp', 'imagawa-general'],
    },
    {
      number: 4,
      title: 'The Death of Yoshimoto',
      description: 'Imagawa Yoshimoto was killed in the initial assault — accounts differ on whether he was taken alive briefly or killed immediately. His death was announced and spread through the Imagawa ranks within minutes. An army of 25,000 men, its commander dead and its command structure decapitated, had no orders, no leader, and no coherent plan. It retreated.',
      diagramHighlights: ['imagawa-general', 'imagawa-rout'],
    },
  ],
  outcome: 'Decisive Oda victory. Imagawa Yoshimoto killed. The Imagawa army, one of the most powerful in Japan, dissolved without fighting a battle. Nobunaga\'s reputation was established overnight — a nobody from a minor clan had killed the most powerful daimyo in the region with a fraction of his forces. The political consequences were enormous: Tokugawa Ieyasu, then an Imagawa vassal, was freed from his hostage status and would eventually become Nobunaga\'s most important ally.',
  whyItWorked: `Okehazama is not a military lesson about tactics — it is a lesson about the willingness to reject the conventional analysis of a situation. Every conventional option Nobunaga had was losing. Defending was losing. Retreating was losing. A pitched battle was losing. What remained was the unconventional, and Nobunaga had the clarity to see it.

The battle worked because Yoshimoto never considered it a possibility. A 2,000-man force does not attack a 25,000-man army at its command camp. It simply does not happen. This certainty — the enemy's certainty that you will not do something — is itself a weapon. Nobunaga weaponised the unthinkable.

The storm was fortune, but fortune favours the general already in motion. Nobunaga was already advancing when the storm hit. A general waiting in his castle would have watched the same storm pass and accomplished nothing. The lesson is not "wait for storms." The lesson is: commit to the unconventional action, and be ready when conditions turn in your favour.`,
  diagram: {
    width: 680,
    height: 500,
    terrain: [
      { type: 'forest', x: 0, y: 0, width: 200, height: 500, label: 'Okehazama Gorge' },
      { type: 'forest', x: 0, y: 0, width: 100, height: 200, label: 'Forest cover' },
      { type: 'road', x: 480, y: 0, width: 200, height: 500, label: 'Tokaido Road' },
    ],
    units: [
      // Imagawa camp — resting, vulnerable
      { id: 'imagawa-general', x: 360, y: 180, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Yoshimoto — TARGET' },
      { id: 'imagawa-guard-1', x: 280, y: 210, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Imagawa Guard' },
      { id: 'imagawa-guard-2', x: 440, y: 210, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Imagawa Guard' },
      { id: 'imagawa-rear-1', x: 520, y: 120, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Imagawa Column' },
      { id: 'imagawa-rear-2', x: 520, y: 200, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Imagawa Column' },
      { id: 'imagawa-rear-3', x: 520, y: 280, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Imagawa Column' },
      // Oda emerging from concealment
      { id: 'oda-strike-1', x: 155, y: 200, width: 90, height: 40, type: 'katana-samurai', faction: 'ally', label: 'Oda Samurai', role: 'strike force' },
      { id: 'oda-strike-2', x: 155, y: 260, width: 90, height: 40, type: 'katana-samurai', faction: 'ally', label: 'Oda Samurai', role: 'strike force' },
      { id: 'oda-cavalry', x: 155, y: 140, width: 90, height: 40, type: 'cavalry', faction: 'ally', label: 'Oda Cavalry', role: 'lead charge' },
      { id: 'nobunaga', x: 155, y: 330, width: 90, height: 40, type: 'general', faction: 'ally', label: 'Nobunaga', role: 'commanding' },
    ],
    arrows: [
      // Oda emerging and striking
      { id: 'oda-emerge', type: 'attack', path: 'M200 200 Q260 190 360 183' },
      { id: 'oda-cav', type: 'sweep', path: 'M200 160 Q280 155 360 175', label: 'Strike' },
      // Imagawa column unable to react
      { id: 'imagawa-no-react', type: 'retreat', path: 'M565 120 L565 50', dashed: true, label: 'Cannot react' },
    ],
    labels: [
      { id: 'storm', x: 340, y: 50, text: 'THUNDERSTORM — ZERO VISIBILITY', fontSize: 10 },
      { id: 'camp', x: 380, y: 165, text: 'COMMAND CAMP', fontSize: 10 },
      { id: 'hidden', x: 100, y: 135, text: 'HIDDEN', fontSize: 10 },
    ],
    zones: [
      { id: 'storm-zone', type: 'danger', shape: 'rect', props: { x: 0, y: 0, w: 680, h: 500 }, label: 'Storm visibility', opacity: 0.06 },
      { id: 'camp-zone', type: 'kill-zone', shape: 'ellipse', props: { cx: 380, cy: 195, rx: 140, ry: 70 }, label: 'Target camp', opacity: 0.18 },
    ],
  },
  historicalAccuracy: 'reconstructed',
  sources: [
    'Shinchō-kō ki (Chronicle of Lord Nobunaga)',
    'Stephen Turnbull — War in Japan: 1467-1615',
    'Jeroen Lamers — Japonius Tyrannus',
  ],
}

export default okehazama
