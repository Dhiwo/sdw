import React, { useState } from 'react';
import { VALORANT_AGENTS } from '../../data/agents';
import { ValorantAgent, AgentAbility, TeamSide, ValorantRole } from '../../types';
import { Shield, Sparkles, UserPlus, Flame, Target, Zap, ChevronRight, X } from 'lucide-react';

interface AgentPickerProps {
  activeTeam: TeamSide;
  onAddAgentToMap: (agent: ValorantAgent) => void;
  onAddAbilityToMap: (agent: ValorantAgent, ability: AgentAbility) => void;
  selectedAgentOnMap: ValorantAgent | null;
}

export const AgentPicker: React.FC<AgentPickerProps> = ({
  activeTeam,
  onAddAgentToMap,
  onAddAbilityToMap,
  selectedAgentOnMap,
}) => {
  const [selectedRole, setSelectedRole] = useState<ValorantRole | 'All'>('All');
  const [activeAgent, setActiveAgent] = useState<ValorantAgent>(selectedAgentOnMap || VALORANT_AGENTS[0]);

  const roles: (ValorantRole | 'All')[] = ['All', 'Duelist', 'Initiator', 'Controller', 'Sentinel'];

  const filteredAgents = VALORANT_AGENTS.filter(
    (a) => selectedRole === 'All' || a.role === selectedRole
  );

  return (
    <div className="w-80 bg-[#16202A] border-l border-[#313E4B] flex flex-col h-full text-[#ECE8E1] select-none font-sans">
      {/* Header */}
      <div className="p-3 border-b border-[#313E4B] bg-[#0F1923] flex items-center justify-between font-mono">
        <div className="flex items-center gap-2">
          <UserPlus className="w-4 h-4 text-[#FF4655]" />
          <span className="font-extrabold text-xs uppercase tracking-wider text-[#ECE8E1]">
            Agents & Utility
          </span>
        </div>
        <span
          className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-widest ${
            activeTeam === 'attacker' ? 'bg-[#FF4655]/20 text-[#FF4655] border border-[#FF4655]/40' : 'bg-cyan-950 text-cyan-400 border border-cyan-800'
          }`}
        >
          {activeTeam} Side
        </span>
      </div>

      {/* Role Tabs */}
      <div className="flex items-center justify-between p-2 border-b border-[#313E4B] bg-[#0F1923]/60 text-xs font-mono font-bold gap-1 overflow-x-auto">
        {roles.map((r) => (
          <button
            key={r}
            onClick={() => setSelectedRole(r)}
            className={`px-2 py-1 rounded transition text-[10px] uppercase tracking-wider whitespace-nowrap ${
              selectedRole === r
                ? 'bg-[#FF4655] text-white shadow'
                : 'text-[#8B97A2] hover:text-[#ECE8E1] hover:bg-[#16202A]'
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      {/* Agent Roster Grid */}
      <div className="p-2 border-b border-[#313E4B] max-h-48 overflow-y-auto custom-scrollbar">
        <div className="grid grid-cols-4 gap-2">
          {filteredAgents.map((agent) => {
            const isSelected = activeAgent.id === agent.id;
            return (
              <button
                key={agent.id}
                onClick={() => {
                  setActiveAgent(agent);
                }}
                onDoubleClick={() => onAddAgentToMap(agent)}
                className={`flex flex-col items-center justify-center p-2 rounded border transition transform hover:scale-105 group relative ${
                  isSelected
                    ? 'border-[#FF4655] bg-[#FF4655]/10 ring-1 ring-[#FF4655]/50'
                    : 'border-[#313E4B] bg-[#0F1923] hover:border-[#8B97A2] hover:bg-[#16202A]'
                }`}
              >
                {/* Avatar Badge */}
                <div
                  className="w-10 h-10 rounded-full border-2 flex items-center justify-center font-black text-xs text-white shadow-md mb-1 relative overflow-hidden font-mono"
                  style={{ backgroundColor: agent.color + '33', borderColor: agent.color }}
                >
                  <span className="z-10">{agent.name.slice(0, 2).toUpperCase()}</span>
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{ backgroundColor: agent.color }}
                  />
                </div>
                <span className="text-[10px] font-bold tracking-tight text-[#ECE8E1] group-hover:text-white truncate max-w-full font-mono">
                  {agent.name}
                </span>
                <span className="text-[8px] text-[#8B97A2] uppercase tracking-wider font-mono">
                  {agent.role.slice(0, 4)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Selected Agent Abilities & Deploy Panel */}
      {activeAgent && (
        <div className="p-3 flex-1 flex flex-col justify-between overflow-y-auto bg-[#0F1923] custom-scrollbar">
          <div>
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#313E4B]">
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: activeAgent.color }}
                />
                <h4 className="font-extrabold text-sm text-[#ECE8E1] uppercase tracking-wider font-mono">
                  {activeAgent.name}
                </h4>
                <span className="text-[10px] text-[#8B97A2] font-mono font-semibold px-2 py-0.5 rounded bg-[#16202A] border border-[#313E4B]">
                  {activeAgent.role}
                </span>
              </div>

              <button
                onClick={() => onAddAgentToMap(activeAgent)}
                className="px-3 py-1 rounded bg-[#FF4655] hover:bg-[#e03e4c] text-white font-mono font-bold text-xs uppercase tracking-wider shadow-md transition flex items-center gap-1"
              >
                <UserPlus className="w-3.5 h-3.5" />
                Spawn
              </button>
            </div>

            <p className="text-xs text-[#8B97A2] mb-3 italic">
              Click an ability below to place its area of effect or icon onto the map:
            </p>

            {/* Ability Cards */}
            <div className="space-y-2">
              {activeAgent.abilities.map((ability) => (
                <div
                  key={ability.id}
                  onClick={() => onAddAbilityToMap(activeAgent, ability)}
                  className="p-2.5 rounded border border-[#313E4B] bg-[#16202A] hover:bg-[#1f2c38] hover:border-[#FF4655]/50 transition cursor-pointer group flex items-start justify-between gap-2 shadow-sm"
                >
                  <div className="flex items-start gap-2.5">
                    <div
                      className="w-8 h-8 rounded flex items-center justify-center font-black text-xs text-white border shadow-sm shrink-0 font-mono"
                      style={{ backgroundColor: ability.color + '44', borderColor: ability.color }}
                    >
                      {ability.key}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-xs text-[#ECE8E1] group-hover:text-white font-mono">
                          {ability.name}
                        </span>
                        <span
                          className="text-[9px] font-mono font-extrabold uppercase px-1.5 py-0.2 rounded"
                          style={{ backgroundColor: ability.color + '22', color: ability.color }}
                        >
                          {ability.type}
                        </span>
                      </div>
                      <p className="text-[10px] text-[#8B97A2] mt-0.5 line-clamp-2">
                        {ability.description}
                      </p>
                    </div>
                  </div>

                  <button className="text-[#8B97A2] group-hover:text-[#FF4655] transition self-center p-1">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Tip Footer */}
          <div className="mt-4 p-2.5 rounded bg-[#16202A] border border-[#313E4B] text-[11px] text-[#8B97A2]">
            <span className="font-bold text-[#FF4655] uppercase font-mono">💡 Pro Tip:</span> You can drag any placed agent or ability marker around the map canvas freely in Select mode!
          </div>
        </div>
      )}
    </div>
  );
};
