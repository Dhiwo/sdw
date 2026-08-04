import { Strategy } from '../types';

export const PUBLIC_STRATEGIES: Strategy[] = [
  {
    id: 'strat-fnc-ascent-a-exec',
    title: 'Fnatic Ascent A Site Heavy Execute (VCT Masters)',
    description: 'Boaster\'s signature Ascent A site execute using Jett dash, Sova recon dart deep heaven, and Omen smoke on tree door.',
    mapId: 'ascent',
    side: 'attacker',
    tags: ['Full Buy', 'VCT Pro', 'A Site', 'Execute'],
    author: 'Fnatic_Coach',
    likes: 3420,
    isPublic: true,
    agentComposition: ['jett', 'sova', 'omen', 'killjoy', 'kayo'],
    createdAt: '2026-06-15',
    updatedAt: '2026-06-15',
    steps: [
      {
        id: 'step-1',
        stepNumber: 1,
        title: 'Setup & Default Main Control',
        notes: 'Sova shoots Recon Dart to A Heaven. Omen places smoke on Tree Door and Heaven.',
        durationSeconds: 15,
        agents: [
          { id: 'a1', agentId: 'jett', x: 80, y: 70, team: 'attacker', label: 'Jett' },
          { id: 'a2', agentId: 'sova', x: 84, y: 75, team: 'attacker', label: 'Sova' },
          { id: 'a3', agentId: 'omen', x: 75, y: 70, team: 'attacker', label: 'Omen' },
          { id: 'a4', agentId: 'killjoy', x: 50, y: 80, team: 'attacker', label: 'KJ (Flank)' },
        ],
        abilities: [
          { id: 'ab1', agentId: 'sova', abilityId: 'recon_bolt', x: 84, y: 75, endX: 85, endY: 22, team: 'attacker', color: '#60a5fa' },
          { id: 'ab2', agentId: 'omen', abilityId: 'dark_cover', x: 68, y: 38, team: 'attacker', radius: 8, color: '#6366f1' },
          { id: 'ab3', agentId: 'omen', abilityId: 'dark_cover', x: 85, y: 20, team: 'attacker', radius: 8, color: '#6366f1' },
        ],
        drawings: [
          { id: 'd1', tool: 'arrow', points: [{ x: 80, y: 70 }, { x: 82, y: 35 }], color: '#facc15', strokeWidth: 3, team: 'attacker' },
        ],
        pings: [
          { id: 'p1', x: 80, y: 30, type: 'danger', label: 'A Site Generator' },
        ],
        notesMarkers: [
          { id: 'n1', x: 84, y: 55, text: 'Wait for Recon Dart tick before entry' },
        ],
      },
      {
        id: 'step-2',
        stepNumber: 2,
        title: 'Site Entry, Generator Clear & Spike Plant',
        notes: 'Jett dashes into smoke on Generator while Sova shock bolts Wine. Plant Spike default.',
        durationSeconds: 20,
        agents: [
          { id: 'a1', agentId: 'jett', x: 80, y: 32, team: 'attacker', label: 'Jett (On Site)' },
          { id: 'a2', agentId: 'sova', x: 82, y: 45, team: 'attacker', label: 'Sova' },
          { id: 'a3', agentId: 'omen', x: 78, y: 48, team: 'attacker', label: 'Omen' },
          { id: 'a4', agentId: 'killjoy', x: 75, y: 50, team: 'attacker', label: 'KJ' },
        ],
        abilities: [
          { id: 'ab4', agentId: 'killjoy', abilityId: 'nanoswarm', x: 80, y: 30, team: 'attacker', radius: 6, color: '#eab308' },
        ],
        drawings: [
          { id: 'd2', tool: 'arrow', points: [{ x: 78, y: 48 }, { x: 68, y: 38 }], color: '#22c55e', strokeWidth: 3, team: 'attacker' },
        ],
        pings: [
          { id: 'p2', x: 80, y: 30, type: 'spike', label: 'Spike Planted' },
        ],
        notesMarkers: [],
      },
    ],
  },
  {
    id: 'strat-sen-haven-c-split',
    title: 'Sentinels Haven C Site Garage & Long Pinch',
    description: 'Pincer strat on C Site with 2 C Long and 3 Garage. Viper wall isolates C Backsite while Breach stuns C Link.',
    mapId: 'haven',
    side: 'attacker',
    tags: ['Split Push', 'Pincer', 'C Site', 'Radiant'],
    author: 'TenZ_Playbook',
    likes: 2890,
    isPublic: true,
    agentComposition: ['jett', 'breach', 'viper', 'cypher', 'omen'],
    createdAt: '2026-07-02',
    updatedAt: '2026-07-02',
    steps: [
      {
        id: 'step-1',
        stepNumber: 1,
        title: 'Garage Control & Breach Faultline',
        notes: 'Breach fires Fault Line through Garage doors. Jett & Cypher push C Long slowly.',
        durationSeconds: 12,
        agents: [
          { id: 'a1', agentId: 'jett', x: 12, y: 65, team: 'attacker', label: 'Jett' },
          { id: 'a2', agentId: 'breach', x: 35, y: 60, team: 'attacker', label: 'Breach' },
          { id: 'a3', agentId: 'viper', x: 32, y: 58, team: 'attacker', label: 'Viper' },
        ],
        abilities: [
          { id: 'ab1', agentId: 'breach', abilityId: 'fault_line', x: 35, y: 48, team: 'attacker', color: '#d97706' },
        ],
        drawings: [],
        pings: [],
        notesMarkers: [],
      },
    ],
  },
  {
    id: 'strat-bind-defense-hookah-hold',
    title: 'Bind B Site Anti-Rush Defense (Cypher + Viper)',
    description: 'Unbreakable B Hookah and B Long defense setup using Cypher double trip and Viper one-way smoke.',
    mapId: 'bind',
    side: 'defender',
    tags: ['Defense', 'Anti-Rush', 'Cypher Setup', 'B Site'],
    author: 'Azkaban_Tactician',
    likes: 1950,
    isPublic: true,
    agentComposition: ['cypher', 'viper', 'raze', 'skye', 'brimstone'],
    createdAt: '2026-07-18',
    updatedAt: '2026-07-18',
    steps: [
      {
        id: 'step-1',
        stepNumber: 1,
        title: 'Hookah One-Way & Trip Placement',
        notes: 'Cypher places Trapwire at Hookah doorway and B Long. Viper primes One-Way cloud.',
        durationSeconds: 10,
        agents: [
          { id: 'd1', agentId: 'cypher', x: 22, y: 32, team: 'defender', label: 'Cypher' },
          { id: 'd2', agentId: 'viper', x: 18, y: 22, team: 'defender', label: 'Viper' },
        ],
        abilities: [
          { id: 'ab1', agentId: 'cypher', abilityId: 'trapwire', x: 28, y: 55, team: 'defender', color: '#f59e0b' },
          { id: 'ab2', agentId: 'viper', abilityId: 'poison_cloud', x: 28, y: 52, team: 'defender', radius: 8, color: '#22c55e' },
        ],
        drawings: [],
        pings: [],
        notesMarkers: [],
      },
    ],
  },
];
