import React, { useState } from 'react';
import { Radio, Users, Copy, Check, Share2, Sparkles, X, ShieldCheck } from 'lucide-react';

interface LiveRoomShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  roomCode: string;
  onSimulateTeammateJoin: () => void;
}

export const LiveRoomShareModal: React.FC<LiveRoomShareModalProps> = ({
  isOpen,
  onClose,
  roomCode,
  onSimulateTeammateJoin,
}) => {
  const [copied, setCopied] = useState(false);
  const [simulatedUsers, setSimulatedUsers] = useState<string[]>([
    'You (IGL)',
    'Coach_Boaster',
    'TenZ_Entry',
  ]);

  if (!isOpen) return null;

  const roomLink = `${window.location.origin}?room=${roomCode}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(roomLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSimulate = () => {
    const names = ['Chronicle', 'Aspas', 'Sacy', 'Demon1', 'Derke', 'f0rsakeN'];
    const nextName = names[Math.floor(Math.random() * names.length)];
    if (!simulatedUsers.includes(nextName)) {
      setSimulatedUsers([...simulatedUsers, nextName]);
    }
    onSimulateTeammateJoin();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full text-white p-6 shadow-2xl flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-950 border border-emerald-800 text-emerald-400">
              <Radio className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-white">Live Strategy Room</h3>
              <p className="text-xs text-slate-400">Collaborate with your team in real-time</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Room Code Display */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center space-y-2">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">
            Room Join Code:
          </span>
          <div className="text-3xl font-black font-mono text-emerald-400 tracking-wider">
            {roomCode}
          </div>
          <p className="text-xs text-slate-400">
            Share this link or code with your teammates to draw and edit on the tactical board together live!
          </p>
        </div>

        {/* Copy Link Input */}
        <div className="flex items-center gap-2">
          <input
            type="text"
            readOnly
            value={roomLink}
            className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-mono text-slate-300 focus:outline-none"
          />
          <button
            onClick={handleCopyLink}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-emerald-950/50 transition"
          >
            {copied ? <Check className="w-4 h-4 text-white" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied!' : 'Copy'}</span>
          </button>
        </div>

        {/* Live Active Members */}
        <div className="border-t border-slate-800 pt-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
              <Users className="w-4 h-4 text-emerald-400" />
              Connected Teammates ({simulatedUsers.length}/6)
            </span>

            <button
              onClick={handleSimulate}
              className="text-[10px] font-bold text-purple-400 hover:text-purple-300 underline"
            >
              + Simulate Teammate Edits
            </button>
          </div>

          <div className="space-y-1.5 max-h-36 overflow-y-auto">
            {simulatedUsers.map((usr, i) => (
              <div
                key={usr + i}
                className="flex items-center justify-between p-2 rounded-lg bg-slate-950/80 border border-slate-800 text-xs"
              >
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="font-semibold text-slate-200">{usr}</span>
                </div>
                <span className="text-[10px] text-emerald-400 font-mono bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-900">
                  {i === 0 ? 'Host' : 'Editor'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
