import React from 'react';
import {
  Map,
  BookOpen,
  BarChart3,
  Target,
  Globe,
  Users,
  Palette,
  Bot,
  Radio,
  Download,
  Share2,
  Sparkles,
} from 'lucide-react';
import { ValorantMap } from '../types';

interface NavbarProps {
  activeTab: 'board' | 'playbook' | 'importer' | 'lineups' | 'community' | 'team' | 'customizer';
  setActiveTab: (tab: 'board' | 'playbook' | 'importer' | 'lineups' | 'community' | 'team' | 'customizer') => void;
  selectedMap: ValorantMap;
  onSelectMap: (mapId: string) => void;
  maps: ValorantMap[];
  roomCode: string;
  onOpenRoomModal: () => void;
  onOpenAICoach: () => void;
  onExportStrategy: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  selectedMap,
  onSelectMap,
  maps,
  roomCode,
  onOpenRoomModal,
  onOpenAICoach,
  onExportStrategy,
}) => {
  return (
    <header className="bg-[#16202A] border-b border-[#313E4B] text-[#ECE8E1] sticky top-0 z-40 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand & Map Switcher */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('board')}>
            <div className="w-8 h-8 bg-[#FF4655] rotate-45 flex items-center justify-center text-white font-bold text-xs uppercase shadow-md shadow-red-900/40 shrink-0">
              <span className="-rotate-45 font-mono">VP</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg tracking-tighter uppercase font-mono text-[#ECE8E1]">
                VALOTACTICS
              </span>
              <span className="text-[10px] uppercase font-mono font-bold text-[#FF4655] tracking-widest px-1.5 py-0.5 rounded bg-[#FF4655]/10 border border-[#FF4655]/30">
                PRO
              </span>
            </div>
          </div>

          {/* Map Dropdown (Visible on Board view) */}
          <div className="hidden md:flex items-center gap-2 ml-4 pl-4 border-l border-[#313E4B]">
            <label className="text-xs font-mono font-bold text-[#8B97A2] uppercase tracking-wider">Map:</label>
            <select
              value={selectedMap.id}
              onChange={(e) => onSelectMap(e.target.value)}
              className="bg-[#0F1923] border border-[#313E4B] text-[#ECE8E1] text-xs font-mono font-bold rounded px-3 py-1.5 focus:outline-none focus:border-[#FF4655] hover:border-[#8B97A2] transition"
            >
              {maps.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name.toUpperCase()} ({m.sites.join('/')})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden lg:flex items-center gap-1.5 bg-[#0F1923] p-1 rounded border border-[#313E4B]">
          <button
            onClick={() => setActiveTab('board')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs font-bold uppercase tracking-wider font-mono transition ${
              activeTab === 'board'
                ? 'bg-[#FF4655] text-white shadow'
                : 'text-[#8B97A2] hover:text-[#ECE8E1] hover:bg-[#16202A]'
            }`}
          >
            <Map className="w-3.5 h-3.5" />
            Board
          </button>

          <button
            onClick={() => setActiveTab('playbook')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs font-bold uppercase tracking-wider font-mono transition ${
              activeTab === 'playbook'
                ? 'bg-[#FF4655] text-white shadow'
                : 'text-[#8B97A2] hover:text-[#ECE8E1] hover:bg-[#16202A]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Playbook
          </button>

          <button
            onClick={() => setActiveTab('importer')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs font-bold uppercase tracking-wider font-mono transition ${
              activeTab === 'importer'
                ? 'bg-[#FF4655] text-white shadow'
                : 'text-[#8B97A2] hover:text-[#ECE8E1] hover:bg-[#16202A]'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            Replays
          </button>

          <button
            onClick={() => setActiveTab('lineups')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs font-bold uppercase tracking-wider font-mono transition ${
              activeTab === 'lineups'
                ? 'bg-[#FF4655] text-white shadow'
                : 'text-[#8B97A2] hover:text-[#ECE8E1] hover:bg-[#16202A]'
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            Lineups
          </button>

          <button
            onClick={() => setActiveTab('community')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs font-bold uppercase tracking-wider font-mono transition ${
              activeTab === 'community'
                ? 'bg-[#FF4655] text-white shadow'
                : 'text-[#8B97A2] hover:text-[#ECE8E1] hover:bg-[#16202A]'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            Community
          </button>

          <button
            onClick={() => setActiveTab('team')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs font-bold uppercase tracking-wider font-mono transition ${
              activeTab === 'team'
                ? 'bg-[#FF4655] text-white shadow'
                : 'text-[#8B97A2] hover:text-[#ECE8E1] hover:bg-[#16202A]'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            Team
          </button>

          <button
            onClick={() => setActiveTab('customizer')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs font-bold uppercase tracking-wider font-mono transition ${
              activeTab === 'customizer'
                ? 'bg-[#FF4655] text-white shadow'
                : 'text-[#8B97A2] hover:text-[#ECE8E1] hover:bg-[#16202A]'
            }`}
          >
            <Palette className="w-3.5 h-3.5" />
            Theme
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* AI Coach Button */}
          <button
            onClick={onOpenAICoach}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono font-bold uppercase tracking-wider bg-[#FF4655] hover:bg-[#e03e4c] text-white shadow transition"
            title="Ask AI Coach for strategy audit & counters"
          >
            <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-pulse" />
            <span className="hidden sm:inline">AI Coach</span>
          </button>

          {/* Live Room Sharing */}
          <button
            onClick={onOpenRoomModal}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono font-bold bg-[#16202A] border border-[#313E4B] text-[#ECE8E1] hover:border-[#FF4655] transition"
          >
            <Radio className="w-3.5 h-3.5 text-[#FF4655] animate-ping" />
            <span className="hidden sm:inline text-[#8B97A2]">Room:</span>
            <span className="font-mono text-white">{roomCode}</span>
          </button>

          {/* Export Strategy */}
          <button
            onClick={onExportStrategy}
            className="p-2 rounded bg-[#0F1923] hover:bg-[#16202A] border border-[#313E4B] text-[#ECE8E1] transition"
            title="Export Strategy / Image"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mobile Subnav */}
      <div className="lg:hidden flex items-center justify-around bg-[#0F1923] py-2 border-t border-[#313E4B] px-2 overflow-x-auto text-xs font-mono font-bold uppercase tracking-wider">
        <button
          onClick={() => setActiveTab('board')}
          className={`px-2.5 py-1 rounded whitespace-nowrap ${activeTab === 'board' ? 'bg-[#FF4655] text-white' : 'text-[#8B97A2]'}`}
        >
          Board
        </button>
        <button
          onClick={() => setActiveTab('playbook')}
          className={`px-2.5 py-1 rounded whitespace-nowrap ${activeTab === 'playbook' ? 'bg-[#FF4655] text-white' : 'text-[#8B97A2]'}`}
        >
          Playbook
        </button>
        <button
          onClick={() => setActiveTab('importer')}
          className={`px-2.5 py-1 rounded whitespace-nowrap ${activeTab === 'importer' ? 'bg-[#FF4655] text-white' : 'text-[#8B97A2]'}`}
        >
          Replays
        </button>
        <button
          onClick={() => setActiveTab('lineups')}
          className={`px-2.5 py-1 rounded whitespace-nowrap ${activeTab === 'lineups' ? 'bg-[#FF4655] text-white' : 'text-[#8B97A2]'}`}
        >
          Lineups
        </button>
        <button
          onClick={() => setActiveTab('community')}
          className={`px-2.5 py-1 rounded whitespace-nowrap ${activeTab === 'community' ? 'bg-[#FF4655] text-white' : 'text-[#8B97A2]'}`}
        >
          Community
        </button>
        <button
          onClick={() => setActiveTab('team')}
          className={`px-2.5 py-1 rounded whitespace-nowrap ${activeTab === 'team' ? 'bg-[#FF4655] text-white' : 'text-[#8B97A2]'}`}
        >
          Team
        </button>
        <button
          onClick={() => setActiveTab('customizer')}
          className={`px-2.5 py-1 rounded whitespace-nowrap ${activeTab === 'customizer' ? 'bg-[#FF4655] text-white' : 'text-[#8B97A2]'}`}
        >
          Theme
        </button>
      </div>
    </header>
  );
};
