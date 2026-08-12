import React from 'react';
import { soundEffects } from '../utils/soundEffects';
import { X, Download, Mail, Github, Linkedin, Briefcase, GraduationCap, Code2, Award } from 'lucide-react';

interface RecruiterResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RecruiterResumeModal: React.FC<RecruiterResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownloadCV = () => {
    soundEffects.achievement();
    alert('Simulated PDF Download: "Farhan_Triputra_Ramadhan_Resume.pdf" downloaded!');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="bg-[#0b1326] border-2 border-[#00f2ff] hard-shadow-primary max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden">
        {/* Header Bar */}
        <div className="bg-[#171f33] px-6 py-4 border-b-2 border-[#00f2ff] flex justify-between items-center">
          <div>
            <span className="font-code-sm text-xs text-[#00fd40] tracking-wider">[ RECRUITER VIEW // QUICK RESUME ]</span>
            <h2 className="font-display-lg text-2xl text-[#e1fdff]">FARHAN TRIPUTRA RAMADHAN</h2>
            <p className="font-code-sm text-xs text-[#ebb2ff]">Full-Stack Developer & UI/UX Craftsman</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleDownloadCV}
              className="px-4 py-2 bg-[#00f2ff] text-[#00363a] font-bold text-xs font-code-sm flex items-center gap-1.5 hover:bg-[#e1fdff] transition-colors shadow-[2px_2px_0px_0px_rgba(0,219,231,0.5)]"
            >
              <Download className="w-4 h-4" /> DOWNLOAD PDF
            </button>
            <button
              onClick={() => {
                soundEffects.click();
                onClose();
              }}
              className="p-1.5 text-[#b9cacb] hover:text-[#ffb4ab] transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Resume Content Body */}
        <div className="p-6 md:p-8 overflow-y-auto space-y-8 bg-[#0b1326] text-[#dae2fd]">
          {/* Contact Bar */}
          <div className="flex flex-wrap items-center gap-4 p-4 bg-[#131b2e] border border-[#3a494b] font-code-sm text-xs text-[#b9cacb]">
            <a href="mailto:farhantriputra31@gmail.com" className="flex items-center gap-1.5 text-[#00f2ff] hover:underline">
              <Mail className="w-4 h-4" /> farhantriputra31@gmail.com
            </a>
            <span className="text-[#3a494b]">|</span>
            <a href="https://github.com/farhantriputra" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-[#e1fdff] hover:underline">
              <Github className="w-4 h-4" /> github.com/farhantriputra
            </a>
            <span className="text-[#3a494b]">|</span>
            <a href="https://linkedin.com/in/farhantriputra" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-[#ebb2ff] hover:underline">
              <Linkedin className="w-4 h-4" /> linkedin.com/in/farhantriputra
            </a>
          </div>

          {/* Executive Summary */}
          <div>
            <h3 className="font-headline-md text-lg text-[#00f2ff] mb-2 flex items-center gap-2 border-b border-[#3a494b] pb-1">
              <Code2 className="w-5 h-5 text-[#00f2ff]" /> EXECUTIVE SUMMARY
            </h3>
            <p className="font-body-md text-sm text-[#b9cacb] leading-relaxed">
              Full-Stack Architect with 5+ years of experience engineering high-performance web applications, distributed APIs, microservices, and pixel-perfect responsive user interfaces. Proven track record in optimizing backend latency by 40%, designing scalable cloud infrastructure, and building intuitive developer tools.
            </p>
          </div>

          {/* Technical Skills Matrix */}
          <div>
            <h3 className="font-headline-md text-lg text-[#ebb2ff] mb-3 flex items-center gap-2 border-b border-[#3a494b] pb-1">
              <Award className="w-5 h-5 text-[#ebb2ff]" /> TECHNICAL SKILLS
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-code-sm">
              <div className="p-3 bg-[#131b2e] border border-[#3a494b]">
                <h4 className="font-bold text-[#00f2ff] mb-1.5">FRONTEND & UI/UX</h4>
                <p className="text-[#b9cacb] leading-relaxed">React 19, Next.js, TypeScript, Tailwind CSS, WebGL, Motion, Figma, Responsive Web Design</p>
              </div>
              <div className="p-3 bg-[#131b2e] border border-[#3a494b]">
                <h4 className="font-bold text-[#ebb2ff] mb-1.5">BACKEND & DATABASES</h4>
                <p className="text-[#b9cacb] leading-relaxed">Node.js, Express, Go, Rust, PostgreSQL, Redis, GraphQL, REST APIs, Microservices</p>
              </div>
              <div className="p-3 bg-[#131b2e] border border-[#3a494b]">
                <h4 className="font-bold text-[#00e639] mb-1.5">CLOUD & DEVOPS</h4>
                <p className="text-[#b9cacb] leading-relaxed">AWS, Docker, Kubernetes, CI/CD Pipelines, Cloud Run, WebSockets, Gemini API</p>
              </div>
            </div>
          </div>

          {/* Professional Experience */}
          <div>
            <h3 className="font-headline-md text-lg text-[#00e639] mb-4 flex items-center gap-2 border-b border-[#3a494b] pb-1">
              <Briefcase className="w-5 h-5 text-[#00e639]" /> WORK EXPERIENCE
            </h3>

            <div className="space-y-6">
              <div className="border-l-2 border-[#00e639] pl-4 space-y-2">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center">
                  <h4 className="font-bold text-base text-[#e1fdff]">Senior Full-Stack Engineer</h4>
                  <span className="font-code-sm text-xs text-[#00e639]">2020 – 2024 // Cyber_Corp Inc.</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-sm text-[#b9cacb] font-body-md">
                  <li>Architected low-latency microservices with Go & Rust processing 50k+ requests per second.</li>
                  <li>Reduced average backend API response latency by 40% across all production endpoints.</li>
                  <li>Spearheaded transition to Kubernetes and serverless cloud containers, reducing hosting costs by 32%.</li>
                </ul>
              </div>

              <div className="border-l-2 border-[#00f2ff] pl-4 space-y-2">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center">
                  <h4 className="font-bold text-base text-[#e1fdff]">UI/UX Craftsman & Web Developer</h4>
                  <span className="font-code-sm text-xs text-[#00f2ff]">2018 – 2020 // Digital Craft Studios</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-sm text-[#b9cacb] font-body-md">
                  <li>Created responsive web applications and interactive component design systems in React and TypeScript.</li>
                  <li>Built custom Canvas and WebGL visualizers for real-time analytics dashboards.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="font-headline-md text-lg text-[#e1fdff] mb-3 flex items-center gap-2 border-b border-[#3a494b] pb-1">
              <GraduationCap className="w-5 h-5 text-[#e1fdff]" /> EDUCATION
            </h3>
            <div className="p-4 bg-[#131b2e] border border-[#3a494b] flex flex-col sm:flex-row justify-between sm:items-center">
              <div>
                <h4 className="font-bold text-[#e1fdff]">Bachelor of Science in Computer Science</h4>
                <p className="text-xs text-[#b9cacb] font-code-sm">Neo_Tokyo University // Graduated with Honors</p>
              </div>
              <span className="font-code-sm text-xs text-[#ebb2ff] mt-1 sm:mt-0">2016 – 2020</span>
            </div>
          </div>
        </div>

        {/* Footer Bar */}
        <div className="bg-[#171f33] px-6 py-3 border-t border-[#3a494b] flex justify-between items-center">
          <span className="font-code-sm text-xs text-[#849495]">FARHAN TRIPUTRA RAMADHAN // RECRUITER VERIFIED</span>
          <button
            onClick={() => {
              soundEffects.click();
              onClose();
            }}
            className="px-4 py-1.5 bg-[#2d3449] hover:bg-[#00f2ff] hover:text-[#0b1326] text-[#e1fdff] font-code-sm text-xs transition-colors"
          >
            RETURN TO APP
          </button>
        </div>
      </div>
    </div>
  );
};
