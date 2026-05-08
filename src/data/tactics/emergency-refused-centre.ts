import type { Tactic } from '../types'

const emergencyRefusedCentre: Tactic = {
  id: 'emergency-refused-centre',
  title: 'Emergency Refused Centre',
  subtitle: 'Pull the breaking centre back and close the wings before it collapses',
  category: 'pivot',
  difficulty: 2,
  whenToUse: [
    'your centre infantry is near rout and cannot be reinforced fast enough',
    'your wing units are still intact and have not engaged heavily',
    'you need to buy 30-60 seconds to stabilise the battle',
    'enemy is concentrating their attack on your centre',
  ],
  conditions: {
    requires: [
      'Wing units that are still combat-effective',
      'A centre unit that has not yet routed — only wavering',
    ],
    ideal: [
      'Your general is close enough to rally the centre during the withdrawal',
      'Wing units are spear infantry — they form an angled line effectively',
      'Enemy has not yet committed cavalry to exploit the gap',
    ],
    avoid: [
      'Centre has already routed — the gap is open, this tactic is too late',
      'Enemy cavalry is already sweeping the flanks',
      'Wing units are also under heavy pressure',
    ],
  },
  strengths: [
    'Converts a breaking formation into a new defensive V-shape',
    'Buys time for the centre to recover morale while wings hold',
    'Denies the enemy the breakthrough they expected',
    'Can catch an over-pursuing enemy in a new trap if executed perfectly',
  ],
  weaknesses: [
    'Pulling the centre back creates a temporary gap the enemy can exploit',
    'Requires quick hands — the centre must move before it routs',
    'The new V-shape is weaker than the original line — you are buying time, not winning',
  ],
  counters: [
    'Enemy having cavalry ready to charge through the gap before wings close',
    'Centre routing during the withdrawal rather than falling back in order',
    'Enemy ignoring the V-shape and attacking around the outside of the wings',
  ],
  goodAgainst: [
    'Situations where the battle is lost if you do not adapt',
    'Enemies who commit everything to the centre breakthrough',
    'Buying time for cavalry reinforcements to arrive',
  ],
  diagram: {
    width: 680,
    height: 500,
    units: [
      // Enemy pushing the centre
      { id: 'enemy-centre', x: 295, y: 80, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Breakthrough' },
      { id: 'enemy-left', x: 175, y: 100, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      { id: 'enemy-right', x: 415, y: 100, width: 90, height: 40, type: 'enemy-generic', faction: 'enemy', label: 'Enemy Spear' },
      // Ally centre — wavering, being pulled back
      { id: 'ally-centre', x: 295, y: 210, width: 90, height: 40, type: 'yari-ashigaru', faction: 'ally', label: 'Yari Ashigaru', role: 'fall back NOW' },
      // Ally wings — pivoting inward and back
      { id: 'ally-wing-left', x: 120, y: 180, width: 90, height: 40, type: 'yari-samurai', faction: 'ally', label: 'Yari Samurai', role: 'pivot inward', angle: 30 },
      { id: 'ally-wing-right', x: 470, y: 180, width: 90, height: 40, type: 'yari-samurai', faction: 'ally', label: 'Yari Samurai', role: 'pivot inward', angle: -30 },
      // General rallying centre
      { id: 'ally-general', x: 295, y: 300, width: 90, height: 40, type: 'general', faction: 'ally', label: 'General', role: 'rally centre' },
      // Ally archers behind
      { id: 'ally-bow', x: 295, y: 370, width: 90, height: 40, type: 'bow-ashigaru', faction: 'ally', label: 'Bow Ashigaru', role: 'fire at breakthrough' },
    ],
    arrows: [
      // Centre pulling back
      { id: 'centre-retreat', type: 'retreat', path: 'M340 208 L340 295', dashed: true, label: 'Fall back' },
      // Wings pivoting to form V
      { id: 'wing-left-pivot', type: 'move', path: 'M165 178 Q215 220 295 240' },
      { id: 'wing-right-pivot', type: 'move', path: 'M515 178 Q465 220 385 240' },
      // Archers targeting breakthrough
      { id: 'bow-fire', type: 'attack', path: 'M340 368 L340 122' },
    ],
    labels: [
      { id: 'danger', x: 340, y: 168, text: 'GAP — CLOSE FAST', fontSize: 10 },
      { id: 'new-line', x: 340, y: 255, text: 'NEW DEFENSIVE V', fontSize: 10 },
    ],
    zones: [
      { id: 'gap', type: 'danger', shape: 'rect', props: { x: 215, y: 140, w: 250, h: 80 }, label: 'Danger gap', opacity: 0.18 },
    ],
  },
  steps: [
    {
      number: 1,
      title: 'Recognise the breaking point early',
      description: 'Watch your centre unit\'s morale bar constantly. When it drops into yellow and units start wavering, that is your signal to act. Do not wait for red. A unit pulled back in yellow can be rallied. A unit that hits red and routs takes the whole line with it.',
      tip: 'Look for the wavering animation — units shuffle and slow down before they rout. That is your 10-second window.',
      diagramHighlight: ['ally-centre'],
    },
    {
      number: 2,
      title: 'Order the centre to fall back immediately',
      description: 'Pull the centre unit back to behind your general\'s position. Do not move it sideways — straight back. The goal is to create depth, not a gap. Move your general forward to meet it — the general\'s presence will stabilise the wavering unit faster than anything else.',
      warning: 'If you move the centre sideways, you create a gap that enemy infantry can pour through. Move it straight back.',
      diagramHighlight: ['ally-centre', 'ally-general'],
    },
    {
      number: 3,
      title: 'Pivot both wings inward and forward',
      description: 'The moment the centre starts moving back, order both wing units to pivot inward at 45 degrees. They should angle toward the space the centre vacated, forming the sides of a V-shape. This closes the gap from both sides while the centre recovers.',
      warning: 'Speed is everything. Wings that move 5 seconds after the centre falls back are too slow — the enemy is already through.',
      diagramHighlight: ['ally-wing-left', 'ally-wing-right'],
    },
    {
      number: 4,
      title: 'Fire into the enemy breakthrough attempt',
      description: 'If you have archers, direct their fire into the enemy unit that is pushing the breakthrough. As the enemy advances into the V-shape, they are funnelled into a narrowing gap with your wings on both sides. Archers firing from behind add to the crossfire.',
      diagramHighlight: ['ally-bow', 'enemy-centre'],
    },
    {
      number: 5,
      title: 'Stabilise and look for the counter',
      description: 'Once the V-shape is formed and holding, the emergency is contained. Your centre is recovering morale behind the general. Now assess: can you push the wings forward to close the V and trap the enemy who advanced? A successful refused centre can become a pincer if executed perfectly.',
      tip: 'The enemy who committed hard to your centre is now surrounded on three sides by your V. If their morale is low, push now.',
      diagramHighlight: ['ally-centre', 'ally-wing-left', 'ally-wing-right', 'ally-general', 'enemy-centre'],
    },
  ],
  tags: ['pivot', 'recovery', 'intermediate', 'centre', 'emergency', 'defensive'],
  relatedTactics: ['refused-flank', 'fighting-retreat', 'hill-hold'],
  author: 'built-in',
  createdAt: '2026-05-08',
}

export default emergencyRefusedCentre
