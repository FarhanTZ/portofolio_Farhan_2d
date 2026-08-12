import React, { useState, useRef, useEffect } from 'react';
import { ZoneId } from '../types';
import { soundEffects } from '../utils/soundEffects';
import { X, Terminal as TerminalIcon, Send, CornerDownLeft } from 'lucide-react';

interface TerminalDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectZone: (zone: ZoneId) => void;
  onDrinkCoffee: () => void;
}

interface CommandOutput {
  id: string;
  command: string;
  text: string;
  type?: 'INFO' | 'SUCCESS' | 'ERROR' | 'SYS';
}

export const TerminalDrawer: React.FC<TerminalDrawerProps> = ({
  isOpen,
  onClose,
  onSelectZone,
  onDrinkCoffee,
}) => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<CommandOutput[]>([
    {
      id: 'init-1',
      command: 'system.init',
      text: 'NEON_CRAFTSMAN_CLI v1.0.4 initialized. Type "help" to view all available commands.',
      type: 'SYS'
    }
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const handleCommand = (cmdStr: string) => {
    const raw = cmdStr.trim();
    if (!raw) return;

    soundEffects.terminal();
    const clean = raw.toLowerCase();
    const args = clean.split(' ');
    const primary = args[0];

    let outputText = '';
    let outputType: 'INFO' | 'SUCCESS' | 'ERROR' | 'SYS' = 'INFO';

    if (primary === 'help') {
      outputText = `AVAILABLE COMMANDS:
  help                    - Display this manual
  whoami                  - Print developer persona profile
  projects / ls projects  - List all interactive project builds
  skills / ls skills      - List core engineering toolsets
  zone <lab|workshop|history|lounge> - Fast travel to zone
  coffee                  - Increment coffee counter (+1)
  contact                 - View email & social links
  matrix                  - Toggle digital matrix visual feedback
  clear                   - Clear command buffer history`;
    } else if (primary === 'whoami') {
      outputText = `FARHAN TRIPUTRA RAMADHAN
Role: Full-Stack Developer & UI/UX Craftsman
Status: ACTIVE // Accepting opportunities
Focus: Distributed APIs, React/Next.js, Tailwind, WebGL, AI Agents`;
    } else if (primary === 'projects' || (primary === 'ls' && args[1] === 'projects')) {
      outputText = `[PROJECT GALLERY]
  PRJ_01: E-Commerce High-Throughput API (Node.js, Postgres, Redis)
  PRJ_02: Cyberpunk Mobile UI Framework (React Native, Reanimated)
  PRJ_03: Real-time Data Visualization Engine (WebGL, Three.js)
  PRJ_04: AI Multi-Agent Task Synthesizer (Gemini API, Express)`;
    } else if (primary === 'skills' || (primary === 'ls' && args[1] === 'skills')) {
      outputText = `[SKILL WORKSHOP]
  - React / Next.js [90%]
  - Tailwind CSS [80%]
  - Node.js & Express [85%]
  - PostgreSQL [90%]
  - AWS Cloud [75%]
  - Figma & UI/UX Design [LVL 85]`;
    } else if (primary === 'zone') {
      const target = args[1]?.toUpperCase() as ZoneId;
      if (['LAB', 'WORKSHOP', 'HISTORY', 'LOUNGE'].includes(target)) {
        onSelectZone(target);
        outputText = `Teleporting to ZONE: ${target}... Success!`;
        outputType = 'SUCCESS';
      } else {
        outputText = `Unknown zone "${args[1]}". Valid zones: lab, workshop, history, lounge`;
        outputType = 'ERROR';
      }
    } else if (primary === 'coffee') {
      onDrinkCoffee();
      outputText = `Coffee consumed! ☕ Dev energy restored. (+1 Coffee Count)`;
      outputType = 'SUCCESS';
    } else if (primary === 'contact' || primary === 'lounge') {
      onSelectZone('LOUNGE');
      outputText = `Navigating to Lounge. Contact: farhantriputra31@gmail.com`;
      outputType = 'SUCCESS';
    } else if (primary === 'clear') {
      setHistory([]);
      setInputVal('');
      return;
    } else if (primary === 'sudo') {
      outputText = `Permission denied: User 'PLAYER_01' is already superuser!`;
      outputType = 'ERROR';
    } else if (primary === 'matrix') {
      outputText = `Matrix mode activated! Wake up, Neo... 🟢`;
      outputType = 'SUCCESS';
    } else {
      outputText = `Command not recognized: "${raw}". Type "help" for a list of available commands.`;
      outputType = 'ERROR';
    }

    setHistory((prev) => [
      ...prev,
      { id: String(Date.now()), command: raw, text: outputText, type: outputType }
    ]);
    setInputVal('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 md:p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#0b1326] border-t-2 md:border-2 border-[#00e639] hard-shadow-primary w-full max-w-4xl h-[70vh] flex flex-col overflow-hidden scanline-overlay">
        {/* Title Bar */}
        <div className="bg-[#171f33] px-4 py-2.5 border-b border-[#00e639] flex justify-between items-center">
          <div className="flex items-center gap-2 font-code-sm text-xs text-[#00e639]">
            <TerminalIcon className="w-4 h-4 text-[#00e639]" />
            <span>TERMINAL_CLI // PLAYER_01@NEON_CRAFTSMAN:~</span>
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

        {/* Console Log Area */}
        <div className="p-4 flex-1 overflow-y-auto space-y-3 font-code-sm text-xs md:text-sm bg-[#060e20] text-[#e4ffdb]">
          {history.map((item) => (
            <div key={item.id} className="space-y-1">
              <div className="flex items-center gap-2 text-[#00f2ff]">
                <span className="text-[#00e639]">&gt;</span>
                <span className="font-bold">{item.command}</span>
              </div>
              <pre
                className={`whitespace-pre-wrap pl-4 font-code-sm ${
                  item.type === 'ERROR'
                    ? 'text-[#ffb4ab]'
                    : item.type === 'SUCCESS'
                    ? 'text-[#00fd40]'
                    : 'text-[#b9cacb]'
                }`}
              >
                {item.text}
              </pre>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleCommand(inputVal);
          }}
          className="bg-[#131b2e] p-3 border-t border-[#3a494b] flex items-center gap-2"
        >
          <span className="font-code-sm text-xs text-[#00e639] pl-1">&gt;</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Type command here (e.g. 'help', 'projects', 'zone lounge')..."
            className="flex-1 bg-transparent border-none outline-none font-code-sm text-xs md:text-sm text-[#e1fdff] placeholder-[#3a494b]"
          />
          <button
            type="submit"
            className="px-3 py-1 bg-[#00e639] text-[#003907] font-bold text-xs font-code-sm flex items-center gap-1 hover:bg-[#72ff70] transition-colors"
          >
            <span>RUN</span>
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
};
