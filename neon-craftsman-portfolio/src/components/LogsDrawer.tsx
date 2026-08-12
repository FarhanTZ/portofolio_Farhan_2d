import React from 'react';
import { soundEffects } from '../utils/soundEffects';
import { X, Terminal, Activity, CheckCircle2 } from 'lucide-react';

interface LogsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LogsDrawer: React.FC<LogsDrawerProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const logs = [
    { time: '17:35:09', level: 'SYS', text: 'Kernel booting NEON_CRAFTSMAN_V1.0...' },
    { time: '17:35:10', level: 'OK', text: 'WebGL and CSS Scanline Pipeline initialized.' },
    { time: '17:35:11', level: 'OK', text: 'Web Audio API Retro Synthesizer active.' },
    { time: '17:35:12', level: 'INFO', text: 'Loaded 4 Project Nodes into Zone 1 Code Lab.' },
    { time: '17:35:14', level: 'INFO', text: 'Loaded 7 Skill Modules into Zone 2 Skill Workshop.' },
    { time: '17:35:15', level: 'OK', text: 'Verified Hall of History Milestones.' },
    { time: '17:35:16', level: 'INFO', text: 'Zone 4 Lounge Comms Link ready for incoming user transmissions.' },
    { time: '17:35:18', level: 'EXEC', text: 'Player_01 avatar stats synced (LOC: 124K, COFFEE: 892, EXP: 99).' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="bg-[#0b1326] border-2 border-[#00fd40] hard-shadow-primary max-w-xl w-full max-h-[80vh] flex flex-col overflow-hidden scanline-overlay">
        {/* Title Bar */}
        <div className="bg-[#171f33] px-6 py-3 border-b-2 border-[#00fd40] flex justify-between items-center">
          <div className="flex items-center gap-2 font-display-lg text-lg text-[#00fd40]">
            <Activity className="w-5 h-5 text-[#00fd40]" />
            <span>SYSTEM_LOGS // EVENT_STREAM</span>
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

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-3 font-code-sm text-xs bg-[#060e20] text-[#e4ffdb]">
          {logs.map((log, idx) => (
            <div key={idx} className="flex items-start gap-2 border-b border-[#3a494b]/40 pb-2">
              <span className="text-[#849495] font-mono shrink-0">[{log.time}]</span>
              <span
                className={`font-bold shrink-0 ${
                  log.level === 'OK'
                    ? 'text-[#00fd40]'
                    : log.level === 'SYS'
                    ? 'text-[#00f2ff]'
                    : 'text-[#ebb2ff]'
                }`}
              >
                [{log.level}]
              </span>
              <span className="text-[#dae2fd]">{log.text}</span>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="bg-[#171f33] px-6 py-3 border-t border-[#3a494b] flex justify-between items-center">
          <span className="font-code-sm text-xs text-[#00fd40] flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" /> SYSTEM HEALTH: 100% OPERATIONAL
          </span>
          <button
            onClick={() => {
              soundEffects.click();
              onClose();
            }}
            className="px-4 py-1.5 bg-[#2d3449] hover:bg-[#00fd40] hover:text-[#0b1326] text-[#e1fdff] font-code-sm text-xs transition-colors"
          >
            DISMISS
          </button>
        </div>
      </div>
    </div>
  );
};
