import React, { useState, useRef, useEffect } from 'react';
import {
  ValorantMap,
  StrategyStep,
  ToolType,
  Point,
  DrawShape,
  AgentMarker,
  AbilityMarker,
  PingMarker,
  NoteMarker,
  AppSettings,
  TeamSide,
} from '../../types';
import { VALORANT_AGENTS } from '../../data/agents';
import { AlertTriangle, Bomb, Shield, X, RotateCcw, Crosshair } from 'lucide-react';

interface MapCanvasProps {
  map: ValorantMap;
  currentStep: StrategyStep;
  activeTool: ToolType;
  activeColor: string;
  strokeWidth: number;
  activeTeam: TeamSide;
  settings: AppSettings;
  isPlayingAnimation: boolean;
  onUpdateStep: (updates: Partial<StrategyStep>) => void;
  onSelectAgentOnMap: (agentId: string) => void;
}

export const MapCanvas: React.FC<MapCanvasProps> = ({
  map,
  currentStep,
  activeTool,
  activeColor,
  strokeWidth,
  activeTeam,
  settings,
  isPlayingAnimation,
  onUpdateStep,
  onSelectAgentOnMap,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Drawing state
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentPoints, setCurrentPoints] = useState<Point[]>([]);

  // Dragging elements state
  const [draggedElement, setDraggedElement] = useState<{
    type: 'agent' | 'ability' | 'ping' | 'note';
    id: string;
  } | null>(null);

  // Hover callout state
  const [hoveredCallout, setHoveredCallout] = useState<string | null>(null);

  // Animation frame counter
  const [animProgress, setAnimProgress] = useState(0);

  useEffect(() => {
    let animId: number;
    if (isPlayingAnimation) {
      const startTime = Date.now();
      const loop = () => {
        const elapsed = (Date.now() - startTime) / 1000;
        const duration = currentStep.durationSeconds || 15;
        const progress = Math.min((elapsed % duration) / duration, 1);
        setAnimProgress(progress);
        animId = requestAnimationFrame(loop);
      };
      animId = requestAnimationFrame(loop);
    } else {
      setAnimProgress(0);
    }
    return () => cancelAnimationFrame(animId);
  }, [isPlayingAnimation, currentStep.durationSeconds]);

  // Helper to convert mouse event to 0-100 percentage coordinates
  const getCanvasCoords = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>): Point => {
    if (!containerRef.current) return { x: 50, y: 50 };
    const rect = containerRef.current.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    const x = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
    return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) };
  };

  // Mouse Down / Start Drawing or Dragging
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isPlayingAnimation) return;

    const pt = getCanvasCoords(e);

    if (activeTool === 'select') {
      return;
    }

    if (activeTool === 'ping_danger' || activeTool === 'ping_caution') {
      const newPing: PingMarker = {
        id: 'ping-' + Date.now(),
        x: pt.x,
        y: pt.y,
        type: activeTool === 'ping_danger' ? 'danger' : 'caution',
        label: activeTool === 'ping_danger' ? 'Danger' : 'Caution',
        team: activeTeam,
      };
      onUpdateStep({ pings: [...currentStep.pings, newPing] });
      return;
    }

    if (activeTool === 'text') {
      const text = prompt('Enter map label/note:', 'Entry Angle');
      if (text) {
        const newNote: NoteMarker = {
          id: 'note-' + Date.now(),
          x: pt.x,
          y: pt.y,
          text,
          color: activeColor,
        };
        onUpdateStep({ notesMarkers: [...(currentStep.notesMarkers || []), newNote] });
      }
      return;
    }

    // Drawing shape tools
    setIsDrawing(true);
    setCurrentPoints([pt]);
  };

  // Mouse Move
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const pt = getCanvasCoords(e);

    // Check hovered callout
    const closeCallout = map.callouts.find(
      (c) => Math.hypot(c.x - pt.x, c.y - pt.y) < 5
    );
    setHoveredCallout(closeCallout ? closeCallout.name : null);

    if (draggedElement) {
      if (draggedElement.type === 'agent') {
        const updatedAgents = currentStep.agents.map((a) =>
          a.id === draggedElement.id ? { ...a, x: pt.x, y: pt.y } : a
        );
        onUpdateStep({ agents: updatedAgents });
      } else if (draggedElement.type === 'ability') {
        const updatedAbilities = currentStep.abilities.map((ab) =>
          ab.id === draggedElement.id ? { ...ab, x: pt.x, y: pt.y } : ab
        );
        onUpdateStep({ abilities: updatedAbilities });
      } else if (draggedElement.type === 'ping') {
        const updatedPings = currentStep.pings.map((p) =>
          p.id === draggedElement.id ? { ...p, x: pt.x, y: pt.y } : p
        );
        onUpdateStep({ pings: updatedPings });
      } else if (draggedElement.type === 'note') {
        const updatedNotes = (currentStep.notesMarkers || []).map((n) =>
          n.id === draggedElement.id ? { ...n, x: pt.x, y: pt.y } : n
        );
        onUpdateStep({ notesMarkers: updatedNotes });
      }
      return;
    }

    if (isDrawing) {
      if (activeTool === 'pen') {
        setCurrentPoints((prev) => [...prev, pt]);
      } else {
        // Line, Arrow, Dashed, Curve, Wall take start point and current end point
        setCurrentPoints((prev) => [prev[0], pt]);
      }
    }
  };

  // Mouse Up
  const handleMouseUp = () => {
    if (draggedElement) {
      setDraggedElement(null);
    }

    if (isDrawing) {
      setIsDrawing(false);
      if (currentPoints.length >= 2) {
        const newShape: DrawShape = {
          id: 'shape-' + Date.now(),
          tool: activeTool,
          points: currentPoints,
          color: activeColor,
          strokeWidth,
          team: activeTeam,
        };
        onUpdateStep({ drawings: [...currentStep.drawings, newShape] });
      }
      setCurrentPoints([]);
    }
  };

  // Remove element helper
  const handleRemoveElement = (type: 'agent' | 'ability' | 'ping' | 'drawing' | 'note', id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (type === 'agent') {
      onUpdateStep({ agents: currentStep.agents.filter((a) => a.id !== id) });
    } else if (type === 'ability') {
      onUpdateStep({ abilities: currentStep.abilities.filter((ab) => ab.id !== id) });
    } else if (type === 'ping') {
      onUpdateStep({ pings: currentStep.pings.filter((p) => p.id !== id) });
    } else if (type === 'drawing') {
      onUpdateStep({ drawings: currentStep.drawings.filter((d) => d.id !== id) });
    } else if (type === 'note') {
      onUpdateStep({ notesMarkers: (currentStep.notesMarkers || []).filter((n) => n.id !== id) });
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      className="relative w-full h-full min-h-[500px] bg-slate-950 rounded-xl overflow-hidden shadow-2xl border border-slate-800 select-none cursor-crosshair group"
      style={{ opacity: settings.mapOpacity || 1 }}
    >
      {/* Background Grid Pattern */}
      {settings.gridOverlay !== 'none' && (
        <div
          className="absolute inset-0 pointer-events-none opacity-20 z-0"
          style={{
            backgroundImage:
              settings.gridOverlay === 'grid'
                ? 'radial-gradient(circle, #38bdf8 1px, transparent 1px)'
                : 'linear-gradient(to right, #334155 1px, transparent 1px), linear-gradient(to bottom, #334155 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
      )}

      {/* Overhead Vector Map Rendering */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <defs>
          <radialGradient id="siteGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0.0" />
          </radialGradient>
          <marker id="arrowHead" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill={activeColor} />
          </marker>
        </defs>

        {/* Site Zone Displays */}
        <circle cx={`${map.aSitePos.x}%`} cy={`${map.aSitePos.y}%`} r="8%" fill="url(#siteGradient)" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 2" />
        <text x={`${map.aSitePos.x}%`} y={`${map.aSitePos.y}%`} fill="#ef4444" fontSize="18" fontWeight="900" textAnchor="middle" dominantBaseline="middle" opacity="0.6">
          A SITE
        </text>

        <circle cx={`${map.bSitePos.x}%`} cy={`${map.bSitePos.y}%`} r="8%" fill="url(#siteGradient)" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 2" />
        <text x={`${map.bSitePos.x}%`} y={`${map.bSitePos.y}%`} fill="#ef4444" fontSize="18" fontWeight="900" textAnchor="middle" dominantBaseline="middle" opacity="0.6">
          B SITE
        </text>

        {map.cSitePos && (
          <>
            <circle cx={`${map.cSitePos.x}%`} cy={`${map.cSitePos.y}%`} r="8%" fill="url(#siteGradient)" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 2" />
            <text x={`${map.cSitePos.x}%`} y={`${map.cSitePos.y}%`} fill="#ef4444" fontSize="18" fontWeight="900" textAnchor="middle" dominantBaseline="middle" opacity="0.6">
              C SITE
            </text>
          </>
        )}

        {/* Spawns */}
        <text x={`${map.attackerSpawn.x}%`} y={`${map.attackerSpawn.y}%`} fill="#eab308" fontSize="12" fontWeight="800" textAnchor="middle" opacity="0.7">
          ▲ ATTACKER SPAWN
        </text>
        <text x={`${map.defenderSpawn.x}%`} y={`${map.defenderSpawn.y}%`} fill="#06b6d4" fontSize="12" fontWeight="800" textAnchor="middle" opacity="0.7">
          ▼ DEFENDER SPAWN
        </text>

        {/* Callout Pins */}
        {settings.showCalloutLabels &&
          map.callouts.map((c) => (
            <g key={c.name} transform={`translate(${c.x * 10}, ${c.y * 10})`}>
              <text
                x={`${c.x}%`}
                y={`${c.y}%`}
                fill="#94a3b8"
                fontSize="10"
                fontWeight="700"
                textAnchor="middle"
                className="select-none transition duration-150 hover:fill-white"
                style={{ textShadow: '0 1px 3px rgba(0,0,0,0.9)' }}
              >
                {c.name}
              </text>
            </g>
          ))}
      </svg>

      {/* SVG Overlay for Drawn Shapes & Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
        <defs>
          <marker id="arrowHeadYellow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#eab308" />
          </marker>
          <marker id="arrowHeadTeal" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#06b6d4" />
          </marker>
          <marker id="arrowHeadRed" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#ef4444" />
          </marker>
        </defs>

        {/* Saved Drawn Shapes */}
        {currentStep.drawings.map((shape) => {
          if (shape.points.length < 2) return null;
          const p1 = shape.points[0];
          const p2 = shape.points[shape.points.length - 1];

          if (shape.tool === 'arrow') {
            return (
              <line
                key={shape.id}
                x1={`${p1.x}%`}
                y1={`${p1.y}%`}
                x2={`${p2.x}%`}
                y2={`${p2.y}%`}
                stroke={shape.color}
                strokeWidth={shape.strokeWidth || 3}
                markerEnd="url(#arrowHeadYellow)"
              />
            );
          }

          if (shape.tool === 'dashed_arrow') {
            return (
              <line
                key={shape.id}
                x1={`${p1.x}%`}
                y1={`${p1.y}%`}
                x2={`${p2.x}%`}
                y2={`${p2.y}%`}
                stroke={shape.color}
                strokeWidth={shape.strokeWidth || 3}
                strokeDasharray="6 4"
                markerEnd="url(#arrowHeadYellow)"
              />
            );
          }

          if (shape.tool === 'wall') {
            return (
              <line
                key={shape.id}
                x1={`${p1.x}%`}
                y1={`${p1.y}%`}
                x2={`${p2.x}%`}
                y2={`${p2.y}%`}
                stroke={shape.color}
                strokeWidth={shape.strokeWidth ? shape.strokeWidth * 2 : 8}
                strokeOpacity={0.7}
                strokeLinecap="round"
                filter="drop-shadow(0 0 8px currentColor)"
              />
            );
          }

          if (shape.tool === 'curve') {
            const midX = (p1.x + p2.x) / 2 + 5;
            const midY = (p1.y + p2.y) / 2 - 5;
            return (
              <path
                key={shape.id}
                d={`M ${p1.x}% ${p1.y}% Q ${midX}% ${midY}% ${p2.x}% ${p2.y}%`}
                fill="none"
                stroke={shape.color}
                strokeWidth={shape.strokeWidth || 3}
                markerEnd="url(#arrowHeadYellow)"
              />
            );
          }

          // Freehand Pen
          const pathD = shape.points
            .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x}% ${pt.y}%`)
            .join(' ');

          return (
            <path
              key={shape.id}
              d={pathD}
              fill="none"
              stroke={shape.color}
              strokeWidth={shape.strokeWidth || 3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          );
        })}

        {/* Current Active Drawing Line */}
        {isDrawing && currentPoints.length >= 2 && (
          <g>
            {activeTool === 'pen' ? (
              <path
                d={currentPoints.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x}% ${pt.y}%`).join(' ')}
                fill="none"
                stroke={activeColor}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
              />
            ) : (
              <line
                x1={`${currentPoints[0].x}%`}
                y1={`${currentPoints[0].y}%`}
                x2={`${currentPoints[currentPoints.length - 1].x}%`}
                y2={`${currentPoints[currentPoints.length - 1].y}%`}
                stroke={activeColor}
                strokeWidth={strokeWidth}
                strokeDasharray={activeTool === 'dashed_arrow' ? '6 4' : undefined}
              />
            )}
          </g>
        )}
      </svg>

      {/* Render Ability Area Overlays (Smokes, Molies, Walls, Recon) */}
      <div className="absolute inset-0 pointer-events-none z-20">
        {currentStep.abilities.map((ab) => {
          const radius = ab.radius || 8;
          return (
            <div
              key={ab.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 rounded-full border flex items-center justify-center transition"
              style={{
                left: `${ab.x}%`,
                top: `${ab.y}%`,
                width: `${radius * 2}%`,
                height: `${radius * 2}%`,
                backgroundColor: (ab.color || '#38bdf8') + '33',
                borderColor: ab.color || '#38bdf8',
                boxShadow: `0 0 15px ${ab.color || '#38bdf8'}aa`,
              }}
            >
              <span className="text-[9px] font-black uppercase text-white drop-shadow">
                {ab.abilityId.replace('_', ' ')}
              </span>
            </div>
          );
        })}
      </div>

      {/* Render Agent Markers */}
      <div className="absolute inset-0 pointer-events-auto z-30">
        {currentStep.agents.map((agent) => {
          const agentData = VALORANT_AGENTS.find((a) => a.id === agent.agentId);
          const color = agent.team === 'attacker' ? '#eab308' : '#06b6d4';

          // Animation path interpolation if playing
          let displayX = agent.x;
          let displayY = agent.y;

          if (isPlayingAnimation && animProgress > 0) {
            // Find arrow drawing belonging to this team or near agent
            const relatedArrow = currentStep.drawings.find(
              (d) => d.tool === 'arrow' || d.tool === 'dashed_arrow'
            );
            if (relatedArrow && relatedArrow.points.length >= 2) {
              const start = relatedArrow.points[0];
              const end = relatedArrow.points[relatedArrow.points.length - 1];
              displayX = start.x + (end.x - start.x) * animProgress;
              displayY = start.y + (end.y - start.y) * animProgress;
            }
          }

          return (
            <div
              key={agent.id}
              onMouseDown={(e) => {
                e.stopPropagation();
                if (activeTool === 'select') {
                  setDraggedElement({ type: 'agent', id: agent.id });
                  if (agentData) onSelectAgentOnMap(agentData.id);
                }
              }}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing group flex flex-col items-center"
              style={{ left: `${displayX}%`, top: `${displayY}%` }}
            >
              {/* Agent Badge Icon */}
              <div
                className="w-9 h-9 rounded-full border-2 flex items-center justify-center font-black text-xs text-white shadow-xl transform transition hover:scale-125 relative overflow-hidden"
                style={{ backgroundColor: color + '44', borderColor: color }}
              >
                <span>{agent.agentId.slice(0, 2).toUpperCase()}</span>
                {/* Delete button on hover */}
                <button
                  onClick={(e) => handleRemoveElement('agent', agent.id, e)}
                  className="absolute inset-0 bg-rose-900/90 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Agent Label */}
              <span
                className="text-[10px] font-black uppercase px-1.5 py-0.5 rounded bg-slate-950/90 text-white border mt-0.5 whitespace-nowrap shadow-md"
                style={{ borderColor: color }}
              >
                {agent.label || agentData?.name || agent.agentId}
              </span>
            </div>
          );
        })}

        {/* Render Pings (Danger, Spike, Defuse) */}
        {currentStep.pings.map((ping) => (
          <div
            key={ping.id}
            onMouseDown={(e) => {
              e.stopPropagation();
              if (activeTool === 'select') {
                setDraggedElement({ type: 'ping', id: ping.id });
              }
            }}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group flex flex-col items-center"
            style={{ left: `${ping.x}%`, top: `${ping.y}%` }}
          >
            {ping.type === 'danger' && (
              <div className="w-7 h-7 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg border border-red-400 animate-bounce">
                <AlertTriangle className="w-4 h-4" />
              </div>
            )}
            {ping.type === 'spike' && (
              <div className="w-8 h-8 rounded-full bg-amber-500 text-slate-950 font-black flex items-center justify-center shadow-lg border-2 border-amber-300 animate-pulse">
                <Bomb className="w-5 h-5 fill-current" />
              </div>
            )}
            {ping.type === 'defuse' && (
              <div className="w-8 h-8 rounded-full bg-cyan-500 text-slate-950 font-black flex items-center justify-center shadow-lg border-2 border-cyan-300">
                <Shield className="w-5 h-5 fill-current" />
              </div>
            )}
            <span className="text-[9px] font-extrabold text-white bg-slate-950/90 px-1 rounded mt-0.5">
              {ping.label || ping.type}
            </span>

            {/* Remove Ping button */}
            <button
              onClick={(e) => handleRemoveElement('ping', ping.id, e)}
              className="absolute -top-2 -right-2 bg-rose-600 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition shadow"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ))}

        {/* Render Text Notes */}
        {(currentStep.notesMarkers || []).map((note) => (
          <div
            key={note.id}
            onMouseDown={(e) => {
              e.stopPropagation();
              if (activeTool === 'select') {
                setDraggedElement({ type: 'note', id: note.id });
              }
            }}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 bg-slate-900/95 text-white px-2 py-1 rounded-md border border-slate-700 text-xs font-bold shadow-xl flex items-center gap-1 group cursor-move"
            style={{ left: `${note.x}%`, top: `${note.y}%`, borderColor: note.color || '#eab308' }}
          >
            <span>💬 {note.text}</span>
            <button
              onClick={(e) => handleRemoveElement('note', note.id, e)}
              className="text-slate-400 hover:text-rose-400 ml-1 opacity-0 group-hover:opacity-100 transition"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ))}
      </div>

      {/* Hovered Callout Indicator Footer */}
      {hoveredCallout && (
        <div className="absolute top-3 left-3 bg-slate-950/90 border border-slate-800 text-slate-200 text-xs font-extrabold px-3 py-1 rounded-lg shadow-lg pointer-events-none z-40 flex items-center gap-1.5">
          <Crosshair className="w-3.5 h-3.5 text-red-500" />
          <span>Callout: {hoveredCallout}</span>
        </div>
      )}
    </div>
  );
};
