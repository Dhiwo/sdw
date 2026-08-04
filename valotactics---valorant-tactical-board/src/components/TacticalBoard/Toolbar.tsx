import React from 'react';
import {
  MousePointer,
  Move,
  Pencil,
  ArrowRight,
  RotateCw,
  GitCommit,
  ShieldAlert,
  Eraser,
  Trash2,
  AlertTriangle,
  Type,
  Circle,
  Bomb,
  Shield,
  Palette,
} from 'lucide-react';
import { ToolType, TeamSide } from '../../types';

interface ToolbarProps {
  activeTool: ToolType;
  setActiveTool: (tool: ToolType) => void;
  activeTeam: TeamSide;
  setActiveTeam: (team: TeamSide) => void;
  activeColor: string;
  setActiveColor: (color: string) => void;
  strokeWidth: number;
  setStrokeWidth: (w: number) => void;
  onClearCanvas: () => void;
  onAddSpikePing: () => void;
  onAddDefusePing: () => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  activeTool,
  setActiveTool,
  activeTeam,
  setActiveTeam,
  activeColor,
  setActiveColor,
  strokeWidth,
  setStrokeWidth,
  onClearCanvas,
  onAddSpikePing,
  onAddDefusePing,
}) => {
  const colorPresets = [
    { name: 'Attacker Yellow', value: '#eab308' },
    { name: 'Defender Teal', value: '#06b6d4' },
    { name: 'Enemy Red', value: '#ef4444' },
    { name: 'Utility Purple', value: '#a855f7' },
    { name: 'Toxic Green', value: '#22c55e' },
    { name: 'White', value: '#ffffff' },
    { name: 'Dark Gray', value: '#475569' },
  ];

  return (
    <div className="bg-[#16202A] border-b border-[#313E4B] p-2 text-[#ECE8E1] flex flex-wrap items-center justify-between gap-3 shadow-md font-mono">
      {/* Team Side Toggle */}
      <div className="flex items-center gap-1 bg-[#0F1923] p-1 rounded border border-[#313E4B]">
        <button
          onClick={() => {
            setActiveTeam('attacker');
            setActiveColor('#eab308');
          }}
          className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-bold uppercase tracking-wider transition ${
            activeTeam === 'attacker'
              ? 'bg-[#FF4655] text-white shadow-sm'
              : 'text-[#8B97A2] hover:text-[#ECE8E1]'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-amber-400"></span>
          ATTACKERS
        </button>
        <button
          onClick={() => {
            setActiveTeam('defender');
            setActiveColor('#06b6d4');
          }}
          className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-bold uppercase tracking-wider transition ${
            activeTeam === 'defender'
              ? 'bg-[#06b6d4] text-[#0F1923] shadow-sm font-extrabold'
              : 'text-[#8B97A2] hover:text-[#ECE8E1]'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
          DEFENDERS
        </button>
      </div>

      {/* Primary Drawing Tools */}
      <div className="flex items-center gap-1 bg-[#0F1923] p-1 rounded border border-[#313E4B] overflow-x-auto">
        <button
          onClick={() => setActiveTool('select')}
          className={`p-2 rounded transition text-xs font-bold uppercase tracking-wider flex items-center gap-1 ${
            activeTool === 'select' ? 'bg-[#FF4655] text-white shadow' : 'text-[#8B97A2] hover:text-[#ECE8E1]'
          }`}
          title="Select & Drag Elements"
        >
          <MousePointer className="w-4 h-4" />
          <span className="hidden sm:inline">Select</span>
        </button>

        <button
          onClick={() => setActiveTool('pen')}
          className={`p-2 rounded transition text-xs font-bold uppercase tracking-wider flex items-center gap-1 ${
            activeTool === 'pen' ? 'bg-[#FF4655] text-white shadow' : 'text-[#8B97A2] hover:text-[#ECE8E1]'
          }`}
          title="Freehand Draw Brush"
        >
          <Pencil className="w-4 h-4" />
          <span className="hidden sm:inline">Brush</span>
        </button>

        <button
          onClick={() => setActiveTool('arrow')}
          className={`p-2 rounded transition text-xs font-bold uppercase tracking-wider flex items-center gap-1 ${
            activeTool === 'arrow' ? 'bg-[#FF4655] text-white shadow' : 'text-[#8B97A2] hover:text-[#ECE8E1]'
          }`}
          title="Straight Arrow Line"
        >
          <ArrowRight className="w-4 h-4" />
          <span className="hidden sm:inline">Arrow</span>
        </button>

        <button
          onClick={() => setActiveTool('dashed_arrow')}
          className={`p-2 rounded transition text-xs font-bold uppercase tracking-wider flex items-center gap-1 ${
            activeTool === 'dashed_arrow' ? 'bg-[#FF4655] text-white shadow' : 'text-[#8B97A2] hover:text-[#ECE8E1]'
          }`}
          title="Rotation / Dashed Path"
        >
          <RotateCw className="w-4 h-4" />
          <span className="hidden sm:inline">Rotation</span>
        </button>

        <button
          onClick={() => setActiveTool('curve')}
          className={`p-2 rounded transition text-xs font-bold uppercase tracking-wider flex items-center gap-1 ${
            activeTool === 'curve' ? 'bg-[#FF4655] text-white shadow' : 'text-[#8B97A2] hover:text-[#ECE8E1]'
          }`}
          title="Curved Movement Line"
        >
          <GitCommit className="w-4 h-4" />
          <span className="hidden sm:inline">Curve</span>
        </button>

        <button
          onClick={() => setActiveTool('wall')}
          className={`p-2 rounded transition text-xs font-bold uppercase tracking-wider flex items-center gap-1 ${
            activeTool === 'wall' ? 'bg-[#FF4655] text-white shadow' : 'text-[#8B97A2] hover:text-[#ECE8E1]'
          }`}
          title="Barrier / Wall Line (Viper, Sage)"
        >
          <ShieldAlert className="w-4 h-4 text-emerald-400" />
          <span className="hidden sm:inline">Wall</span>
        </button>

        <button
          onClick={() => setActiveTool('ping_danger')}
          className={`p-2 rounded transition text-xs font-bold uppercase tracking-wider flex items-center gap-1 ${
            activeTool === 'ping_danger' ? 'bg-[#FF4655] text-white shadow' : 'text-[#8B97A2] hover:text-[#ECE8E1]'
          }`}
          title="Danger Ping"
        >
          <AlertTriangle className="w-4 h-4 text-red-500" />
          <span className="hidden md:inline">Danger</span>
        </button>

        <button
          onClick={() => setActiveTool('text')}
          className={`p-2 rounded transition text-xs font-bold uppercase tracking-wider flex items-center gap-1 ${
            activeTool === 'text' ? 'bg-[#FF4655] text-white shadow' : 'text-[#8B97A2] hover:text-[#ECE8E1]'
          }`}
          title="Text Label / Note"
        >
          <Type className="w-4 h-4" />
          <span className="hidden md:inline">Note</span>
        </button>
      </div>

      {/* Quick Utility Spikes / Pings */}
      <div className="flex items-center gap-1 bg-[#0F1923] p-1 rounded border border-[#313E4B]">
        <button
          onClick={onAddSpikePing}
          className="flex items-center gap-1 px-2.5 py-1 rounded bg-[#FF4655]/20 hover:bg-[#FF4655]/30 border border-[#FF4655]/40 text-[#FF4655] text-xs font-bold uppercase tracking-wider transition"
          title="Drop Spike Plant Icon"
        >
          <Bomb className="w-3.5 h-3.5 text-amber-400" />
          <span>Plant Spike</span>
        </button>

        <button
          onClick={onAddDefusePing}
          className="flex items-center gap-1 px-2.5 py-1 rounded bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-800 text-cyan-300 text-xs font-bold uppercase tracking-wider transition"
          title="Drop Defuse Ping Icon"
        >
          <Shield className="w-3.5 h-3.5 text-cyan-400" />
          <span>Defuse</span>
        </button>
      </div>

      {/* Color Swatches & Stroke Controls */}
      <div className="flex items-center gap-2 bg-[#0F1923] p-1 rounded border border-[#313E4B]">
        <div className="flex items-center gap-1">
          {colorPresets.map((c) => (
            <button
              key={c.value}
              onClick={() => setActiveColor(c.value)}
              className={`w-5 h-5 rounded-full border-2 transition transform hover:scale-110 ${
                activeColor === c.value ? 'border-white scale-110 ring-2 ring-[#FF4655]' : 'border-transparent opacity-80'
              }`}
              style={{ backgroundColor: c.value }}
              title={c.name}
            />
          ))}
        </div>

        {/* Thickness */}
        <div className="flex items-center gap-1 border-l border-[#313E4B] pl-2">
          <span className="text-[10px] text-[#8B97A2] font-bold uppercase tracking-wider">Thickness</span>
          <select
            value={strokeWidth}
            onChange={(e) => setStrokeWidth(Number(e.target.value))}
            className="bg-[#16202A] border border-[#313E4B] text-xs text-[#ECE8E1] rounded px-1.5 py-0.5 focus:outline-none"
          >
            <option value={2}>Thin (2px)</option>
            <option value={4}>Medium (4px)</option>
            <option value={6}>Thick (6px)</option>
          </select>
        </div>

        {/* Clear Step Drawing */}
        <button
          onClick={onClearCanvas}
          className="p-1.5 rounded text-rose-400 hover:text-white hover:bg-rose-950/80 transition ml-1"
          title="Clear Current Step Drawings & Pings"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
