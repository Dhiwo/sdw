import React, { useState } from 'react';
import { TeamWorkspace, TeamMember } from '../../types';
import { Users, Shield, Crown, UserPlus, CheckCircle, Mail, Settings, Sparkles, Share2 } from 'lucide-react';

export const TeamWorkspaceView: React.FC = () => {
  const [workspace, setWorkspace] = useState<TeamWorkspace>({
    id: 'team-01',
    teamName: 'Sentinels Pro Playbook',
    tag: 'SEN',
    plan: 'Pro Team',
    seatsUsed: 5,
    maxSeats: 6, // Owner + 5 additional users
    members: [
      { id: 'm1', name: 'Boaster (IGL / Head Coach)', role: 'Owner', avatar: 'B', status: 'online' },
      { id: 'm2', name: 'TenZ (Primary Duelist)', role: 'Player', avatar: 'T', status: 'editing' },
      { id: 'm3', name: 'Chronicle (Flex Initiator)', role: 'Player', avatar: 'C', status: 'online' },
      { id: 'm4', name: 'Aspas (Entry)', role: 'Player', avatar: 'A', status: 'offline' },
      { id: 'm5', name: 'Sacy (Analyst)', role: 'Analyst', avatar: 'S', status: 'online' },
    ],
    sharedPlaybooks: ['strat-fnc-ascent-a-exec', 'strat-sen-haven-c-split'],
  });

  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<'Player' | 'Coach' | 'Analyst'>('Player');
  const [showInviteSuccess, setShowInviteSuccess] = useState(false);

  const handleInviteUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim() || workspace.seatsUsed >= workspace.maxSeats) return;

    const newMember: TeamMember = {
      id: 'm-' + Date.now(),
      name: inviteEmail.split('@')[0],
      role: inviteRole,
      avatar: inviteEmail[0].toUpperCase(),
      status: 'offline',
    };

    setWorkspace({
      ...workspace,
      seatsUsed: workspace.seatsUsed + 1,
      members: [...workspace.members, newMember],
    });

    setInviteEmail('');
    setShowInviteSuccess(true);
    setTimeout(() => setShowInviteSuccess(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 text-[#ECE8E1] font-sans">
      {/* Header */}
      <div className="pb-6 border-b border-[#313E4B] flex flex-col md:flex-row md:items-center justify-between gap-4 font-mono">
        <div>
          <div className="flex items-center gap-2">
            <Users className="w-6 h-6 text-[#FF4655]" />
            <h1 className="text-2xl font-extrabold uppercase tracking-tight text-[#ECE8E1]">Pro Team Workspace & Shared Membership</h1>
          </div>
          <p className="text-xs text-[#8B97A2] mt-1">
            Share your ValoTactics Pro Membership with up to 5 additional teammates or coaches for real-time playbook editing and role permissions.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-[#16202A] border border-[#313E4B] px-4 py-2 rounded">
          <Crown className="w-5 h-5 text-amber-400" />
          <div>
            <span className="text-xs font-black uppercase text-[#FF4655]">{workspace.plan} Active</span>
            <p className="text-[10px] text-[#8B97A2] font-mono">{workspace.seatsUsed} / {workspace.maxSeats} Team Seats Occupied</p>
          </div>
        </div>
      </div>

      {/* Main Workspace Body */}
      <div className="my-8 grid grid-cols-1 lg:grid-cols-12 gap-8 font-mono">
        {/* Left Column: Manage Seats & Members */}
        <div className="lg:col-span-7 bg-[#16202A] border border-[#313E4B] rounded p-6 shadow space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-[#313E4B]">
            <h3 className="font-extrabold text-sm text-[#ECE8E1] uppercase tracking-wider flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#FF4655]" />
              Team Roster ({workspace.members.length}/{workspace.maxSeats})
            </h3>
            <span className="text-xs text-[#8B97A2]">
              {workspace.maxSeats - workspace.seatsUsed} seats available
            </span>
          </div>

          <div className="space-y-3">
            {workspace.members.map((member) => (
              <div
                key={member.id}
                className="p-3 rounded bg-[#0F1923] border border-[#313E4B] flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded bg-[#FF4655] text-white font-black flex items-center justify-center text-sm shadow">
                    {member.avatar}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-[#ECE8E1]">{member.name}</span>
                      {member.role === 'Owner' && <Crown className="w-3.5 h-3.5 text-amber-400" />}
                    </div>
                    <span className="text-xs text-[#8B97A2]">{member.role}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                      member.status === 'online'
                        ? 'bg-emerald-950 text-emerald-400 border-emerald-800'
                        : member.status === 'editing'
                        ? 'bg-amber-950 text-amber-400 border-amber-800'
                        : 'bg-[#16202A] text-[#8B97A2] border-[#313E4B]'
                    }`}
                  >
                    ● {member.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Invite Form */}
        <div className="lg:col-span-5 bg-[#16202A] border border-[#313E4B] rounded p-6 shadow space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-[#313E4B]">
            <UserPlus className="w-5 h-5 text-[#FF4655]" />
            <h3 className="font-extrabold text-sm text-[#ECE8E1] uppercase tracking-wider">Invite Teammates</h3>
          </div>

          <p className="text-xs text-[#8B97A2] leading-relaxed">
            Your Pro subscription allows you to grant full editing access and shared playbooks to up to 5 additional users at no extra cost.
          </p>

          <form onSubmit={handleInviteUser} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-[#8B97A2] mb-1">
                Teammate Email / Discord Tag:
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#8B97A2] absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="e.g. TenZ@sentinels.gg"
                  className="w-full bg-[#0F1923] border border-[#313E4B] rounded pl-9 pr-3 py-2.5 text-xs text-[#ECE8E1] focus:outline-none focus:border-[#FF4655]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-[#8B97A2] mb-1">Assigned Role:</label>
              <select
                value={inviteRole}
                onChange={(e: any) => setInviteRole(e.target.value)}
                className="w-full bg-[#0F1923] border border-[#313E4B] rounded px-3 py-2.5 text-xs text-[#ECE8E1] focus:outline-none"
              >
                <option value="Player">Player (Can View & Draw)</option>
                <option value="Coach">Coach / IGL (Full Edit)</option>
                <option value="Analyst">Analyst (Playbook Editor)</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={workspace.seatsUsed >= workspace.maxSeats}
              className="w-full py-3 rounded bg-[#FF4655] hover:bg-[#e03e4c] text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow transition disabled:opacity-50"
            >
              <UserPlus className="w-4 h-4" />
              <span>Send Invite</span>
            </button>
          </form>

          {showInviteSuccess && (
            <div className="p-3 rounded bg-emerald-950 border border-emerald-800 text-emerald-300 text-xs font-bold flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              <span>Seat invitation sent! User added to Pro Team workspace.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
