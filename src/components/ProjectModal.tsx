import React, { useState } from 'react';
import { ProjectItem } from '../types';
import { soundEffects } from '../utils/soundEffects';
import { X, ExternalLink, Terminal, CheckCircle2, Monitor, Code } from 'lucide-react';

const GithubIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'PREVIEW' | 'ARCHITECTURE'>('OVERVIEW');

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="bg-[#171f33] border-2 border-[#00dbe7] hard-shadow-primary max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden scanline-overlay">
        {/* Terminal Window Header */}
        <div className="bg-[#0b1326] px-4 py-2.5 border-b-2 border-[#00dbe7] flex justify-between items-center">
          <div className="flex items-center gap-2 font-code-sm text-xs text-[#00dbe7]">
            <Terminal className="w-4 h-4 text-[#00f2ff]" />
            <span>PROJECT_VIEWER // {project.nodeCode}.exe</span>
          </div>
          <button
            onClick={() => {
              soundEffects.click();
              onClose();
            }}
            className="text-[#b9cacb] hover:text-[#ffb4ab] p-1 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex border-b border-[#3a494b] bg-[#131b2e] px-4 pt-2 gap-2">
          <button
            onClick={() => {
              soundEffects.click();
              setActiveTab('OVERVIEW');
            }}
            className={`px-4 py-1.5 font-label-md text-xs transition-all flex items-center gap-1.5 ${
              activeTab === 'OVERVIEW'
                ? 'bg-[#00dbe7] text-[#0b1326] font-bold'
                : 'text-[#b9cacb] hover:text-[#e1fdff]'
            }`}
          >
            <Code className="w-3.5 h-3.5" />
            OVERVIEW
          </button>
          <button
            onClick={() => {
              soundEffects.click();
              setActiveTab('PREVIEW');
            }}
            className={`px-4 py-1.5 font-label-md text-xs transition-all flex items-center gap-1.5 ${
              activeTab === 'PREVIEW'
                ? 'bg-[#00dbe7] text-[#0b1326] font-bold'
                : 'text-[#b9cacb] hover:text-[#e1fdff]'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            LIVE SIMULATION
          </button>
        </div>

        {/* Modal Content Scroll Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-[#dae2fd]">
          {activeTab === 'OVERVIEW' && (
            <>
              {/* Header Info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#3a494b] pb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-code-sm text-xs px-2 py-0.5 bg-[#00f2ff]/20 text-[#00f2ff] border border-[#00f2ff]">
                      {project.nodeCode}
                    </span>
                    <span className="font-code-sm text-xs px-2 py-0.5 bg-[#ebb2ff]/20 text-[#ebb2ff] border border-[#ebb2ff]">
                      {project.category}
                    </span>
                  </div>
                  <h2 className="font-display-lg text-2xl text-[#e1fdff]">{project.title}</h2>
                </div>

                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1.5 bg-[#0b1326] border border-[#00dbe7] text-[#00dbe7] hover:bg-[#00dbe7] hover:text-[#0b1326] transition-colors font-code-sm text-xs flex items-center gap-1.5"
                    >
                      <GithubIcon className="w-4 h-4" /> REPO
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1.5 bg-[#00f2ff] text-[#00363a] font-bold border border-[#00f2ff] hover:bg-[#e1fdff] transition-colors font-code-sm text-xs flex items-center gap-1.5"
                    >
                      <ExternalLink className="w-4 h-4" /> DEMO
                    </a>
                  )}
                </div>
              </div>

              {/* Banner Image */}
              <div className="relative h-48 border border-[#3a494b] overflow-hidden group">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171f33] via-transparent to-transparent"></div>
                <div className="absolute bottom-3 left-3 bg-[#0b1326]/90 border border-[#00dbe7] px-3 py-1 font-code-sm text-xs text-[#00fd40]">
                  {project.metrics}
                </div>
              </div>

              {/* Detailed Overview */}
              <div>
                <h3 className="font-headline-md text-sm text-[#ebb2ff] mb-2 uppercase tracking-wide">
                  Architectural Summary
                </h3>
                <p className="font-body-md text-sm text-[#b9cacb] leading-relaxed">
                  {project.fullOverview}
                </p>
              </div>

              {/* Tech Stack Chips */}
              <div>
                <h3 className="font-headline-md text-sm text-[#00f2ff] mb-2 uppercase tracking-wide">
                  Technology Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="font-code-sm text-xs px-2.5 py-1 bg-[#131b2e] border border-[#00dbe7]/50 text-[#e1fdff]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Features */}
              <div>
                <h3 className="font-headline-md text-sm text-[#00e639] mb-2 uppercase tracking-wide">
                  Core Engineering Capabilities
                </h3>
                <div className="space-y-2">
                  {project.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm text-[#dae2fd]">
                      <CheckCircle2 className="w-4 h-4 text-[#00fd40] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === 'PREVIEW' && (
            <div className="space-y-4">
              <div className="bg-[#0b1326] border-2 border-[#00dbe7] p-4 text-center font-code-sm text-xs text-[#00fd40]">
                STATUS: INTERACTIVE_EMULATOR_ACTIVE // RUNNING NODE {project.nodeCode}
              </div>

              <div className="border-2 border-[#3a494b] bg-[#060e20] p-6 rounded relative min-h-[250px] flex flex-col justify-between">
                <div className="font-code-sm text-xs text-[#b9cacb] mb-4">
                  $ ./launch_simulator --target={project.nodeCode.toLowerCase()}
                </div>

                <div className="space-y-3 bg-[#131b2e] p-4 border border-[#3a494b]">
                  <div className="flex justify-between items-center border-b border-[#3a494b] pb-2">
                    <span className="font-code-sm text-xs text-[#ebb2ff]">NODE_STATUS</span>
                    <span className="font-code-sm text-xs text-[#00fd40]">99.99% ONLINE</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-[#3a494b] pb-2">
                    <span className="font-code-sm text-xs text-[#ebb2ff]">METRICS</span>
                    <span className="font-code-sm text-xs text-[#e1fdff]">{project.metrics}</span>
                  </div>
                  <div className="text-xs font-body-md text-[#b9cacb] pt-1">
                    {project.description}
                  </div>
                </div>

                <div className="mt-4 flex justify-end">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 bg-[#00f2ff] text-[#00363a] font-bold text-xs font-code-sm flex items-center gap-2 hover:bg-[#e1fdff] transition-colors"
                    >
                      OPEN EXTERNAL BUILD <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-[#0b1326] px-6 py-3 border-t border-[#3a494b] flex justify-between items-center">
          <span className="font-code-sm text-xs text-[#849495]">PRESS ESC OR TAP OUTSIDE TO CLOSE</span>
          <button
            onClick={() => {
              soundEffects.click();
              onClose();
            }}
            className="px-4 py-1.5 bg-[#2d3449] hover:bg-[#00dbe7] hover:text-[#0b1326] text-[#e1fdff] font-code-sm text-xs transition-colors"
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
};
