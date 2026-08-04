import React, { useState } from 'react';
import { SAMPLE_LINEUPS } from '../../data/lineups';
import { VALORANT_AGENTS } from '../../data/agents';
import { ValorantMap, Lineup } from '../../types';
import { Target, Search, Filter, Play, Crosshair, ChevronRight, Bookmark, Sparkles, MapPin } from 'lucide-react';

interface LineupLibraryViewProps {
  maps: ValorantMap[];
  onLoadLineupToBoard: (lineup: Lineup) => void;
}

export const LineupLibraryView: React.FC<LineupLibraryViewProps> = ({
  maps,
  onLoadLineupToBoard,
}) => {
  const [selectedMap, setSelectedMap] = useState<string>('all');
  const [selectedAgent, setSelectedAgent] = useState<string>('all');
  const [search, setSearch] = useState<string>('');
  const [activeLineup, setActiveLineup] = useState<Lineup | null>(SAMPLE_LINEUPS[0]);

  const filteredLineups = SAMPLE_LINEUPS.filter((l) => {
    const matchesMap = selectedMap === 'all' || l.mapId === selectedMap;
    const matchesAgent = selectedAgent === 'all' || l.agentId === selectedAgent;
    const matchesSearch =
      l.title.toLowerCase().includes(search.toLowerCase()) ||
      l.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    return matchesMap && matchesAgent && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 text-[#ECE8E1] font-sans">
      {/* Header */}
      <div className="pb-6 border-b border-[#313E4B] flex flex-col md:flex-row md:items-center justify-between gap-4 font-mono">
        <div>
          <div className="flex items-center gap-2">
            <Target className="w-6 h-6 text-[#FF4655]" />
            <h1 className="text-2xl font-extrabold uppercase tracking-tight text-[#ECE8E1]">Valorant Lineups & Aim Guide</h1>
          </div>
          <p className="text-xs text-[#8B97A2] mt-1">
            Master Sova recon bolts, Viper one-way smokes, Killjoy nanoswarms, and Brimstone post-plant molies with crosshair alignment guides.
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="my-6 grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#16202A] p-3 rounded border border-[#313E4B] font-mono">
        <div className="relative">
          <Search className="w-4 h-4 text-[#8B97A2] absolute left-3 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search lineup (Recon, One-Way)..."
            className="w-full bg-[#0F1923] border border-[#313E4B] rounded pl-9 pr-3 py-2 text-xs text-[#ECE8E1] focus:outline-none focus:border-[#FF4655]"
          />
        </div>

        <div className="flex items-center gap-2">
          <label className="text-xs font-bold text-[#8B97A2] uppercase">Map:</label>
          <select
            value={selectedMap}
            onChange={(e) => setSelectedMap(e.target.value)}
            className="flex-1 bg-[#0F1923] border border-[#313E4B] rounded px-3 py-2 text-xs text-[#ECE8E1] focus:outline-none"
          >
            <option value="all">All Maps</option>
            {maps.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name.toUpperCase()}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-xs font-bold text-[#8B97A2] uppercase">Agent:</label>
          <select
            value={selectedAgent}
            onChange={(e) => setSelectedAgent(e.target.value)}
            className="flex-1 bg-[#0F1923] border border-[#313E4B] rounded px-3 py-2 text-xs text-[#ECE8E1] focus:outline-none"
          >
            <option value="all">All Agents</option>
            {VALORANT_AGENTS.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name} ({a.role})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Grid: Lineups List & Interactive Visual Guide */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 font-mono">
        {/* Left List */}
        <div className="lg:col-span-5 space-y-3 max-h-[650px] overflow-y-auto custom-scrollbar pr-1">
          {filteredLineups.map((lineup) => {
            const agentData = VALORANT_AGENTS.find((a) => a.id === lineup.agentId);
            const isSelected = activeLineup?.id === lineup.id;

            return (
              <div
                key={lineup.id}
                onClick={() => setActiveLineup(lineup)}
                className={`p-4 rounded border transition cursor-pointer flex flex-col justify-between gap-3 ${
                  isSelected
                    ? 'bg-[#FF4655]/10 border-[#FF4655] shadow'
                    : 'bg-[#16202A] border-[#313E4B] hover:border-[#8B97A2] hover:bg-[#1f2c38]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-10 h-10 rounded border flex items-center justify-center font-black text-xs text-white shadow font-mono"
                      style={{ backgroundColor: agentData?.color + '33', borderColor: agentData?.color }}
                    >
                      {agentData?.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm text-[#ECE8E1] line-clamp-1">{lineup.title}</h4>
                      <div className="flex items-center gap-2 text-xs text-[#8B97A2] mt-0.5">
                        <span className="font-bold text-[#FF4655] uppercase">{lineup.mapId}</span>
                        <span>•</span>
                        <span>{agentData?.name}</span>
                        <span>•</span>
                        <span className="text-amber-400 font-bold">{lineup.throwType}</span>
                      </div>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
                      lineup.difficulty === 'Easy'
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                        : lineup.difficulty === 'Medium'
                        ? 'bg-amber-950 text-amber-400 border border-amber-800'
                        : 'bg-rose-950 text-rose-400 border border-rose-800'
                    }`}
                  >
                    {lineup.difficulty}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1">
                  {lineup.tags.map((t) => (
                    <span key={t} className="text-[9px] font-semibold text-[#8B97A2] bg-[#0F1923] px-2 py-0.5 rounded border border-[#313E4B]">
                      #{t}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Active Guide Preview Panel */}
        <div className="lg:col-span-7 bg-[#16202A] border border-[#313E4B] rounded p-6 flex flex-col justify-between shadow-2xl">
          {activeLineup ? (
            <div className="space-y-6">
              {/* Lineup Title & Header */}
              <div className="flex items-center justify-between pb-4 border-b border-[#313E4B]">
                <div>
                  <span className="text-xs font-mono font-bold uppercase text-[#FF4655]">
                    {activeLineup.mapId} • {activeLineup.side}
                  </span>
                  <h2 className="text-xl font-extrabold text-[#ECE8E1] mt-1">{activeLineup.title}</h2>
                </div>

                <button
                  onClick={() => onLoadLineupToBoard(activeLineup)}
                  className="px-4 py-2 rounded bg-[#FF4655] hover:bg-[#e03e4c] text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow transition"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Load onto Board</span>
                </button>
              </div>

              {/* Minimap Stand vs Target Trajectory */}
              <div className="relative w-full h-56 bg-[#0F1923] rounded border border-[#313E4B] overflow-hidden flex items-center justify-center p-4">
                <svg className="absolute inset-0 w-full h-full">
                  <line
                    x1={`${activeLineup.standX}%`}
                    y1={`${activeLineup.standY}%`}
                    x2={`${activeLineup.targetX}%`}
                    y2={`${activeLineup.targetY}%`}
                    stroke="#FF4655"
                    strokeWidth="3"
                    strokeDasharray="6 4"
                  />
                </svg>

                {/* Standing Pin */}
                <div
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 bg-emerald-500 text-[#0F1923] p-1.5 rounded-full font-bold text-xs shadow flex items-center gap-1 border-2 border-white"
                  style={{ left: `${activeLineup.standX}%`, top: `${activeLineup.standY}%` }}
                >
                  <MapPin className="w-4 h-4" />
                </div>

                {/* Target Pin */}
                <div
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 bg-[#FF4655] text-white p-1.5 rounded-full font-bold text-xs shadow flex items-center gap-1 border-2 border-white animate-pulse"
                  style={{ left: `${activeLineup.targetX}%`, top: `${activeLineup.targetY}%` }}
                >
                  <Crosshair className="w-4 h-4" />
                </div>

                <div className="absolute bottom-3 left-3 bg-[#16202A] border border-[#313E4B] px-3 py-1 rounded text-xs font-mono font-bold text-[#ECE8E1]">
                  <span className="text-emerald-400">● Standing Spot</span> vs{' '}
                  <span className="text-[#FF4655]">● Impact Area</span>
                </div>
              </div>

              {/* Aiming Instructions */}
              <div className="space-y-3 bg-[#0F1923] p-4 rounded border border-[#313E4B]">
                <div className="flex items-center gap-2 text-xs font-mono font-extrabold uppercase text-[#FF4655]">
                  <Crosshair className="w-4 h-4" />
                  <span>Crosshair Alignment & Throw Guide:</span>
                </div>
                <p className="text-xs text-[#ECE8E1] leading-relaxed font-mono">
                  {activeLineup.aimGuideText}
                </p>

                <div className="p-3 rounded bg-[#FF4655]/10 border border-[#FF4655]/30 text-xs font-mono font-bold text-[#FF4655]">
                  ⚡ {activeLineup.crosshairTip}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-20 text-[#8B97A2] font-mono">
              <Target className="w-12 h-12 mx-auto mb-2 opacity-40" />
              <p className="font-bold text-sm uppercase">Select a lineup from the list to view aim diagram</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
