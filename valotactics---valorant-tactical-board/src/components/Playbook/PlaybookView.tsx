import React, { useState } from 'react';
import { Strategy, ValorantMap } from '../../types';
import { BookOpen, Map, Plus, Trash2, Edit3, Share2, Globe, Lock, Download, Search, Filter, Play } from 'lucide-react';

interface PlaybookViewProps {
  playbook: Strategy[];
  maps: ValorantMap[];
  onSelectStrategyToLoad: (strat: Strategy) => void;
  onDeleteStrategy: (id: string) => void;
  onTogglePublic: (id: string) => void;
  onCreateNewStrategy: () => void;
}

export const PlaybookView: React.FC<PlaybookViewProps> = ({
  playbook,
  maps,
  onSelectStrategyToLoad,
  onDeleteStrategy,
  onTogglePublic,
  onCreateNewStrategy,
}) => {
  const [selectedMapFilter, setSelectedMapFilter] = useState<string>('all');
  const [selectedSideFilter, setSelectedSideFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filtered = playbook.filter((strat) => {
    const matchesMap = selectedMapFilter === 'all' || strat.mapId === selectedMapFilter;
    const matchesSide = selectedSideFilter === 'all' || strat.side === selectedSideFilter;
    const matchesSearch =
      strat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      strat.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesMap && matchesSide && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 text-[#ECE8E1] font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#313E4B]">
        <div>
          <div className="flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-[#FF4655]" />
            <h1 className="text-2xl font-extrabold uppercase font-mono tracking-tight text-[#ECE8E1]">Personal Strategy Playbook</h1>
          </div>
          <p className="text-xs text-[#8B97A2] mt-1 font-mono">
            Store, organize, tag, and export your team's custom Valorant tactics across all competitive maps.
          </p>
        </div>

        <button
          onClick={onCreateNewStrategy}
          className="flex items-center gap-2 px-4 py-2.5 rounded bg-[#FF4655] hover:bg-[#e03e4c] text-white font-mono font-bold text-xs uppercase tracking-wider shadow transition self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>New Custom Tactic</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="my-6 grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#16202A] p-3 rounded border border-[#313E4B] font-mono">
        <div className="relative">
          <Search className="w-4 h-4 text-[#8B97A2] absolute left-3 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title or tag..."
            className="w-full bg-[#0F1923] border border-[#313E4B] rounded pl-9 pr-3 py-2 text-xs text-[#ECE8E1] focus:outline-none focus:border-[#FF4655]"
          />
        </div>

        <div className="flex items-center gap-2">
          <label className="text-xs font-bold text-[#8B97A2] uppercase">Map:</label>
          <select
            value={selectedMapFilter}
            onChange={(e) => setSelectedMapFilter(e.target.value)}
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

        <div className="flex items-center gap-2">
          <label className="text-xs font-bold text-[#8B97A2] uppercase">Side:</label>
          <select
            value={selectedSideFilter}
            onChange={(e) => setSelectedSideFilter(e.target.value)}
            className="flex-1 bg-[#0F1923] border border-[#313E4B] rounded px-3 py-2 text-xs text-[#ECE8E1] focus:outline-none"
          >
            <option value="all">All Sides</option>
            <option value="attacker">Attacker Side</option>
            <option value="defender">Defender Side</option>
          </select>
        </div>
      </div>

      {/* Strategy Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 bg-[#16202A] rounded border border-dashed border-[#313E4B] font-mono">
          <BookOpen className="w-12 h-12 text-[#8B97A2] mx-auto mb-3" />
          <p className="text-base font-bold text-[#ECE8E1] uppercase">No strategies found in playbook</p>
          <p className="text-xs text-[#8B97A2] mt-1">Create a new strategy or change your search filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-mono">
          {filtered.map((strat) => {
            const mapData = maps.find((m) => m.id === strat.mapId);
            return (
              <div
                key={strat.id}
                className="bg-[#16202A] border border-[#313E4B] rounded overflow-hidden shadow hover:border-[#8B97A2] transition group flex flex-col justify-between"
              >
                {/* Header Banner */}
                <div className="p-4 bg-[#0F1923] border-b border-[#313E4B] relative">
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

                  <h3 className="font-extrabold text-base text-[#ECE8E1] group-hover:text-[#FF4655] transition line-clamp-1">
                    {strat.title}
                  </h3>
                  <p className="text-xs text-[#8B97A2] mt-1 line-clamp-2">{strat.description || 'No description provided.'}</p>
                </div>

                {/* Tags & Steps Count */}
                <div className="p-4 space-y-3 flex-1">
                  <div className="flex flex-wrap gap-1.5">
                    {strat.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-bold text-[#8B97A2] bg-[#0F1923] px-2 py-0.5 rounded border border-[#313E4B]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="text-xs text-[#8B97A2] flex items-center justify-between pt-2 border-t border-[#313E4B]">
                    <span>{strat.steps.length} Executed Steps</span>
                    <span>Created: {strat.createdAt}</span>
                  </div>
                </div>

                {/* Footer Action Controls */}
                <div className="p-3 bg-[#0F1923] border-t border-[#313E4B] flex items-center justify-between gap-2">
                  <button
                    onClick={() => onSelectStrategyToLoad(strat)}
                    className="flex-1 py-1.5 rounded bg-[#FF4655] hover:bg-[#e03e4c] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition shadow"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Open on Board</span>
                  </button>

                  <button
                    onClick={() => onTogglePublic(strat.id)}
                    className={`p-2 rounded border transition text-xs ${
                      strat.isPublic
                        ? 'bg-emerald-950 text-emerald-400 border-emerald-800'
                        : 'bg-[#16202A] text-[#8B97A2] border-[#313E4B] hover:text-white'
                    }`}
                    title={strat.isPublic ? 'Publicly Shared' : 'Private Tactic'}
                  >
                    {strat.isPublic ? <Globe className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                  </button>

                  <button
                    onClick={() => onDeleteStrategy(strat.id)}
                    className="p-2 rounded bg-[#16202A] text-[#8B97A2] hover:text-rose-400 hover:bg-rose-950/80 border border-[#313E4B] transition"
                    title="Delete Tactic"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
