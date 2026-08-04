import React from 'react';
import { AppSettings, ThemePreset } from '../../types';
import { Palette, Eye, Grid, Sparkles, Check, Sliders } from 'lucide-react';

interface AppearanceCustomizerProps {
  settings: AppSettings;
  onUpdateSettings: (newSettings: Partial<AppSettings>) => void;
}

export const AppearanceCustomizer: React.FC<AppearanceCustomizerProps> = ({
  settings,
  onUpdateSettings,
}) => {
  const themes: { id: ThemePreset; name: string; gradient: string; desc: string }[] = [
    {
      id: 'classic-dark',
      name: 'Valoplant Classic Dark',
      gradient: 'from-slate-950 via-slate-900 to-slate-950',
      desc: 'Original Valoplant dark theme with high contrast callouts.',
    },
    {
      id: 'valorant-crimson',
      name: 'Valorant Crimson Red',
      gradient: 'from-red-950 via-slate-950 to-slate-900',
      desc: 'Official VCT red aesthetic with glowing red borders.',
    },
    {
      id: 'radiant-gold',
      name: 'Radiant Gold Luxury',
      gradient: 'from-amber-950 via-stone-900 to-amber-900',
      desc: 'Radiant tier gold accents and warm neutral map canvases.',
    },
    {
      id: 'cyberpunk-neon',
      name: 'Cyberpunk Neon Split',
      gradient: 'from-purple-950 via-slate-950 to-cyan-950',
      desc: 'High voltage neon purple and cyan styling.',
    },
    {
      id: 'tactical-slate',
      name: 'Tactical Slate Minimal',
      gradient: 'from-zinc-900 via-slate-900 to-zinc-950',
      desc: 'Clean professional slate background with reduced visual noise.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 text-[#ECE8E1] font-sans">
      {/* Header */}
      <div className="pb-6 border-b border-[#313E4B] font-mono">
        <div className="flex items-center gap-2">
          <Palette className="w-6 h-6 text-[#FF4655]" />
          <h1 className="text-2xl font-extrabold uppercase tracking-tight text-[#ECE8E1]">Customize App Appearance</h1>
        </div>
        <p className="text-xs text-[#8B97A2] mt-1">
          Adjust themes, callout label visibility, tactical grid overlays, and line thickness to match your personal preference.
        </p>
      </div>

      {/* Theme Presets */}
      <div className="my-8 space-y-4 font-mono">
        <h3 className="font-extrabold text-xs text-[#ECE8E1] uppercase tracking-wider flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#FF4655]" />
          <span>Color Theme Presets</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {themes.map((t) => {
            const isSelected = settings.theme === t.id;
            return (
              <div
                key={t.id}
                onClick={() => onUpdateSettings({ theme: t.id })}
                className={`p-5 rounded border transition cursor-pointer flex flex-col justify-between gap-4 relative overflow-hidden ${
                  isSelected
                    ? 'border-[#FF4655] shadow bg-[#16202A]'
                    : 'border-[#313E4B] bg-[#16202A]/60 hover:border-[#8B97A2]'
                }`}
              >
                <div className="h-16 rounded bg-[#0F1923] border border-[#313E4B] flex items-center justify-center">
                  <span className="font-extrabold text-xs tracking-wider uppercase text-[#ECE8E1]">
                    {t.name}
                  </span>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-sm text-[#ECE8E1] uppercase">{t.name}</h4>
                    {isSelected && (
                      <div className="w-5 h-5 rounded bg-[#FF4655] text-white flex items-center justify-center text-xs">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-[#8B97A2] mt-1">{t.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Map Display & Canvas Controls */}
      <div className="bg-[#16202A] border border-[#313E4B] rounded p-6 shadow space-y-6 max-w-3xl font-mono">
        <h3 className="font-extrabold text-xs text-[#ECE8E1] uppercase tracking-wider flex items-center gap-2 pb-3 border-b border-[#313E4B]">
          <Sliders className="w-5 h-5 text-[#FF4655]" />
          <span>Tactical Map Display Preferences</span>
        </h3>

        <div className="space-y-5">
          {/* Callouts Toggle */}
          <div className="flex items-center justify-between">
            <div>
              <span className="font-bold text-xs uppercase text-[#ECE8E1]">Show Callout Labels on Map</span>
              <p className="text-xs text-[#8B97A2]">Display location text on map (Heaven, Wine, Hookah...)</p>
            </div>

            <button
              onClick={() => onUpdateSettings({ showCalloutLabels: !settings.showCalloutLabels })}
              className={`w-12 h-6 rounded-full transition p-1 flex items-center ${
                settings.showCalloutLabels ? 'bg-[#FF4655] justify-end' : 'bg-[#0F1923] justify-start border border-[#313E4B]'
              }`}
            >
              <div className="w-4 h-4 rounded-full bg-white shadow" />
            </button>
          </div>

          {/* Grid Overlay */}
          <div className="flex items-center justify-between pt-3 border-t border-[#313E4B]">
            <div>
              <span className="font-bold text-xs uppercase text-[#ECE8E1]">Grid Overlay Style</span>
              <p className="text-xs text-[#8B97A2]">Overlay tactical grid lines on map canvas</p>
            </div>

            <select
              value={settings.gridOverlay}
              onChange={(e: any) => onUpdateSettings({ gridOverlay: e.target.value })}
              className="bg-[#0F1923] border border-[#313E4B] rounded px-3 py-1.5 text-xs text-[#ECE8E1] focus:outline-none"
            >
              <option value="none">Disabled (Clean)</option>
              <option value="grid">Tactical Grid</option>
              <option value="hex">Dot Matrix</option>
            </select>
          </div>

          {/* Map Opacity */}
          <div className="flex items-center justify-between pt-3 border-t border-[#313E4B]">
            <div>
              <span className="font-bold text-xs uppercase text-[#ECE8E1]">Map Canvas Opacity</span>
              <p className="text-xs text-[#8B97A2]">Adjust background map brightness</p>
            </div>

            <input
              type="range"
              min={0.5}
              max={1}
              step={0.05}
              value={settings.mapOpacity}
              onChange={(e) => onUpdateSettings({ mapOpacity: Number(e.target.value) })}
              className="w-32 accent-[#FF4655]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
