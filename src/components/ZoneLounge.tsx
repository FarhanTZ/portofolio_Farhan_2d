import React, { useState, useEffect } from 'react';
import { LoungeMessage } from '../types';
import { soundEffects } from '../utils/soundEffects';
import { Terminal, Wifi, Mail, Flame, Code, Send, CheckCircle2, FileText, Sparkles } from 'lucide-react';
import cvPdf from '../assets/CV_Farhan_TP_Ramadhan_KeyProjects_First.pdf';

interface ZoneLoungeProps {
  messages: LoungeMessage[];
  onSendMessage: (msg: Omit<LoungeMessage, 'id' | 'timestamp'>) => void;
  onOpenRecruiterResume: () => void;
}

export const ZoneLounge: React.FC<ZoneLoungeProps> = ({
  messages,
  onSendMessage,
  onOpenRecruiterResume,
}) => {
  const [localTime, setLocalTime] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);

  // Real-time Local Clock
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setLocalTime(now.toLocaleTimeString('en-US', { hour12: false }));
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    soundEffects.messageSent();
    onSendMessage({
      senderName: name.trim(),
      email: email.trim(),
      company: company.trim() || 'Freelance / Direct',
      message: message.trim(),
    });

    setName('');
    setEmail('');
    setCompany('');
    setMessage('');
    setSentSuccess(true);
    setTimeout(() => setSentSuccess(false), 5000);
  };

  return (
    <div className="w-full min-h-screen pt-20 pb-28 px-4 md:px-margin-desktop max-w-[#1280px] mx-auto xl:ml-72 xl:w-[calc(100%-288px)] relative flex flex-col justify-center">
      {/* UI Overlay Panel (Zone 04 Info Card) */}
      <div className="w-full max-w-4xl mx-auto mb-10">
        <div className="bg-[#0b1326] border-2 border-[#00dbe7] drop-block-cyan scanline-overlay p-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-[#3a494b] pb-4 mb-4">
            <div>
              <h2 className="font-display-lg text-2xl md:text-3xl text-[#00dbe7] flex items-center gap-2">
                <Terminal className="w-6 h-6 text-[#00f2ff]" /> ZONE_04: THE LOUNGE
              </h2>
              <p className="font-code-sm text-xs text-[#b9cacb] mt-1">
                "Let's build something great together. Leave a message, grab my resume, or connect via socials."
              </p>
            </div>

            <div className="flex gap-4 font-code-sm text-xs">
              <div className="border-l-2 border-[#ebb2ff] pl-3">
                <div className="text-[#ebb2ff] text-[10px] uppercase">STATUS</div>
                <div className="text-[#e1fdff] font-bold flex items-center gap-1.5 mt-0.5">
                  <div className="w-2 h-2 rounded-full bg-[#00fd40] animate-pulse"></div>
                  ACCEPTING_CONNECTIONS
                </div>
              </div>

              <div className="border-l-2 border-[#ebb2ff] pl-3">
                <div className="text-[#ebb2ff] text-[10px] uppercase">LOCAL_TIME</div>
                <div className="text-[#00f2ff] font-bold mt-0.5">{localTime || '17:35:09'}</div>
              </div>
            </div>
          </div>

          {/* Abstract Isometric Lounge Area Canvas */}
          <div className="relative w-full aspect-video max-h-[420px] isometric-layer border-2 border-[#3a494b] bg-[#171f33] overflow-hidden my-6">
            {/* Floor Grid */}
            <div className="absolute inset-0 bg-[#171f33] border-2 border-[#3a494b] drop-block-cyan bg-[linear-gradient(to_right,#849495_1px,transparent_1px),linear-gradient(to_bottom,#849495_1px,transparent_1px)] bg-[size:40px_40px] opacity-25"></div>

            {/* Coffee Machine / Comms Link Node */}
            <div className="absolute top-[18%] left-[15%] w-44 md:w-56 h-52 bg-[#0b1326] border-2 border-[#ebb2ff] drop-block-secondary p-4 isometric-element group cursor-pointer flex flex-col justify-between">
              <div>
                <div className="h-6 border-b border-[#ebb2ff] flex justify-between items-center mb-2">
                  <span className="font-code-sm text-[11px] text-[#ebb2ff]">COMMS_LINK</span>
                  <Wifi className="w-3.5 h-3.5 text-[#ebb2ff] animate-pulse" />
                </div>
                <div className="font-headline-md text-sm md:text-base text-[#e1fdff] font-bold mb-1">Leave a Message</div>
                <div className="font-body-sm text-[#b9cacb] text-xs">Connect to network & send a prompt.</div>
              </div>
              <div className="bg-[#ebb2ff]/10 border border-[#ebb2ff] p-1.5 text-center font-code-sm text-[11px] text-[#ebb2ff]">
                DIRECT_INBOX_ONLINE
              </div>
            </div>

            {/* Resume / Lounge Sofa Area Node */}
            <div
              onClick={() => {
                soundEffects.achievement();
                onOpenRecruiterResume();
              }}
              className="absolute bottom-[18%] right-[15%] w-52 md:w-64 h-48 bg-[#222a3d] border-2 border-[#00dbe7] drop-block-cyan p-4 isometric-element group cursor-pointer flex flex-col justify-between hover:border-[#00f2ff]"
            >
              <div>
                <div className="font-headline-md text-sm md:text-base text-[#00dbe7] mb-1 font-bold flex items-center gap-2">
                  <FileText className="w-4 h-4" /> DATA_ARCHIVE
                </div>
                <p className="font-body-md text-[#b9cacb] text-xs">Access central data banks. Download technical specs and resume.</p>
              </div>
              <a
                href={cvPdf}
                download="CV_Farhan_TP_Ramadhan.pdf"
                target="_blank"
                rel="noreferrer"
                onClick={(e) => {
                  e.stopPropagation();
                  soundEffects.achievement();
                }}
                className="w-full py-1.5 border-2 border-[#00dbe7] bg-[#00dbe7]/10 text-[#00dbe7] group-hover:bg-[#00dbe7] group-hover:text-[#0b1326] font-code-sm text-xs font-bold transition-colors text-center block"
              >
                DOWNLOAD_CV.PDF
              </a>
            </div>

            {/* Central Pixel Campfire Social Node */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 isometric-element flex items-center justify-center z-20">
              <div className="relative w-full h-full flex flex-col items-center justify-center">
                <div className="w-20 h-8 border-2 border-[#00e639] drop-block-cyan rounded-full bg-[#2d3449] flex items-center justify-center">
                  <Flame className="w-5 h-5 text-[#00fd40] animate-bounce" />
                </div>
                <span className="font-code-sm text-[10px] text-[#00fd40] bg-[#0b1326] px-2 py-0.5 border border-[#00fd40] mt-1 font-bold">
                  SOCIAL_FIRE
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Interactive Form & Social Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto w-full mb-12">
        {/* Contact Form Module */}
        <div className="bg-[#171f33] border-2 border-[#ebb2ff] p-6 hard-shadow-secondary scanline-overlay">
          <div className="flex items-center gap-2 font-display-lg text-lg text-[#ebb2ff] mb-4 border-b border-[#3a494b] pb-2">
            <Mail className="w-5 h-5 text-[#ebb2ff]" />
            <span>COMMS_TERMINAL // LEAVE A MESSAGE</span>
          </div>

          {sentSuccess && (
            <div className="mb-4 p-3 bg-[#00fd40]/20 border border-[#00fd40] text-[#00fd40] font-code-sm text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> Message transmitted successfully! Thank you for connecting.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block font-code-sm text-xs text-[#b9cacb] mb-1">YOUR NAME *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. CyberRecruiter_01"
                className="w-full bg-[#0b1326] border border-[#3a494b] focus:border-[#ebb2ff] p-2.5 font-code-sm text-xs text-[#e1fdff] outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-code-sm text-xs text-[#b9cacb] mb-1">EMAIL ADDRESS *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full bg-[#0b1326] border border-[#3a494b] focus:border-[#ebb2ff] p-2.5 font-code-sm text-xs text-[#e1fdff] outline-none"
                />
              </div>

              <div>
                <label className="block font-code-sm text-xs text-[#b9cacb] mb-1">COMPANY / ORGANIZATION</label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Pixel Studio"
                  className="w-full bg-[#0b1326] border border-[#3a494b] focus:border-[#ebb2ff] p-2.5 font-code-sm text-xs text-[#e1fdff] outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-code-sm text-xs text-[#b9cacb] mb-1">TRANSMISSION MESSAGE *</label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Let's build something great together..."
                className="w-full bg-[#0b1326] border border-[#3a494b] focus:border-[#ebb2ff] p-2.5 font-code-sm text-xs text-[#e1fdff] outline-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#ebb2ff] text-[#520072] font-bold font-code-sm text-xs uppercase flex items-center justify-center gap-2 hover:bg-[#f8d8ff] transition-colors shadow-[2px_2px_0px_0px_rgba(235,178,255,0.8)]"
            >
              <span>TRANSMIT MESSAGE</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Social Links & Message Feed Module */}
        <div className="space-y-6">
          {/* Social Links */}
          <div className="bg-[#171f33] border-2 border-[#00dbe7] p-6 hard-shadow-primary">
            <h3 className="font-headline-md text-base text-[#00dbe7] uppercase mb-4 border-b border-[#3a494b] pb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#00f2ff]" /> DIRECT NETWORK CONNECTS
            </h3>

            <div className="grid grid-cols-2 gap-3 font-code-sm text-xs">
              <a
                href="https://github.com/FarhanTZ"
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-[#0b1326] border border-[#3a494b] hover:border-[#00dbe7] text-[#e1fdff] flex items-center justify-between transition-colors group"
              >
                <span>GITHUB</span>
                <span className="text-[#00dbe7] group-hover:translate-x-1 transition-transform">↗</span>
              </a>

              <a
                href="https://linkedin.com/in/farhan-triputra-ramadhan-a70b67332"
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-[#0b1326] border border-[#3a494b] hover:border-[#ebb2ff] text-[#e1fdff] flex items-center justify-between transition-colors group"
              >
                <span>LINKEDIN</span>
                <span className="text-[#ebb2ff] group-hover:translate-x-1 transition-transform">↗</span>
              </a>

              <a
                href="mailto:farhantriputra31@gmail.com"
                className="p-3 bg-[#0b1326] border border-[#3a494b] hover:border-[#00fd40] text-[#e1fdff] flex items-center justify-between transition-colors group"
              >
                <span>EMAIL</span>
                <span className="text-[#00fd40] group-hover:translate-x-1 transition-transform">↗</span>
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-[#0b1326] border border-[#3a494b] hover:border-[#00f2ff] text-[#e1fdff] flex items-center justify-between transition-colors group"
              >
                <span>TWITTER / X</span>
                <span className="text-[#00f2ff] group-hover:translate-x-1 transition-transform">↗</span>
              </a>
            </div>
          </div>

          {/* Sent Messages Feed */}
          <div className="bg-[#131b2e] border-2 border-[#3a494b] p-6">
            <h3 className="font-headline-md text-sm text-[#00fd40] uppercase mb-3 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#00fd40]" /> RECENT INBOX LOGS
            </h3>

            <div className="space-y-3 max-h-48 overflow-y-auto font-code-sm text-xs">
              {messages.map((m) => (
                <div key={m.id} className="p-3 bg-[#0b1326] border border-[#3a494b]">
                  <div className="flex justify-between items-center text-[#ebb2ff] mb-1">
                    <span className="font-bold">{m.senderName} ({m.company})</span>
                    <span className="text-[10px] text-[#849495]">{m.timestamp}</span>
                  </div>
                  <p className="text-[#b9cacb] line-clamp-2">{m.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
