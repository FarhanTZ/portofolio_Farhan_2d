import React from 'react';
import { ZoneId } from '../types';
import { soundEffects } from '../utils/soundEffects';
import { X, Map as MapIcon, Navigation, Compass } from 'lucide-react';

interface MapModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeZone: ZoneId;
  onSelectZone: (zone: ZoneId) => void;
}

export const MapModal: React.FC<MapModalProps> = ({
  isOpen,
  onClose,
  activeZone,
  onSelectZone,
}) => {
  if (!isOpen) return null;

  const handleTeleport = (zone: ZoneId) => {
    soundEffects.teleport();
    onSelectZone(zone);
    onClose();
  };

  const zonesConfig: { id: ZoneId; name: string; subtitle: string; icon: string; desc: string; color: string }[] = [
    {
      id: 'LAB',
      name: 'ZONE 1: THE CODE LAB',
      subtitle: 'Project Gallery & Interactive Nodes',
      icon: 'terminal',
      desc: 'Explore live web builds, API architectures, mobile apps, and repository code nodes.',
      color: '#00dbe7',
    },
    {
      id: 'WORKSHOP',
      name: 'ZONE 2: THE SKILL WORKSHOP',
      subtitle: 'Pegboard Bento Grid & Engineering Stack',
      icon: 'construction',
      desc: 'Frontend engine, UI/UX canvas, backend architecture, and technology metrics.',
      color: '#ebb2ff',
    },
    {
      id: 'HISTORY',
      name: 'ZONE 3: HALL OF HISTORY',
      subtitle: 'Milestones & Academic Achievements',
      icon: 'history',
      desc: 'Career milestones, roles at Cyber_Corp, computer science degree, and hackathon wins.',
      color: '#00e639',
    },
    {
      id: 'LOUNGE',
      name: 'ZONE 4: THE LOUNGE',
      subtitle: 'Comms Link & Central Data Archive',
      icon: 'forum',
      desc: 'Leave a message, access recruiter resume archive, and social campfire links.',
      color: '#00f2ff',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="bg-[#0b1326] border-2 border-[#00dbe7] hard-shadow-primary max-w-2xl w-full flex flex-col overflow-hidden scanline-overlay">
        {/* Title Bar */}
        <div className="bg-[#171f33] px-6 py-3 border-b-2 border-[#00dbe7] flex justify-between items-center">
          <div className="flex items-center gap-2 font-display-lg text-lg text-[#00dbe7]">
            <Compass className="w-5 h-5 text-[#00f2ff] animate-spin" style={{ animationDuration: '10s' }} />
            <span>FAST_TRAVEL_MAP // ZONE_SELECTION</span>
          </div>
          <button
            onClick={() => {
              soundEffects.click();
              onClose();
            }}
            className="text-[#b9cacb] hover:text-[#ffb4ab] transition-colors p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Map Grid */}
        <div className="p-6 space-y-4 bg-[#060e20]">
          <p className="font-code-sm text-xs text-[#b9cacb] border-b border-[#3a494b] pb-2">
            SELECT A SECTOR ON THE RADAR MAP FOR INSTANT TELEPORTATION:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {zonesConfig.map((z) => {
              const isCurrent = activeZone === z.id;
              return (
                <button
                  key={z.id}
                  onClick={() => handleTeleport(z.id)}
                  className={`p-4 text-left border-2 transition-all relative group flex flex-col justify-between min-h-[140px] ${
                    isCurrent
                      ? 'bg-[#171f33] border-[#00f2ff] hard-shadow-primary scale-[1.02]'
                      : 'bg-[#131b2e] border-[#3a494b] hover:border-[#00dbe7] hover:bg-[#171f33]'
                  }`}
                >
                  {isCurrent && (
                    <span className="absolute top-2 right-2 font-code-sm text-[10px] bg-[#00f2ff] text-[#00363a] font-bold px-1.5 py-0.5">
                      CURRENT LOCATION
                    </span>
                  )}

                  <div>
                    <h3 className="font-headline-md text-sm text-[#e1fdff] mb-1 group-hover:text-[#00f2ff] transition-colors">
                      {z.name}
                    </h3>
                    <p className="font-code-sm text-xs text-[#ebb2ff] mb-2">{z.subtitle}</p>
                    <p className="font-body-md text-xs text-[#b9cacb] leading-tight">{z.desc}</p>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-[#3a494b] pt-2">
                    <span className="font-code-sm text-xs text-[#00e639]">TELEPORT [E]</span>
                    <Navigation className="w-4 h-4 text-[#00dbe7] group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[#171f33] px-6 py-3 border-t border-[#3a494b] flex justify-between items-center">
          <span className="font-code-sm text-xs text-[#849495]">GRID SYSTEM OK // LATENCY 2ms</span>
          <button
            onClick={() => {
              soundEffects.click();
              onClose();
            }}
            className="px-4 py-1.5 bg-[#2d3449] hover:bg-[#00dbe7] hover:text-[#0b1326] text-[#e1fdff] font-code-sm text-xs transition-colors"
          >
            CANCEL
          </button>
        </div>
      </div>
    </div>
  );
};
