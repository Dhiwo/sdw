import React, { useState } from 'react';
import { PUBLIC_STRATEGIES } from '../../data/publicStrategies';
import { Strategy, ValorantMap } from '../../types';
import { Globe, Heart, Search, Play, Plus, Sparkles, UserCheck, Flame } from 'lucide-react';

interface CommunityHubViewProps {
  maps: ValorantMap[];
  onImportCommunityStrategy: (strat: Strategy) => void;
}

export const CommunityHubView: React.FC<CommunityHubViewProps> = ({
  maps,
  onImportCommunityStrategy,
}) => {
  const [strategies, setStrategies] = useState<Strategy[]>(PUBLIC_STRATEGIES);
  const [selectedMap, setSelectedMap] = useState<string>('all');
  const [search, setSearch] = useState<string>('');

  const handleLike = (id: string) => {
    setStrategies(
      strategies.map((s) => (s.id === id ? { ...s, likes: s.likes + 1 } : s))
    );
  };

  const filtered = strategies.filter((s) => {
    const matchesMap = selectedMap === 'all' || s.mapId === selectedMap;
    const matchesSearch =
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.author.toLowerCase().includes(search.toLowerCase());
    return matchesMap && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 text-[#ECE8E1] font-sans">
      {/* Header */}
      <div className="pb-6 border-b border-[#313E4B] flex flex-col md:flex-row md:items-center justify-between gap-4 font-mono">
        <div>
          <div className="flex items-center gap-2">
            <Globe className="w-6 h-6 text-[#FF4655]" />
            <h1 className="text-2xl font-extrabold uppercase tracking-tight text-[#ECE8E1]">Community Strategy Gallery</h1>
          </div>
          <p className="text-xs text-[#8B97A2] mt-1">
            Browse, upvote, and import high-level public playbooks created by VCT coaches, Radiant IGLs, and top tacticians.
          </p>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="my-6 grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#16202A] p-3 rounded border border-[#313E4B] font-mono">
        <div className="relative">
          <Search className="w-4 h-4 text-[#8B97A2] absolute left-3 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search public playbooks..."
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
            <option value="all">All Valorant Maps</option>
            {maps.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name.toUpperCase()}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Community Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-mono">
        {filtered.map((strat) => {
          const mapData = maps.find((m) => m.id === strat.mapId);

          return (
            <div
              key={strat.id}
              className="bg-[#16202A] border border-[#313E4B] rounded overflow-hidden shadow hover:border-[#8B97A2] transition flex flex-col justify-between"
            >
              <div className="p-4 bg-[#0F1923] border-b border-[#313E4B]">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-black uppercase text-white bg-[#16202A] px-2.5 py-0.5 rounded border border-[#313E4B]">
                    {mapData?.name || strat.mapId}
                  </span>

                  <span
                    className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
                      strat.side === 'attacker' ? 'bg-[#FF4655]/20 text-[#FF4655] border border-[#FF4655]/40' : 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                    }`}
                  >
                    {strat.side}
                  </span>
                </div>

                <h3 className="font-extrabold text-base text-[#ECE8E1]">{strat.title}</h3>
                <p className="text-xs text-[#8B97A2] mt-1 line-clamp-2">{strat.description}</p>
              </div>

              <div className="p-4 space-y-3 flex-1">
                <div className="flex items-center justify-between text-xs text-[#8B97A2]">
                  <span className="font-bold text-[#ECE8E1] flex items-center gap-1">
                    <UserCheck className="w-3.5 h-3.5 text-[#FF4655]" />
                    By {strat.author}
                  </span>
                  <span>{strat.steps.length} Steps</span>
                </div>

                <div className="flex flex-wrap gap-1">
                  {strat.tags.map((t) => (
                    <span key={t} className="text-[10px] font-semibold text-[#8B97A2] bg-[#0F1923] px-2 py-0.5 rounded border border-[#313E4B]">
                      #{t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-3 bg-[#0F1923] border-t border-[#313E4B] flex items-center justify-between gap-2">
                <button
                  onClick={() => onImportCommunityStrategy(strat)}
                  className="flex-1 py-1.5 rounded bg-[#FF4655] hover:bg-[#e03e4c] text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition shadow"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Copy to My Playbook</span>
                </button>

                <button
                  onClick={() => handleLike(strat.id)}
                  className="px-3 py-1.5 rounded bg-[#16202A] border border-[#313E4B] text-rose-400 hover:bg-rose-950 transition font-mono text-xs font-bold flex items-center gap-1"
                >
                  <Heart className="w-3.5 h-3.5 fill-current" />
                  <span>{strat.likes}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
