import React, { useState } from 'react';
import { HISTORY_DATA } from '../data/portfolioData';
import { HistoryMilestone } from '../types';
import { soundEffects } from '../utils/soundEffects';
import { Terminal, School, Lock, Trophy, Calendar, CheckCircle2, Award } from 'lucide-react';

export const ZoneHistory: React.FC = () => {
  const [selectedMilestone, setSelectedMilestone] = useState<HistoryMilestone | null>(
    HISTORY_DATA[0] || null
  );

  return (
    <div className="w-full min-h-screen pt-20 pb-28 px-4 md:px-margin-desktop max-w-[#1280px] mx-auto xl:ml-72 xl:w-[calc(100%-288px)]">
      {/* Header Section */}
      <div className="mb-10 border-l-4 border-[#00dbe7] pl-6">
        <h1 className="font-display-lg text-3xl md:text-display-lg text-[#00dbe7] uppercase tracking-tighter mb-3 glitch-hover cursor-default">
          ZONE 3: HALL OF HISTORY
        </h1>
        <p className="font-body-lg text-sm md:text-base text-[#b9cacb] max-w-2xl bg-[#131b2e] p-4 border-2 border-[#3a494b] hard-shadow-primary">
          Milestones, roles, and academic achievements that shaped my engineering mindset.
        </p>
      </div>

      {/* Corridor Window Container */}
      <div className="relative w-full max-w-5xl mx-auto overflow-hidden bg-[#171f33] py-12 border-2 border-[#ebb2ff] hard-shadow-secondary scanline-overlay">
        {/* Terminal Header Bar */}
        <div className="absolute top-0 left-0 w-full h-8 bg-[#31394d] border-b-2 border-[#ebb2ff] flex items-center px-4 space-x-2 z-20">
          <div className="w-3 h-3 rounded-full bg-[#ffb4ab]"></div>
          <div className="w-3 h-3 rounded-full bg-[#00fd40]"></div>
          <div className="w-3 h-3 rounded-full bg-[#00f2ff]"></div>
          <span className="ml-4 font-code-sm text-xs text-[#b9cacb]">/history_logs.exe</span>
        </div>

        {/* Timeline Corridor Cards */}
        <div className="mt-6 flex flex-col md:flex-row gap-6 overflow-x-auto pb-6 px-6 snap-x z-10 relative">
          {HISTORY_DATA.map((item) => {
            const isSelected = selectedMilestone?.id === item.id;
            const isLocked = item.isLocked;

            return (
              <div
                key={item.id}
                onClick={() => {
                  soundEffects.interact();
                  setSelectedMilestone(item);
                }}
                className={`min-w-[290px] max-w-[340px] flex-shrink-0 snap-center relative group cursor-pointer transition-all duration-300 ${
                  isLocked ? 'opacity-65 hover:opacity-100' : ''
                }`}
              >
                <div className="bg-[#0b1326] border-2 border-[#00dbe7] p-5 hard-shadow-primary group-hover:-translate-y-2 group-hover:-translate-x-1 group-hover:shadow-[8px_8px_0px_0px_rgba(0,219,231,1)] transition-all">
                  {/* Card Header */}
                  <div className="text-[#ebb2ff] font-code-sm text-xs mb-2 border-b border-[#ebb2ff]/30 pb-2 flex justify-between items-center">
                    <span>{item.code}</span>
                    {item.icon === 'terminal' && <Terminal className="w-4 h-4 text-[#ebb2ff]" />}
                    {item.icon === 'school' && <School className="w-4 h-4 text-[#00f2ff]" />}
                    {item.icon === 'trophy' && <Trophy className="w-4 h-4 text-[#00fd40]" />}
                    {item.icon === 'lock' && <Lock className="w-4 h-4 text-[#849495]" />}
                  </div>

                  <h3 className="font-headline-md text-xl text-[#e1fdff] mb-1">{item.title}</h3>
                  <h4 className="font-label-md text-xs text-[#b9cacb] mb-3">{item.subtitle}</h4>

                  {/* Image Thumbnail */}
                  {item.imageUrl ? (
                    <div className="h-32 mb-4 bg-[#2d3449] border border-[#3a494b] relative overflow-hidden group-hover:border-[#00dbe7] transition-colors">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-full object-cover opacity-85 mix-blend-luminosity group-hover:mix-blend-normal transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-[#00dbe7]/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>
                  ) : isLocked ? (
                    <div className="h-32 mb-4 bg-[#131b2e] border-2 border-dashed border-[#3a494b] flex flex-col items-center justify-center p-4 text-center">
                      <Lock className="w-8 h-8 text-[#849495] mb-2" />
                      <span className="font-code-sm text-[11px] text-[#849495]">ENCRYPTED DATA MODULE</span>
                    </div>
                  ) : (
                    <div className="h-32 mb-4 bg-[#131b2e] border border-[#00fd40] flex flex-col items-center justify-center p-4 text-center">
                      <Award className="w-8 h-8 text-[#00fd40] mb-2 animate-bounce" />
                      <span className="font-code-sm text-xs text-[#00fd40] font-bold">1ST PLACE CHAMPION</span>
                    </div>
                  )}

                  <p className="font-body-md text-xs text-[#b9cacb] mb-4 leading-relaxed line-clamp-3">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-code-sm text-[11px] px-2 py-0.5 border border-[#00e639] text-[#00e639] bg-[#00e639]/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Expanded Milestone Inspector */}
      {selectedMilestone && (
        <div className="mt-8 bg-[#131b2e] border-2 border-[#00e639] p-6 hard-shadow-primary text-[#dae2fd] scanline-overlay">
          <div className="flex justify-between items-center border-b border-[#3a494b] pb-3 mb-4">
            <div>
              <span className="font-code-sm text-xs text-[#00e639]">{selectedMilestone.code}</span>
              <h2 className="font-display-lg text-2xl text-[#e1fdff]">{selectedMilestone.title}</h2>
              <p className="font-code-sm text-xs text-[#ebb2ff]">{selectedMilestone.subtitle} // {selectedMilestone.period}</p>
            </div>
            <span className="font-code-sm text-xs text-[#00fd40] border border-[#00fd40] px-3 py-1 bg-[#00fd40]/10 font-bold">
              VERIFIED RECORD
            </span>
          </div>

          <div className="space-y-3">
            <h4 className="font-headline-md text-sm text-[#00f2ff] uppercase">Milestone Highlights & Achievements</h4>
            <div className="space-y-2">
              {selectedMilestone.details.map((detail, idx) => (
                <div key={idx} className="flex items-start gap-2 text-sm text-[#b9cacb] font-body-md">
                  <CheckCircle2 className="w-4 h-4 text-[#00fd40] shrink-0 mt-0.5" />
                  <span>{detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
