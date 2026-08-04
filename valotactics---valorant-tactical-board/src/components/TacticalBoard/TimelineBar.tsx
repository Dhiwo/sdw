import React from 'react';
import { StrategyStep } from '../../types';
import { Play, Pause, Plus, Copy, Trash2, Clock, Edit3, ChevronRight } from 'lucide-react';

interface TimelineBarProps {
  steps: StrategyStep[];
  currentStepIndex: number;
  setCurrentStepIndex: (idx: number) => void;
  onAddStep: () => void;
  onDuplicateStep: (idx: number) => void;
  onDeleteStep: (idx: number) => void;
  isPlayingAnimation: boolean;
  onTogglePlayAnimation: () => void;
  onUpdateStepDetails: (idx: number, updates: Partial<StrategyStep>) => void;
}

export const TimelineBar: React.FC<TimelineBarProps> = ({
  steps,
  currentStepIndex,
  setCurrentStepIndex,
  onAddStep,
  onDuplicateStep,
  onDeleteStep,
  isPlayingAnimation,
  onTogglePlayAnimation,
  onUpdateStepDetails,
}) => {
  const currentStep = steps[currentStepIndex] || steps[0];

  return (
    <div className="bg-[#16202A] border-t border-[#313E4B] p-3 text-[#ECE8E1] flex flex-col gap-3 shadow-2xl font-mono">
      {/* Top Row: Playback Controls & Step Tabs */}
      <div className="flex items-center justify-between gap-4 overflow-x-auto">
        <div className="flex items-center gap-2">
          {/* Play/Pause Animation */}
          <button
            onClick={onTogglePlayAnimation}
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded font-mono font-bold text-xs uppercase tracking-wider shadow transition ${
              isPlayingAnimation
                ? 'bg-amber-500 text-[#0F1923] hover:bg-amber-400'
                : 'bg-[#FF4655] text-white hover:bg-[#e03e4c] shadow'
            }`}
          >
            {isPlayingAnimation ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
            <span>{isPlayingAnimation ? 'Pause' : 'Play Strategy'}</span>
          </button>

          {/* Add Step Button */}
          <button
            onClick={onAddStep}
            className="flex items-center gap-1 px-3 py-1.5 rounded bg-[#0F1923] hover:bg-[#1f2c38] border border-[#313E4B] text-[#ECE8E1] text-xs font-mono font-bold uppercase tracking-wider transition"
          >
            <Plus className="w-3.5 h-3.5 text-[#FF4655]" />
            <span>New Step</span>
          </button>
        </div>

        {/* Steps Tab Bar */}
        <div className="flex items-center gap-2 overflow-x-auto py-1 custom-scrollbar">
          {steps.map((step, idx) => {
            const isActive = idx === currentStepIndex;
            return (
              <div
                key={step.id || idx}
                onClick={() => setCurrentStepIndex(idx)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded cursor-pointer border transition text-xs font-mono font-bold tracking-wider shrink-0 ${
                  isActive
                    ? 'bg-[#FF4655] border-[#FF4655] text-white shadow'
                    : 'bg-[#0F1923] border-[#313E4B] text-[#8B97A2] hover:border-[#8B97A2] hover:text-[#ECE8E1]'
                }`}
              >
                <span className="w-5 h-5 rounded bg-[#0F1923] text-white flex items-center justify-center text-[10px] font-black border border-[#313E4B]">
                  {idx + 1}
                </span>
                <span className="max-w-[120px] truncate">{step.title}</span>

                {/* Active Step Actions */}
                {isActive && steps.length > 1 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteStep(idx);
                    }}
                    className="p-1 rounded text-white/80 hover:text-white hover:bg-black/20 transition"
                    title="Delete Step"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Duplicate Step */}
        <button
          onClick={() => onDuplicateStep(currentStepIndex)}
          className="flex items-center gap-1 px-3 py-1.5 rounded bg-[#0F1923] hover:bg-[#1f2c38] border border-[#313E4B] text-[#ECE8E1] text-xs font-mono font-bold uppercase tracking-wider transition shrink-0"
          title="Duplicate Current Step"
        >
          <Copy className="w-3.5 h-3.5 text-amber-400" />
          <span className="hidden sm:inline">Duplicate</span>
        </button>
      </div>

      {/* Bottom Row: Step Details Editor */}
      {currentStep && (
        <div className="bg-[#0F1923] p-2.5 rounded border border-[#313E4B] flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          <div className="flex items-center gap-3 flex-1 min-w-[240px]">
            <span className="font-extrabold text-[#FF4655] uppercase tracking-wider text-[11px] shrink-0">
              Step {currentStepIndex + 1} Title:
            </span>
            <input
              type="text"
              value={currentStep.title}
              onChange={(e) => onUpdateStepDetails(currentStepIndex, { title: e.target.value })}
              className="bg-[#16202A] border border-[#313E4B] rounded px-2.5 py-1 text-[#ECE8E1] font-bold text-xs flex-1 focus:outline-none focus:border-[#FF4655]"
              placeholder="e.g. A Site Heavy Execute & Wall"
            />
          </div>

          <div className="flex items-center gap-3 flex-1 min-w-[280px]">
            <span className="font-extrabold text-[#8B97A2] uppercase tracking-wider text-[11px] shrink-0">
              Tactical Notes:
            </span>
            <input
              type="text"
              value={currentStep.notes}
              onChange={(e) => onUpdateStepDetails(currentStepIndex, { notes: e.target.value })}
              className="bg-[#16202A] border border-[#313E4B] rounded px-2.5 py-1 text-[#ECE8E1] text-xs flex-1 focus:outline-none focus:border-[#FF4655]"
              placeholder="e.g. Jett dash to gen smoke, Sova recon dart deep heaven..."
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Clock className="w-3.5 h-3.5 text-[#8B97A2]" />
            <span className="text-[#8B97A2] text-xs font-bold uppercase tracking-wider">Duration:</span>
            <input
              type="number"
              min={1}
              max={60}
              value={currentStep.durationSeconds || 15}
              onChange={(e) =>
                onUpdateStepDetails(currentStepIndex, { durationSeconds: Number(e.target.value) })
              }
              className="bg-[#16202A] border border-[#313E4B] rounded px-2 py-1 text-white font-mono text-xs w-14 text-center focus:outline-none"
            />
            <span className="text-[#8B97A2] text-xs font-semibold">sec</span>
          </div>
        </div>
      )}
    </div>
  );
};
