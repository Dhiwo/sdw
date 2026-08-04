import { ValorantMatch } from '../types';

export const SAMPLE_MATCHES: ValorantMatch[] = [
  {
    matchId: 'vct-2026-ascent-01',
    mapId: 'ascent',
    mode: 'Competitive (VCT Masters Grand Final)',
    date: '2026-08-02',
    duration: '48m 12s',
    result: '13 - 11 VICTORY',
    teamAttackers: {
      name: 'Sentinels',
      tag: 'SEN',
      players: ['SEN TenZ (Jett)', 'SEN Zekken (Raze)', 'SEN Sacy (Sova)', 'SEN Johnqt (Cypher)', 'SEN Zellsis (Omen)'],
    },
    teamDefenders: {
      name: 'Gen.G Esports',
      tag: 'GEN',
      players: ['GEN t3xture (Jett)', 'GEN Meteor (Killjoy)', 'GEN Lakia (Sova)', 'GEN Munchkin (Viper)', 'GEN Karon (Omen)'],
    },
    rounds: [
      {
        roundNum: 1,
        winner: 'attacker',
        winType: 'elimination',
        scoreAttackers: 1,
        scoreDefenders: 0,
        plantX: 80,
        plantY: 30,
        plantTime: 45,
        events: [
          { id: 'e1', timeSeconds: 15, roundNum: 1, type: 'ability_use', player: 'SEN Sacy', playerAgent: 'sova', playerTeam: 'attacker', x: 84, y: 75, weaponOrAbility: 'Recon Dart' },
          { id: 'e2', timeSeconds: 28, roundNum: 1, type: 'kill', player: 'SEN TenZ', playerAgent: 'jett', playerTeam: 'attacker', targetPlayer: 'GEN t3xture', targetAgent: 'jett', x: 82, y: 35, weaponOrAbility: 'Ghost' },
          { id: 'e3', timeSeconds: 45, roundNum: 1, type: 'plant', player: 'SEN Johnqt', playerAgent: 'cypher', playerTeam: 'attacker', x: 80, y: 30 },
          { id: 'e4', timeSeconds: 58, roundNum: 1, type: 'kill', player: 'SEN Zekken', playerAgent: 'raze', playerTeam: 'attacker', targetPlayer: 'GEN Karon', targetAgent: 'omen', x: 85, y: 22, weaponOrAbility: 'Classic' },
        ],
      },
      {
        roundNum: 12,
        winner: 'attacker',
        winType: 'spike_exploded',
        scoreAttackers: 7,
        scoreDefenders: 5,
        plantX: 20,
        plantY: 30,
        plantTime: 50,
        events: [
          { id: 'e12_1', timeSeconds: 20, roundNum: 12, type: 'ability_use', player: 'SEN Zellsis', playerAgent: 'omen', playerTeam: 'attacker', x: 25, y: 60, weaponOrAbility: 'Dark Cover Smoke' },
          { id: 'e12_2', timeSeconds: 38, roundNum: 12, type: 'kill', player: 'SEN Zekken', playerAgent: 'raze', playerTeam: 'attacker', targetPlayer: 'GEN Meteor', targetAgent: 'killjoy', x: 22, y: 32, weaponOrAbility: 'Vandal' },
          { id: 'e12_3', timeSeconds: 50, roundNum: 12, type: 'plant', player: 'SEN Johnqt', playerAgent: 'cypher', playerTeam: 'attacker', x: 20, y: 30 },
          { id: 'e12_4', timeSeconds: 85, roundNum: 12, type: 'kill', player: 'SEN TenZ', playerAgent: 'jett', playerTeam: 'attacker', targetPlayer: 'GEN Lakia', targetAgent: 'sova', x: 18, y: 22, weaponOrAbility: 'Operator' },
        ],
      },
    ],
  },
  {
    matchId: 'radiant-ranked-haven-02',
    mapId: 'haven',
    mode: 'Radiant Ranked Match',
    date: '2026-08-03',
    duration: '39m 40s',
    result: '13 - 9 VICTORY',
    teamAttackers: {
      name: 'Radiant Attackers',
      tag: 'RAD',
      players: ['Radiant_Jett', 'AvergeSova', 'OmenGod', 'ViperQueen', 'KJ_Pro'],
    },
    teamDefenders: {
      name: 'Immortal Defenders',
      tag: 'IMM',
      players: ['Immortal_Reyna', 'BrimMain', 'FadeUser', 'CypherGod', 'BreachMain'],
    },
    rounds: [
      {
        roundNum: 1,
        winner: 'attacker',
        winType: 'spike_exploded',
        scoreAttackers: 1,
        scoreDefenders: 0,
        plantX: 82,
        plantY: 28,
        plantTime: 38,
        events: [
          { id: 'e_h1', timeSeconds: 12, roundNum: 1, type: 'kill', player: 'Radiant_Jett', playerAgent: 'jett', playerTeam: 'attacker', targetPlayer: 'Immortal_Reyna', targetAgent: 'reyna', x: 88, y: 65, weaponOrAbility: 'Ghost' },
          { id: 'e_h2', timeSeconds: 38, roundNum: 1, type: 'plant', player: 'KJ_Pro', playerAgent: 'killjoy', playerTeam: 'attacker', x: 82, y: 28 },
        ],
      },
    ],
  },
];
