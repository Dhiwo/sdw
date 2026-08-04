import React, { useState } from 'react';
import { Strategy, ValorantMap } from '../../types';
import { Sparkles, Bot, AlertTriangle, CheckCircle, RefreshCw, X, Send } from 'lucide-react';

interface AICoachPanelProps {
  isOpen: boolean;
  onClose: () => void;
  strategy: Strategy;
  selectedMap: ValorantMap;
}

export const AICoachPanel: React.FC<AICoachPanelProps> = ({
  isOpen,
  onClose,
  strategy,
  selectedMap,
}) => {
  const [userQuestion, setUserQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleAskAI = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/ai-coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mapName: selectedMap.name,
          side: strategy.side,
          strategyTitle: strategy.title,
          steps: strategy.steps,
          agentComposition: strategy.agentComposition,
          userQuestion: userQuestion || 'Audit this strategy for vulnerabilities and suggest 3 Radiant-level utility improvements.',
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to analyze strategy');
      }

      setAdvice(data.advice);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Error generating AI Coach response');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full text-white p-6 shadow-2xl flex flex-col max-h-[85vh] overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-900/40">
              <Sparkles className="w-5 h-5 text-yellow-300 animate-pulse" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg text-white">Gemini AI Tactical Coach</h3>
              <p className="text-xs text-slate-400">Radiant strategy audit & counter-play advice</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Strategy Context Summary */}
        <div className="my-4 p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-300 flex items-center justify-between gap-4">
          <div>
            <span className="font-bold text-slate-400">Map:</span>{' '}
            <span className="text-white font-bold">{selectedMap.name}</span>
            <span className="mx-2 text-slate-700">|</span>
            <span className="font-bold text-slate-400">Side:</span>{' '}
            <span className="text-amber-400 uppercase font-bold">{strategy.side}</span>
            <span className="mx-2 text-slate-700">|</span>
            <span className="font-bold text-slate-400">Steps:</span>{' '}
            <span className="text-white font-mono">{strategy.steps.length}</span>
          </div>
          <span className="px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800 font-extrabold text-[10px]">
            AI ENABLED
          </span>
        </div>

        {/* Question Prompt */}
        <div className="mb-4">
          <label className="block text-xs font-extrabold text-slate-300 mb-1.5 uppercase tracking-wider">
            Custom Prompt / Focus Area:
          </label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={userQuestion}
              onChange={(e) => setUserQuestion(e.target.value)}
              placeholder="e.g. How do we counter an aggressive enemy Cypher holding A Site?"
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
            />
            <button
              onClick={handleAskAI}
              disabled={loading}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-purple-900/30 transition disabled:opacity-50"
            >
              {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              <span>{loading ? 'Analyzing...' : 'Audit Strategy'}</span>
            </button>
          </div>
        </div>

        {/* Advice Output */}
        <div className="flex-1 overflow-y-auto bg-slate-950/90 rounded-xl p-4 border border-slate-800 custom-scrollbar text-sm leading-relaxed">
          {error && (
            <div className="p-3 rounded-lg bg-rose-950/80 border border-rose-800 text-rose-300 text-xs flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {!advice && !error && !loading && (
            <div className="text-center py-10 text-slate-500">
              <Bot className="w-12 h-12 mx-auto mb-2 opacity-40 text-purple-400" />
              <p className="font-bold text-sm text-slate-400">Ready to audit strategy</p>
              <p className="text-xs text-slate-500 mt-1">
                Click "Audit Strategy" above to evaluate choke points, timing, utility gaps, and counter-play options.
              </p>
            </div>
          )}

          {loading && (
            <div className="text-center py-12 text-purple-300 space-y-3">
              <RefreshCw className="w-8 h-8 mx-auto animate-spin text-purple-400" />
              <p className="font-bold text-sm">Evaluating site entry angles & utility timing...</p>
            </div>
          )}

          {advice && (
            <div className="prose prose-invert max-w-none text-slate-200 text-xs space-y-3 whitespace-pre-line">
              {advice}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
