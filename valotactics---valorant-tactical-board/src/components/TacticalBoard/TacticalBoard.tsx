import React, { useState } from 'react';
import {
  ValorantMap,
  Strategy,
  StrategyStep,
  ToolType,
  TeamSide,
  ValorantAgent,
  AgentAbility,
  AppSettings,
} from '../../types';
import { Toolbar } from './Toolbar';
import { AgentPicker } from './AgentPicker';
import { MapCanvas } from './MapCanvas';
import { TimelineBar } from './TimelineBar';
import { AICoachPanel } from './AICoachPanel';
import { LiveRoomShareModal } from './LiveRoomShareModal';
import { VALORANT_AGENTS } from '../../data/agents';
import { Save, FolderOpen, Sparkles, Download, Layers, Shield, RefreshCw } from 'lucide-react';

interface TacticalBoardProps {
  selectedMap: ValorantMap;
  settings: AppSettings;
  roomCode: string;
  isAICoachOpen: boolean;
  onCloseAICoach: () => void;
  isRoomModalOpen: boolean;
  onCloseRoomModal: () => void;
  onSaveStrategyToPlaybook: (strat: Strategy) => void;
  activeStrategy: Strategy;
  setActiveStrategy: React.Dispatch<React.SetStateAction<Strategy>>;
}

