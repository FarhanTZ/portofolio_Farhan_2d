import React, { useState } from 'react';
import { SKILLS_DATA } from '../data/portfolioData';
import { SkillTool } from '../types';
import { soundEffects } from '../utils/soundEffects';
import { Terminal, Construction, Cpu, Database, Layout, Code2, Sparkles, CheckCircle2 } from 'lucide-react';

export const ZoneWorkshop: React.FC = () => {
  const [selectedSkill, setSelectedSkill] = useState<SkillTool | null>(SKILLS_DATA[0] || null);

  const frontendSkills = SKILLS_DATA.filter((s) => s.type === 'FRONTEND');
  const designSkills = SKILLS_DATA.filter((s) => s.type === 'DESIGN');
  const backendSkills = SKILLS_DATA.filter((s) => s.type === 'BACKEND');

  return (
    <div className="w-full min-h-screen pt-20 pb-28 px-4 md:px-margin-desktop max-w-[#1280px] mx-auto xl:ml-72 xl:w-[calc(100%-288px)]">
      {/* Header Section */}
      <header className="mb-10 border-l-4 border-[#00dbe7] pl-6 py-2">
        <h1 className="font-display-lg text-3xl md:text-display-lg text-[#e1fdff] uppercase tracking-tight mb-3 drop-shadow-[2px_2px_0px_rgba(0,219,231,0.5)]">
          Zone 2: The Skill Workshop
        </h1>
        <p className="font-body-lg text-sm md:text-base text-[#b9cacb] max-w-2xl border-l-2 border-[#3a494b] pl-4">
          My primary toolset for craft and engineering: Frontend frameworks, backend architecture, database systems, and UI/UX design tools.
        </p>
      </header>

      {/* Main Pegboard Bento Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Frontend Tools (Col-span 2) */}
        <section className="col-span-1 lg:col-span-2 bg-[#171f33] border-2 border-[#00dbe7] p-6 isometric-drop relative overflow-hidden group">
          <div className="absolute inset-0 scanlines opacity-50 pointer-events-none z-10"></div>

          <div className="flex justify-between items-start mb-6 border-b-2 border-[#222a3d] pb-4 relative z-20">
            <h3 className="font-headline-md text-xl text-[#00dbe7] uppercase flex items-center gap-2">
              <Terminal className="w-5 h-5 text-[#00f2ff]" />
              Frontend Engine
            </h3>
            <span className="font-code-sm text-xs text-[#e4ffdb] border border-[#00e639] px-2 py-1 bg-[#00e639]/10 font-bold">
              SYS.ONLINE
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-20">
            {frontendSkills.map((tool) => (
              <div
                key={tool.id}
                onClick={() => {
                  soundEffects.click();
                  setSelectedSkill(tool);
                }}
                className={`bg-[#0b1326] p-4 border transition-all cursor-pointer group/tool relative ${
                  selectedSkill?.id === tool.id
                    ? 'border-[#00dbe7] bg-[#131b2e] ring-1 ring-[#00dbe7]'
                    : 'border-[#3a494b] hover:border-[#00dbe7]'
                }`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-[#222a3d] border border-[#00dbe7] flex items-center justify-center text-[#00dbe7]">
                    <Code2 className="w-5 h-5 text-[#00f2ff]" />
                  </div>
                  <div>
                    <h4 className="font-label-md text-sm text-[#dae2fd] font-bold uppercase">{tool.name}</h4>
                    <p className="font-code-sm text-xs text-[#b9cacb]">{tool.subtitle}</p>
                  </div>
                </div>

                {/* Segmented Progress Bar */}
                <div className="h-4 w-full flex border border-[#222a3d] gap-0.5 bg-[#171f33] p-0.5">
                  {Array.from({ length: 10 }).map((_, idx) => {
                    const filledLimit = Math.round(tool.proficiencyPercent / 10);
                    const isFilled = idx < filledLimit;
                    return (
                      <div
                        key={idx}
                        className={`flex-1 transition-colors ${
                          isFilled ? 'bg-[#74f5ff]' : 'bg-[#171f33]'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* UI/UX Canvas (Vertical Column) */}
        <section className="col-span-1 bg-[#171f33] border-2 border-[#ebb2ff] p-6 isometric-drop-alt relative overflow-hidden group">
          <div className="absolute inset-0 scanlines opacity-50 pointer-events-none z-10"></div>

          <div className="flex justify-between items-start mb-6 border-b-2 border-[#222a3d] pb-4 relative z-20">
            <h3 className="font-headline-md text-xl text-[#ebb2ff] uppercase flex items-center gap-2">
              <Layout className="w-5 h-5 text-[#ebb2ff]" />
              UI/UX Canvas
            </h3>
          </div>

          <div className="space-y-4 relative z-20">
            {designSkills.map((tool) => (
              <div
                key={tool.id}
                onClick={() => {
                  soundEffects.click();
                  setSelectedSkill(tool);
                }}
                className={`bg-[#0b1326] p-3 border transition-colors flex items-center justify-between cursor-pointer ${
                  selectedSkill?.id === tool.id
                    ? 'border-[#ebb2ff] bg-[#131b2e]'
                    : 'border-[#3a494b] hover:border-[#ebb2ff]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Construction className="w-5 h-5 text-[#ebb2ff]" />
                  <div>
                    <span className="font-label-md text-sm text-[#dae2fd] font-bold uppercase block">{tool.name}</span>
                    <span className="font-code-sm text-[11px] text-[#b9cacb]">{tool.subtitle}</span>
                  </div>
                </div>
                <span className="font-code-sm text-xs text-[#ebb2ff] font-bold bg-[#ebb2ff]/10 px-2 py-0.5 border border-[#ebb2ff]">
                  {tool.levelText}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Backend Architecture (Full Width Column) */}
        <section className="col-span-1 lg:col-span-3 bg-[#171f33] border-2 border-[#00e639] p-6 shadow-[4px_4px_0px_0px_rgba(0,230,57,1)] relative overflow-hidden">
          <div className="absolute inset-0 scanlines opacity-30 pointer-events-none z-10"></div>

          <div className="flex justify-between items-start mb-6 border-b-2 border-[#222a3d] pb-4 relative z-20">
            <h3 className="font-headline-md text-xl text-[#00e639] uppercase flex items-center gap-2">
              <Cpu className="w-5 h-5 text-[#00e639]" />
              Backend Architecture
            </h3>
            <div className="flex gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-[#00e639] animate-pulse"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-[#00e639] animate-pulse" style={{ animationDelay: '200ms' }}></div>
              <div className="w-2.5 h-2.5 rounded-full bg-[#00e639] animate-pulse" style={{ animationDelay: '400ms' }}></div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-20">
            {backendSkills.map((tool) => (
              <div
                key={tool.id}
                onClick={() => {
                  soundEffects.click();
                  setSelectedSkill(tool);
                }}
                className={`border p-4 bg-[#0b1326]/80 backdrop-blur hover:bg-[#0b1326] transition-colors cursor-pointer ${
                  selectedSkill?.id === tool.id
                    ? 'border-[#00e639] bg-[#131b2e]'
                    : 'border-[#00e639]/40 hover:border-[#00e639]'
                }`}
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="font-label-md text-sm text-[#dae2fd] font-bold uppercase">{tool.name}</span>
                  <Database className="w-4 h-4 text-[#00e639]" />
                </div>
                <div className="text-right font-code-sm text-xs text-[#00e639] mb-1 font-bold">
                  {tool.levelText}
                </div>
                <div className="w-full bg-[#222a3d] h-2 border border-[#3a494b]">
                  <div
                    className="bg-[#00e639] h-full transition-all duration-500"
                    style={{ width: `${tool.proficiencyPercent}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Skill Detail Inspector Panel */}
      {selectedSkill && (
        <div className="bg-[#131b2e] border-2 border-[#00dbe7] p-6 hard-shadow-primary scanline-overlay">
          <div className="flex justify-between items-center border-b border-[#3a494b] pb-3 mb-4">
            <div className="flex items-center gap-2 font-code-sm text-xs text-[#00f2ff]">
              <Sparkles className="w-4 h-4 text-[#00f2ff]" />
              <span>SKILL_INSPECTOR // {selectedSkill.name}</span>
            </div>
            <span className="font-code-sm text-xs text-[#00fd40] font-bold border border-[#00fd40] px-2 py-0.5">
              PROFIENCY: {selectedSkill.proficiencyPercent}%
            </span>
          </div>

          <p className="font-body-md text-sm text-[#dae2fd] mb-4 leading-relaxed">
            {selectedSkill.description}
          </p>

          <div className="border-t border-[#3a494b] pt-3">
            <span className="font-code-sm text-xs text-[#ebb2ff] uppercase block mb-2 font-bold">
              Key Application Implementations:
            </span>
            <div className="flex flex-wrap gap-2">
              {selectedSkill.keyProjects.map((p, idx) => (
                <div key={idx} className="flex items-center gap-1.5 bg-[#0b1326] px-3 py-1 border border-[#3a494b] font-code-sm text-xs text-[#e1fdff]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#00fd40]" />
                  <span>{p}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
