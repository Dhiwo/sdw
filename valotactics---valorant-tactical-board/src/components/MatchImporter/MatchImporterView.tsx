import React, { useState } from 'react';
import { SAMPLE_MATCHES } from '../../data/sampleMatches';
import { ValorantMatch, MatchRound } from '../../types';
import { BarChart3, Search, Play, Trophy, Users, Shield, Bomb, Clock, ChevronRight } from 'lucide-react';

interface MatchImporterViewProps {
  onLoadMatchRoundToBoard: (match: ValorantMatch, round: MatchRound) => void;
}

export const MatchImporterView: React.FC<MatchImporterViewProps> = ({
  onLoadMatchRoundToBoard,
}) => {
  const [matchIdInput, setMatchIdInput] = useState<string>('');
  const [activeMatch, setActiveMatch] = useState<ValorantMatch>(SAMPLE_MATCHES[0]);
  const [selectedRoundNum, setSelectedRoundNum] = useState<number>(1);

  const selectedRound =
    activeMatch.rounds.find((r) => r.roundNum === selectedRoundNum) || activeMatch.rounds[0];

  const handleImportMatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!matchIdInput.trim()) return;
    // Simulate importing match or pick matching
    const found = SAMPLE_MATCHES.find((m) => m.matchId.includes(matchIdInput)) || SAMPLE_MATCHES[0];
    setActiveMatch(found);
    setSelectedRoundNum(1);
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 text-[#ECE8E1] font-sans">
      {/* Header */}
      <div className="pb-6 border-b border-[#313E4B] flex flex-col md:flex-row md:items-center justify-between gap-4 font-mono">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-[#FF4655]" />
            <h1 className="text-2xl font-extrabold uppercase tracking-tight text-[#ECE8E1]">Valorant Match Importer & Replay</h1>
          </div>
          <p className="text-xs text-[#8B97A2] mt-1">
            Import VCT pro matches or your own Valorant Ranked competitive games to analyze round breakdowns and replay player kills on the tactical board.
          </p>
        </div>
      </div>

      {/* Search / Import Bar */}
      <form onSubmit={handleImportMatch} className="my-6 flex items-center gap-2 max-w-2xl font-mono">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#8B97A2] absolute left-3 top-3.5" />
          <input
            type="text"
            value={matchIdInput}
            onChange={(e) => setMatchIdInput(e.target.value)}
            placeholder="Paste Valorant Match ID..."
            className="w-full bg-[#16202A] border border-[#313E4B] rounded pl-9 pr-3 py-2.5 text-xs text-[#ECE8E1] focus:outline-none focus:border-[#FF4655]"
          />
        </div>
        <button
          type="submit"
          className="px-5 py-2.5 rounded bg-[#FF4655] hover:bg-[#e03e4c] text-white font-mono font-bold text-xs uppercase tracking-wider transition shadow"
        >
          Import
        </button>
      </form>

      {/* Sample Matches Buttons */}
      <div className="mb-8 flex items-center gap-2 overflow-x-auto pb-2 font-mono">
        <span className="text-xs font-bold text-[#8B97A2] uppercase shrink-0">Sample Matches:</span>
        {SAMPLE_MATCHES.map((m) => (
          <button
            key={m.matchId}
            onClick={() => {
              setActiveMatch(m);
              setSelectedRoundNum(1);
            }}
            className={`px-3 py-1.5 rounded border text-xs font-bold transition whitespace-nowrap ${
              activeMatch.matchId === m.matchId
                ? 'bg-[#FF4655] border-[#FF4655] text-white'
                : 'bg-[#16202A] border-[#313E4B] text-[#8B97A2] hover:text-white'
            }`}
          >
            {m.mode} ({m.result})
          </button>
        ))}
      </div>

      {/* Match Overview Board */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 font-mono">
        {/* Match Header Stats */}
        <div className="lg:col-span-12 bg-[#16202A] border border-[#313E4B] rounded p-6 shadow flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-[#FF4655] flex items-center justify-center text-white font-black text-2xl shadow">
              {activeMatch.mapId.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#FF4655] uppercase">{activeMatch.mode}</span>
                <span className="text-[#313E4B]">•</span>
                <span className="text-xs text-[#8B97A2]">{activeMatch.date}</span>
              </div>
              <h2 className="text-2xl font-black text-[#ECE8E1] uppercase">{activeMatch.result}</h2>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-right">
              <span className="text-[10px] font-bold uppercase text-amber-400">Attackers</span>
              <p className="text-sm font-extrabold text-white">{activeMatch.teamAttackers.name}</p>
            </div>
            <span className="text-xl font-black text-[#8B97A2]">VS</span>
            <div className="text-left">
              <span className="text-[10px] font-bold uppercase text-cyan-400">Defenders</span>
              <p className="text-sm font-extrabold text-white">{activeMatch.teamDefenders.name}</p>
            </div>
          </div>
        </div>

        {/* Round Picker & Timeline Breakdown */}
        <div className="lg:col-span-5 bg-[#16202A] border border-[#313E4B] rounded p-5 shadow space-y-4">
          <h3 className="font-extrabold text-xs text-[#ECE8E1] uppercase tracking-wider flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#FF4655]" />
            <span>Select Match Round to Replay</span>
          </h3>

          <div className="grid grid-cols-6 gap-2">
            {activeMatch.rounds.map((r) => (
              <button
                key={r.roundNum}
                onClick={() => setSelectedRoundNum(r.roundNum)}
                className={`py-2 rounded font-mono text-xs font-extrabold border transition ${
                  selectedRoundNum === r.roundNum
                    ? 'bg-[#FF4655] border-[#FF4655] text-white shadow'
                    : r.winner === 'attacker'
                    ? 'bg-[#FF4655]/20 border-[#FF4655]/40 text-[#FF4655]'
                    : 'bg-cyan-950/60 border-cyan-800 text-cyan-300'
                }`}
              >
                R{r.roundNum}
              </button>
            ))}
          </div>

          {selectedRound && (
            <div className="p-4 rounded bg-[#0F1923] border border-[#313E4B] space-y-3">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-[#8B97A2]">Round Winner:</span>
                <span
                  className={selectedRound.winner === 'attacker' ? 'text-[#FF4655]' : 'text-cyan-400'}
                >
                  {selectedRound.winner.toUpperCase()} ({selectedRound.winType.replace('_', ' ')})
                </span>
              </div>

              <button
                onClick={() => onLoadMatchRoundToBoard(activeMatch, selectedRound)}
                className="w-full py-2.5 rounded bg-[#FF4655] hover:bg-[#e03e4c] text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow transition mt-2"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Replay Round {selectedRound.roundNum} on Board</span>
              </button>
            </div>
          )}
        </div>

        {/* Round Events List */}
        <div className="lg:col-span-7 bg-[#16202A] border border-[#313E4B] rounded p-5 shadow space-y-4">
          <h3 className="font-extrabold text-xs text-[#ECE8E1] uppercase tracking-wider">
            Round {selectedRound.roundNum} Elimination & Utility Timeline
          </h3>

          <div className="space-y-2 max-h-[380px] overflow-y-auto custom-scrollbar">
            {selectedRound.events.map((ev) => (
              <div
                key={ev.id}
                className="p-3 rounded bg-[#0F1923] border border-[#313E4B] flex items-center justify-between text-xs font-semibold"
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[#8B97A2]">{ev.timeSeconds}s</span>
                  {ev.type === 'kill' && <span className="text-rose-400 font-bold">⚔️ KILL</span>}
                  {ev.type === 'plant' && <span className="text-amber-400 font-bold">💣 SPIKE PLANT</span>}
                  {ev.type === 'ability_use' && <span className="text-purple-400 font-bold">✨ UTILITY</span>}

                  <span className="text-[#ECE8E1] font-bold">{ev.player}</span>
                  {ev.targetPlayer && (
                    <>
                      <span className="text-[#8B97A2]">eliminated</span>
                      <span className="text-slate-300 font-bold">{ev.targetPlayer}</span>
                    </>
                  )}
                </div>

                <span className="text-[10px] text-[#8B97A2] font-mono bg-[#16202A] px-2 py-0.5 rounded border border-[#313E4B]">
                  {ev.weaponOrAbility || 'Spike'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