export const TacticalBoard: React.FC<TacticalBoardProps> = ({
  selectedMap,
  settings,
  roomCode,
  isAICoachOpen,
  onCloseAICoach,
  isRoomModalOpen,
  onCloseRoomModal,
  onSaveStrategyToPlaybook,
  activeStrategy,
  setActiveStrategy,
}) => {
  const [activeTool, setActiveTool] = useState<ToolType>('select');
  const [activeTeam, setActiveTeam] = useState<TeamSide>('attacker');
  const [activeColor, setActiveColor] = useState<string>('#eab308');
  const [strokeWidth, setStrokeWidth] = useState<number>(4);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [isPlayingAnimation, setIsPlayingAnimation] = useState<boolean>(false);
  const [selectedAgentOnMap, setSelectedAgentOnMap] = useState<ValorantAgent | null>(null);

  const currentStep = activeStrategy.steps[currentStepIndex] || activeStrategy.steps[0];

  // Update current step
  const handleUpdateCurrentStep = (updates: Partial<StrategyStep>) => {
    const newSteps = [...activeStrategy.steps];
    newSteps[currentStepIndex] = { ...newSteps[currentStepIndex], ...updates };
    setActiveStrategy({ ...activeStrategy, steps: newSteps });
  };

  // Add new step
  const handleAddStep = () => {
    const nextStepNum = activeStrategy.steps.length + 1;
    const newStep: StrategyStep = {
      id: 'step-' + Date.now(),
      stepNumber: nextStepNum,
      title: `Step ${nextStepNum}: Execute & Site Hold`,
      notes: '',
      durationSeconds: 15,
      agents: [...currentStep.agents], // Carry forward agent positions
      abilities: [],
      drawings: [],
      pings: [],
      notesMarkers: [],
    };
    const newSteps = [...activeStrategy.steps, newStep];
    setActiveStrategy({ ...activeStrategy, steps: newSteps });
    setCurrentStepIndex(newSteps.length - 1);
  };

  // Duplicate step
  const handleDuplicateStep = (idx: number) => {
    const target = activeStrategy.steps[idx];
    const newStep: StrategyStep = {
      ...JSON.parse(JSON.stringify(target)),
      id: 'step-' + Date.now(),
      stepNumber: activeStrategy.steps.length + 1,
      title: `${target.title} (Copy)`,
    };
    const newSteps = [...activeStrategy.steps, newStep];
    setActiveStrategy({ ...activeStrategy, steps: newSteps });
    setCurrentStepIndex(newSteps.length - 1);
  };

  // Delete step
  const handleDeleteStep = (idx: number) => {
    if (activeStrategy.steps.length <= 1) return;
    const newSteps = activeStrategy.steps.filter((_, i) => i !== idx);
    setActiveStrategy({ ...activeStrategy, steps: newSteps });
    setCurrentStepIndex(Math.max(0, idx - 1));
  };

  // Update step details
  const handleUpdateStepDetails = (idx: number, updates: Partial<StrategyStep>) => {
    const newSteps = [...activeStrategy.steps];
    newSteps[idx] = { ...newSteps[idx], ...updates };
    setActiveStrategy({ ...activeStrategy, steps: newSteps });
  };

  // Add agent to map
  const handleAddAgentToMap = (agent: ValorantAgent) => {
    const defaultPos = activeTeam === 'attacker' ? { x: 50, y: 75 } : { x: 50, y: 25 };
    const newAgentMarker = {
      id: 'agent-' + Date.now(),
      agentId: agent.id,
      x: defaultPos.x + (Math.random() * 6 - 3),
      y: defaultPos.y + (Math.random() * 6 - 3),
      team: activeTeam,
      label: agent.name,
    };
    handleUpdateCurrentStep({ agents: [...currentStep.agents, newAgentMarker] });
  };

  // Add ability to map
  const handleAddAbilityToMap = (agent: ValorantAgent, ability: AgentAbility) => {
    const defaultPos = activeTeam === 'attacker' ? { x: 50, y: 50 } : { x: 50, y: 35 };
    const newAbilityMarker = {
      id: 'ability-' + Date.now(),
      agentId: agent.id,
      abilityId: ability.id,
      x: defaultPos.x + (Math.random() * 8 - 4),
      y: defaultPos.y + (Math.random() * 8 - 4),
      team: activeTeam,
      color: ability.color,
      radius: ability.radius || 8,
    };
    handleUpdateCurrentStep({ abilities: [...currentStep.abilities, newAbilityMarker] });
  };

  // Quick pings
  const handleAddSpikePing = () => {
    const spikePing = {
      id: 'spike-' + Date.now(),
      x: selectedMap.aSitePos.x,
      y: selectedMap.aSitePos.y,
      type: 'spike' as const,
      label: 'Spike Planted',
      team: 'attacker' as const,
    };
    handleUpdateCurrentStep({ pings: [...currentStep.pings, spikePing] });
  };

  const handleAddDefusePing = () => {
    const defusePing = {
      id: 'defuse-' + Date.now(),
      x: selectedMap.aSitePos.x,
      y: selectedMap.aSitePos.y,
      type: 'defuse' as const,
      label: 'Defuse Position',
      team: 'defender' as const,
    };
    handleUpdateCurrentStep({ pings: [...currentStep.pings, defusePing] });
  };

  // Clear current step drawing
  const handleClearCanvas = () => {
    handleUpdateCurrentStep({ drawings: [], pings: [], notesMarkers: [] });
  };

  // Simulate teammate join
  const handleSimulateTeammateJoin = () => {
    // Add a random drawing or ping to simulate live sync
    const randomPoint = { x: 30 + Math.random() * 40, y: 30 + Math.random() * 40 };
    const simPing = {
      id: 'sim-ping-' + Date.now(),
      x: randomPoint.x,
      y: randomPoint.y,
      type: 'danger' as const,
      label: 'Teammate Ping!',
      team: 'attacker' as const,
    };
    handleUpdateCurrentStep({ pings: [...currentStep.pings, simPing] });
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-[#0F1923] overflow-hidden font-sans">
      {/* Strategy Meta Header Bar */}
      <div className="bg-[#16202A] border-b border-[#313E4B] px-4 py-2 flex flex-wrap items-center justify-between gap-3 text-[#ECE8E1] text-xs font-mono">
        <div className="flex items-center gap-3">
          <input
            type="text"
            value={activeStrategy.title}
            onChange={(e) => setActiveStrategy({ ...activeStrategy, title: e.target.value })}
            className="bg-[#0F1923] border border-[#313E4B] rounded px-3 py-1 font-extrabold text-sm text-[#ECE8E1] focus:outline-none focus:border-[#FF4655] w-64 sm:w-80"
            placeholder="Strategy Title..."
          />
          <span className="text-[#313E4B]">|</span>
          <span className="font-bold text-[#FF4655] uppercase tracking-wider">
            {selectedMap.name} ({selectedMap.sites.join('/')} Sites)
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Side Pill */}
          <button
            onClick={() =>
              setActiveStrategy({
                ...activeStrategy,
                side: activeStrategy.side === 'attacker' ? 'defender' : 'attacker',
              })
            }
            className={`px-3 py-1 rounded font-black uppercase text-[10px] tracking-widest transition ${
              activeStrategy.side === 'attacker'
                ? 'bg-[#FF4655] text-white shadow'
                : 'bg-cyan-500 text-[#0F1923]'
            }`}
          >
            {activeStrategy.side} STRATEGY
          </button>

          {/* Save Strategy */}
          <button
            onClick={() => onSaveStrategyToPlaybook(activeStrategy)}
            className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#FF4655] hover:bg-[#e03e4c] text-white font-bold tracking-wider transition shadow-md shadow-red-900/40 uppercase text-xs"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save to Playbook</span>
          </button>
        </div>
      </div>

      {/* Drawing Toolbar */}
      <Toolbar
        activeTool={activeTool}
        setActiveTool={setActiveTool}
        activeTeam={activeTeam}
        setActiveTeam={setActiveTeam}
        activeColor={activeColor}
        setActiveColor={setActiveColor}
        strokeWidth={strokeWidth}
        setStrokeWidth={setStrokeWidth}
        onClearCanvas={handleClearCanvas}
        onAddSpikePing={handleAddSpikePing}
        onAddDefusePing={handleAddDefusePing}
      />

      {/* Main Board Workspace (Canvas + Agent Drawer) */}
      <div className="flex-1 flex relative overflow-hidden bg-[#0F1923]">
        {/* Map Canvas Area */}
        <div className="flex-1 p-2 sm:p-4 flex items-center justify-center bg-[#0F1923] overflow-hidden relative">
          <MapCanvas
            map={selectedMap}
            currentStep={currentStep}
            activeTool={activeTool}
            activeColor={activeColor}
            strokeWidth={strokeWidth}
            activeTeam={activeTeam}
            settings={settings}
            isPlayingAnimation={isPlayingAnimation}
            onUpdateStep={handleUpdateCurrentStep}
            onSelectAgentOnMap={(agentId) => {
              const found = VALORANT_AGENTS.find((a) => a.id === agentId);
              if (found) setSelectedAgentOnMap(found);
            }}
          />
        </div>

        {/* Right Sidebar Agent Picker */}
        <AgentPicker
          activeTeam={activeTeam}
          onAddAgentToMap={handleAddAgentToMap}
          onAddAbilityToMap={handleAddAbilityToMap}
          selectedAgentOnMap={selectedAgentOnMap}
        />
      </div>

      {/* Bottom Timeline Step Bar */}
      <TimelineBar
        steps={activeStrategy.steps}
        currentStepIndex={currentStepIndex}
        setCurrentStepIndex={setCurrentStepIndex}
        onAddStep={handleAddStep}
        onDuplicateStep={handleDuplicateStep}
        onDeleteStep={handleDeleteStep}
        isPlayingAnimation={isPlayingAnimation}
        onTogglePlayAnimation={() => setIsPlayingAnimation(!isPlayingAnimation)}
        onUpdateStepDetails={handleUpdateStepDetails}
      />

      {/* Modals */}
      <AICoachPanel
        isOpen={isAICoachOpen}
        onClose={onCloseAICoach}
        strategy={activeStrategy}
        selectedMap={selectedMap}
      />

      <LiveRoomShareModal
        isOpen={isRoomModalOpen}
        onClose={onCloseRoomModal}
        roomCode={roomCode}
        onSimulateTeammateJoin={handleSimulateTeammateJoin}
      />
    </div>
  );
};
