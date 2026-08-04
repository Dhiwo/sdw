import React, { useState, useEffect } from 'react';
import { VALORANT_MAPS } from './data/maps';
import { PUBLIC_STRATEGIES } from './data/publicStrategies';
import { Strategy, ValorantMap, AppSettings, Lineup, ValorantMatch, MatchRound } from './types';
import { Navbar } from './components/Navbar';
import { TacticalBoard } from './components/TacticalBoard/TacticalBoard';
import { PlaybookView } from './components/Playbook/PlaybookView';
import { LineupLibraryView } from './components/Lineups/LineupLibraryView';
import { MatchImporterView } from './components/MatchImporter/MatchImporterView';
import { CommunityHubView } from './components/Community/CommunityHubView';
import { TeamWorkspaceView } from './components/TeamWorkspace/TeamWorkspaceView';
import { AppearanceCustomizer } from './components/Customizer/AppearanceCustomizer';

export default function App() {
  const [activeTab, setActiveTab] = useState<
    'board' | 'playbook' | 'importer' | 'lineups' | 'community' | 'team' | 'customizer'
  >('board');

  const [selectedMap, setSelectedMap] = useState<ValorantMap>(VALORANT_MAPS[0]);

  // Initial Playbook State from LocalStorage or Default
  const [playbook, setPlaybook] = useState<Strategy[]>(() => {
    try {
      const saved = localStorage.getItem('valotactics_playbook');
      return saved ? JSON.parse(saved) : PUBLIC_STRATEGIES;
    } catch {
      return PUBLIC_STRATEGIES;
    }
  });

  // Active Strategy being edited on Tactical Board
  const [activeStrategy, setActiveStrategy] = useState<Strategy>(() => {
    return (
      playbook[0] || {
        id: 'strat-' + Date.now(),
        title: 'Ascent A Site Default Execute',
        description: 'Standard 1-3-1 Ascent default execute with main control.',
        mapId: 'ascent',
        side: 'attacker',
        tags: ['Default', 'A Site', 'Execute'],
        author: 'Your Playbook',
        likes: 0,
        isPublic: false,
        agentComposition: ['jett', 'sova', 'omen', 'killjoy', 'viper'],
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
        steps: [
          {
            id: 'step-1',
            stepNumber: 1,
            title: 'Step 1: Setup & Main Control',
            notes: 'Sova recon dart deep heaven, Omen smokes tree door and heaven.',
            durationSeconds: 15,
            agents: [
              { id: 'a1', agentId: 'jett', x: 80, y: 70, team: 'attacker', label: 'Jett' },
              { id: 'a2', agentId: 'sova', x: 84, y: 75, team: 'attacker', label: 'Sova' },
              { id: 'a3', agentId: 'omen', x: 75, y: 70, team: 'attacker', label: 'Omen' },
            ],
            abilities: [
              { id: 'ab1', agentId: 'omen', abilityId: 'dark_cover', x: 68, y: 38, team: 'attacker', radius: 8, color: '#6366f1' },
            ],
            drawings: [],
            pings: [],
            notesMarkers: [],
          },
        ],
      }
    );
  });

  // App Settings
  const [settings, setSettings] = useState<AppSettings>({
    theme: 'classic-dark',
    showCalloutLabels: true,
    gridOverlay: 'grid',
    agentIconStyle: 'badge',
    drawThickness: 4,
    mapOpacity: 1,
    snapToGrid: false,
    animateSteps: true,
  });

  // Room Code & Modals
  const [roomCode] = useState<string>(() => 'VALO-' + Math.floor(1000 + Math.random() * 9000));
  const [isAICoachOpen, setIsAICoachOpen] = useState(false);
  const [isRoomModalOpen, setIsRoomModalOpen] = useState(false);

  // Sync Playbook to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('valotactics_playbook', JSON.stringify(playbook));
    } catch (e) {
      console.error('Error saving playbook to local storage', e);
    }
  }, [playbook]);

  // Handle map selection
  const handleSelectMap = (mapId: string) => {
    const found = VALORANT_MAPS.find((m) => m.id === mapId);
    if (found) {
      setSelectedMap(found);
      setActiveStrategy((prev) => ({ ...prev, mapId: found.id }));
    }
  };

  // Save strategy to playbook
  const handleSaveStrategyToPlaybook = (strat: Strategy) => {
    const existingIndex = playbook.findIndex((s) => s.id === strat.id);
    if (existingIndex >= 0) {
      const updated = [...playbook];
      updated[existingIndex] = strat;
      setPlaybook(updated);
    } else {
      setPlaybook([strat, ...playbook]);
    }
    alert(`Strategy "${strat.title}" saved to your personal playbook!`);
  };

  // Create new blank strategy
  const handleCreateNewStrategy = () => {
    const newStrat: Strategy = {
      id: 'strat-' + Date.now(),
      title: `${selectedMap.name} Custom Strategy ${playbook.length + 1}`,
      description: 'Custom strategy created on tactical board.',
      mapId: selectedMap.id,
      side: 'attacker',
      tags: ['Custom', 'Tactical'],
      author: 'You',
      likes: 0,
      isPublic: false,
      agentComposition: ['jett', 'sova', 'omen', 'killjoy'],
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      steps: [
        {
          id: 'step-1',
          stepNumber: 1,
          title: 'Step 1: Default Setup',
          notes: 'Place initial agents and utilities.',
          durationSeconds: 15,
          agents: [],
          abilities: [],
          drawings: [],
          pings: [],
          notesMarkers: [],
        },
      ],
    };
    setActiveStrategy(newStrat);
    setActiveTab('board');
  };

  // Select & load strategy from playbook onto board
  const handleSelectStrategyToLoad = (strat: Strategy) => {
    setActiveStrategy(strat);
    const mapObj = VALORANT_MAPS.find((m) => m.id === strat.mapId);
    if (mapObj) setSelectedMap(mapObj);
    setActiveTab('board');
  };

  // Delete strategy
  const handleDeleteStrategy = (id: string) => {
    setPlaybook(playbook.filter((s) => s.id !== id));
  };

  // Toggle public status
  const handleTogglePublic = (id: string) => {
    setPlaybook(
      playbook.map((s) => (s.id === id ? { ...s, isPublic: !s.isPublic } : s))
    );
  };

  // Load lineup onto board
  const handleLoadLineupToBoard = (lineup: Lineup) => {
    const mapObj = VALORANT_MAPS.find((m) => m.id === lineup.mapId);
    if (mapObj) setSelectedMap(mapObj);

    const lineupStep: Strategy = {
      id: 'lineup-strat-' + Date.now(),
      title: lineup.title,
      description: lineup.aimGuideText,
      mapId: lineup.mapId,
      side: lineup.side,
      tags: lineup.tags,
      author: lineup.author,
      likes: lineup.likes,
      isPublic: false,
      agentComposition: [lineup.agentId],
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      steps: [
        {
          id: 'step-1',
          stepNumber: 1,
          title: 'Lineup Setup & Standing Position',
          notes: lineup.aimGuideText,
          durationSeconds: 10,
          agents: [
            {
              id: 'a1',
              agentId: lineup.agentId,
              x: lineup.standX,
              y: lineup.standY,
              team: lineup.side,
              label: 'Standing Spot',
            },
          ],
          abilities: [
            {
              id: 'ab1',
              agentId: lineup.agentId,
              abilityId: lineup.abilityId,
              x: lineup.targetX,
              y: lineup.targetY,
              team: lineup.side,
              radius: 8,
              color: '#ef4444',
            },
          ],
          drawings: [
            {
              id: 'd1',
              tool: 'dashed_arrow',
              points: [
                { x: lineup.standX, y: lineup.standY },
                { x: lineup.targetX, y: lineup.targetY },
              ],
              color: '#eab308',
              strokeWidth: 3,
            },
          ],
          pings: [
            {
              id: 'p1',
              x: lineup.targetX,
              y: lineup.targetY,
              type: 'danger',
              label: 'Impact Zone',
            },
          ],
          notesMarkers: [
            {
              id: 'n1',
              x: lineup.standX,
              y: lineup.standY + 5,
              text: lineup.crosshairTip,
              color: '#eab308',
            },
          ],
        },
      ],
    };

    setActiveStrategy(lineupStep);
    setActiveTab('board');
  };

  // Load match round onto board
  const handleLoadMatchRoundToBoard = (match: ValorantMatch, round: MatchRound) => {
    const mapObj = VALORANT_MAPS.find((m) => m.id === match.mapId);
    if (mapObj) setSelectedMap(mapObj);

    const matchStrat: Strategy = {
      id: 'match-round-' + Date.now(),
      title: `${match.mode}: Round ${round.roundNum} Replay`,
      description: `Replaying round ${round.roundNum} events on ${match.mapId}. Winner: ${round.winner}`,
      mapId: match.mapId,
      side: 'attacker',
      tags: ['Match Replay', `Round ${round.roundNum}`],
      author: 'Match Parser',
      likes: 0,
      isPublic: false,
      agentComposition: ['jett', 'sova', 'omen', 'killjoy'],
      createdAt: match.date,
      updatedAt: match.date,
      steps: [
        {
          id: 'step-1',
          stepNumber: 1,
          title: `Round ${round.roundNum} Replay Events`,
          notes: `Spike plant at ${round.plantX || 80}%, ${round.plantY || 30}%`,
          durationSeconds: 20,
          agents: round.events.map((ev, i) => ({
            id: 'ev-agent-' + i,
            agentId: ev.playerAgent || 'jett',
            x: ev.x,
            y: ev.y,
            team: ev.playerTeam,
            label: ev.player,
          })),
          abilities: [],
          drawings: [],
          pings: round.plantX
            ? [
                {
                  id: 'p-plant',
                  x: round.plantX,
                  y: round.plantY || 30,
                  type: 'spike',
                  label: 'Spike Planted',
                },
              ]
            : [],
          notesMarkers: [],
        },
      ],
    };

    setActiveStrategy(matchStrat);
    setActiveTab('board');
  };

  // Export current strategy as JSON file download
  const handleExportStrategy = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(activeStrategy, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `${activeStrategy.title.replace(/\s+/g, '_')}_valotactics.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased flex flex-col selection:bg-red-600 selection:text-white">
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedMap={selectedMap}
        onSelectMap={handleSelectMap}
        maps={VALORANT_MAPS}
        roomCode={roomCode}
        onOpenRoomModal={() => setIsRoomModalOpen(true)}
        onOpenAICoach={() => setIsAICoachOpen(true)}
        onExportStrategy={handleExportStrategy}
      />

      {/* Main Tab Content */}
      <main className="flex-1 relative">
        {activeTab === 'board' && (
          <TacticalBoard
            selectedMap={selectedMap}
            settings={settings}
            roomCode={roomCode}
            isAICoachOpen={isAICoachOpen}
            onCloseAICoach={() => setIsAICoachOpen(false)}
            isRoomModalOpen={isRoomModalOpen}
            onCloseRoomModal={() => setIsRoomModalOpen(false)}
            onSaveStrategyToPlaybook={handleSaveStrategyToPlaybook}
            activeStrategy={activeStrategy}
            setActiveStrategy={setActiveStrategy}
          />
        )}

        {activeTab === 'playbook' && (
          <PlaybookView
            playbook={playbook}
            maps={VALORANT_MAPS}
            onSelectStrategyToLoad={handleSelectStrategyToLoad}
            onDeleteStrategy={handleDeleteStrategy}
            onTogglePublic={handleTogglePublic}
            onCreateNewStrategy={handleCreateNewStrategy}
          />
        )}

        {activeTab === 'lineups' && (
          <LineupLibraryView
            maps={VALORANT_MAPS}
            onLoadLineupToBoard={handleLoadLineupToBoard}
          />
        )}

        {activeTab === 'importer' && (
          <MatchImporterView
            onLoadMatchRoundToBoard={handleLoadMatchRoundToBoard}
          />
        )}

        {activeTab === 'community' && (
          <CommunityHubView
            maps={VALORANT_MAPS}
            onImportCommunityStrategy={(strat) => {
              setPlaybook([strat, ...playbook]);
              alert(`Strategy "${strat.title}" copied to your playbook!`);
            }}
          />
        )}

        {activeTab === 'team' && <TeamWorkspaceView />}

        {activeTab === 'customizer' && (
          <AppearanceCustomizer
            settings={settings}
            onUpdateSettings={(newS) => setSettings({ ...settings, ...newS })}
          />
        )}
      </main>
    </div>
  );
}
