export type ValorantRole = 'Duelist' | 'Initiator' | 'Controller' | 'Sentinel';

export type MapSite = 'A' | 'B' | 'C' | 'Mid';

export interface MapCallout {
  name: string;
  x: number; // Percentage 0-100
  y: number; // Percentage 0-100
  site?: MapSite;
}

export interface ValorantMap {
  id: string;
  name: string;
  location: string;
  sites: MapSite[];
  callouts: MapCallout[];
  attackerSpawn: { x: number; y: number };
  defenderSpawn: { x: number; y: number };
  aSitePos: { x: number; y: number };
  bSitePos: { x: number; y: number };
  cSitePos?: { x: number; y: number };
  description: string;
  bgGradient: string;
  accentColor: string;
}

export type AbilityType = 'smoke' | 'wall' | 'molly' | 'flash' | 'recon' | 'trap' | 'teleport' | 'ult' | 'placeable' | 'dash';

export interface AgentAbility {
  id: string;
  name: string;
  key: 'C' | 'Q' | 'E' | 'X';
  type: AbilityType;
  description: string;
  radius?: number; // In canvas grid percentage
  duration?: number; // In seconds
  color: string;
  icon?: string;
}

export interface ValorantAgent {
  id: string;
  name: string;
  role: ValorantRole;
  color: string;
  abilities: AgentAbility[];
  avatarUrl?: string;
}

export type TeamSide = 'attacker' | 'defender';

export interface AgentMarker {
  id: string;
  agentId: string;
  x: number; // 0-100 percentage
  y: number; // 0-100 percentage
  team: TeamSide;
  rotation?: number; // degrees
  label?: string;
  isDead?: boolean;
  health?: number;
}

export interface AbilityMarker {
  id: string;
  agentId: string;
  abilityId: string;
  x: number;
  y: number;
  endX?: number;
  endY?: number;
  team: TeamSide;
  rotation?: number;
  radius?: number; // Percentage radius
  color?: string;
  label?: string;
}

export type ToolType =
  | 'select'
  | 'move'
  | 'pen'
  | 'line'
  | 'arrow'
  | 'dashed_arrow'
  | 'curve'
  | 'wall'
  | 'eraser'
  | 'ping_danger'
  | 'ping_caution'
  | 'ping_spike'
  | 'ping_defuse'
  | 'text';

export interface Point {
  x: number;
  y: number;
}

export interface DrawShape {
  id: string;
  tool: ToolType;
  points: Point[];
  color: string;
  strokeWidth: number;
  team?: TeamSide;
  text?: string;
}

export interface PingMarker {
  id: string;
  x: number;
  y: number;
  type: 'danger' | 'caution' | 'spike' | 'defuse' | 'rotate' | 'text';
  label?: string;
  team?: TeamSide;
}

export interface NoteMarker {
  id: string;
  x: number;
  y: number;
  text: string;
  author?: string;
  color?: string;
}

export interface StrategyStep {
  id: string;
  stepNumber: number;
  title: string;
  notes: string;
  durationSeconds: number;
  agents: AgentMarker[];
  abilities: AbilityMarker[];
  drawings: DrawShape[];
  pings: PingMarker[];
  notesMarkers: NoteMarker[];
}

export interface Strategy {
  id: string;
  title: string;
  description: string;
  mapId: string;
  side: 'attacker' | 'defender' | 'both';
  tags: string[];
  author: string;
  likes: number;
  isPublic: boolean;
  steps: StrategyStep[];
  agentComposition: string[]; // Agent IDs
  createdAt: string;
  updatedAt: string;
}

export interface Lineup {
  id: string;
  title: string;
  mapId: string;
  agentId: string;
  abilityId: string;
  side: TeamSide;
  standX: number;
  standY: number;
  targetX: number;
  targetY: number;
  aimGuideText: string;
  crosshairTip: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  throwType: 'Standing' | 'Jumpthrow' | 'Running' | '1-Bounce' | '2-Bounce';
  tags: string[];
  author: string;
  likes: number;
}

export interface MatchEvent {
  id: string;
  timeSeconds: number;
  roundNum: number;
  type: 'kill' | 'plant' | 'defuse' | 'ability_use';
  player: string;
  playerAgent: string;
  playerTeam: TeamSide;
  targetPlayer?: string;
  targetAgent?: string;
  x: number;
  y: number;
  weaponOrAbility?: string;
}

export interface MatchRound {
  roundNum: number;
  winner: TeamSide;
  winType: 'elimination' | 'spike_exploded' | 'spike_defused' | 'time_out';
  scoreAttackers: number;
  scoreDefenders: number;
  events: MatchEvent[];
  plantX?: number;
  plantY?: number;
  plantTime?: number;
}

export interface ValorantMatch {
  matchId: string;
  mapId: string;
  mode: string;
  date: string;
  duration: string;
  result: string; // e.g. "13 - 11 WIN"
  teamAttackers: { name: string; tag: string; players: string[] };
  teamDefenders: { name: string; tag: string; players: string[] };
  rounds: MatchRound[];
}

export type ThemePreset =
  | 'classic-dark'
  | 'radiant-gold'
  | 'cyberpunk-neon'
  | 'tactical-slate'
  | 'valorant-crimson';

export interface AppSettings {
  theme: ThemePreset;
  showCalloutLabels: boolean;
  gridOverlay: 'none' | 'grid' | 'hex';
  agentIconStyle: 'icon' | 'badge' | 'neon';
  drawThickness: number;
  mapOpacity: number;
  snapToGrid: boolean;
  animateSteps: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: 'Owner' | 'Coach' | 'IGL' | 'Player' | 'Analyst';
  avatar: string;
  status: 'online' | 'offline' | 'editing';
  assignedAgent?: string;
}

export interface TeamWorkspace {
  id: string;
  teamName: string;
  tag: string;
  plan: 'Pro Team' | 'Free';
  seatsUsed: number;
  maxSeats: number;
  members: TeamMember[];
  sharedPlaybooks: string[]; // Strategy IDs
}
