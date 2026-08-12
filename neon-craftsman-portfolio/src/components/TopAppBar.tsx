import React from 'react';
import { ZoneId, GameMode } from '../types';
import { soundEffects, toggleSound, isSoundEnabled } from '../utils/soundEffects';
import { Volume2, VolumeX, Map } from 'lucide-react';

interface TopAppBarProps {
  activeZone: ZoneId;
  onSelectZone: (zone: ZoneId) => void;
  gameMode: GameMode;
  onToggleGameMode: () => void;
  onOpenMap: () => void;
}

export const TopAppBar: React.FC<TopAppBarProps> = ({
  activeZone,
  onSelectZone,
  gameMode,
  onToggleGameMode,
  onOpenMap,
}) => {
  const [muted, setMuted] = React.useState(!isSoundEnabled());

  const handleZoneClick = (zone: ZoneId) => {
    soundEffects.interact();
    onSelectZone(zone);
  };

  const handleSoundToggle = () => {
    const newState = toggleSound();
    setMuted(!newState);
  };

  return (
    <header className="fixed top-0 w-full z-50 flex justify-between items-center px-4 md:px-margin-desktop h-16 bg-[#0b1326]/85 backdrop-blur-md border-b-2 border-[#e1fdff] shadow-[4px_4px_0px_0px_rgba(0,219,231,1)]">
      {/* Brand Title */}
      <button
        onClick={() => handleZoneClick('LAB')}
        className="font-display-lg text-xl md:text-display-lg text-[#e1fdff] uppercase italic tracking-tighter hover:text-[#00f2ff] transition-colors text-left flex items-center gap-2 group"
      >
        <span className="inline-block w-3 h-3 bg-[#00dbe7] group-hover:scale-125 transition-transform"></span>
        NEON_CRAFTSMAN_V1.0
      </button>

      {/* Navigation Tabs */}
      <nav className="hidden md:flex space-x-8 items-center">
        {(['LAB', 'WORKSHOP', 'HISTORY', 'LOUNGE'] as ZoneId[]).map((zone) => {
          const isActive = activeZone === zone;
          return (
            <button
              key={zone}
              onClick={() => handleZoneClick(zone)}
              className={`font-label-md text-label-md transition-all flex flex-col items-center group relative py-1 ${
                isActive
                  ? 'text-[#e1fdff] font-bold border-b-2 border-[#e1fdff]'
                  : 'text-[#b9cacb] hover:text-[#00f2ff] hover:translate-y-[1px]'
              }`}
            >
              <span className="transition-transform group-active:translate-x-[1px] group-active:translate-y-[1px]">
                {zone}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Right Toolbar Controls */}
      <div className="flex items-center space-x-2 md:space-x-4">
        {/* Mute Audio Toggle */}
        <button
          onClick={handleSoundToggle}
          title={muted ? 'Unmute Sound Effects' : 'Mute Sound Effects'}
          className="p-1.5 text-[#e1fdff] border border-[#3a494b] hover:border-[#00dbe7] bg-[#171f33] hover:bg-[#2d3449] transition-colors"
        >
          {muted ? <VolumeX className="w-4 h-4 text-[#ffb4ab]" /> : <Volume2 className="w-4 h-4 text-[#00fd40]" />}
        </button>

        {/* Game Mode / Standard Toggle */}
        <div className="flex items-center gap-1 border-2 border-[#e1fdff] p-0.5 bg-[#0b1326] hard-shadow-primary">
          <button
            onClick={() => {
              soundEffects.click();
              onToggleGameMode();
            }}
            className={`px-2.5 py-1 font-label-md text-xs md:text-label-md transition-all ${
              gameMode === 'GAME_MODE'
                ? 'bg-[#e1fdff] text-[#00363a] font-bold'
                : 'text-[#e1fdff] hover:bg-[#171f33]'
            }`}
          >
            GAME MODE
          </button>
          <button
            onClick={() => {
              soundEffects.click();
              if (gameMode !== 'STANDARD') onToggleGameMode();
            }}
            className={`px-2.5 py-1 font-label-md text-xs md:text-label-md transition-all ${
              gameMode === 'STANDARD'
                ? 'bg-[#2d3449] text-[#e1fdff] font-bold'
                : 'text-[#b9cacb] hover:text-[#e1fdff]'
            }`}
          >
            STANDARD
          </button>
        </div>

        {/* Fast Travel Map Button */}
        <button
          onClick={() => {
            soundEffects.teleport();
            onOpenMap();
          }}
          title="Open Zone Map Teleport"
          className="text-[#e1fdff] hover:text-[#00f2ff] p-1.5 border border-[#00dbe7] bg-[#171f33] hover:bg-[#00dbe7] hover:text-[#0b1326] transition-all flex items-center gap-1 active:translate-x-0.5 active:translate-y-0.5"
        >
          <Map className="w-4 h-4" />
          <span className="hidden sm:inline font-code-sm text-xs">MAP</span>
        </button>
      </div>
    </header>
  );
};
