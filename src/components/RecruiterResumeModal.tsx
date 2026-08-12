import React from 'react';
import { soundEffects } from '../utils/soundEffects';
import { X, Download, Mail, Phone, MapPin, Briefcase, GraduationCap, Code2, Award } from 'lucide-react';
import cvPdf from '../assets/CV_Farhan_TP_Ramadhan_KeyProjects_First.pdf';

const GithubIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

interface RecruiterResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RecruiterResumeModal: React.FC<RecruiterResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="bg-[#0b1326] border-2 border-[#00f2ff] hard-shadow-primary max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden">
        {/* Header Bar */}
        <div className="bg-[#171f33] px-6 py-4 border-b-2 border-[#00f2ff] flex justify-between items-center">
          <div>
            <span className="font-code-sm text-xs text-[#00fd40] tracking-wider">[ RECRUITER VIEW // RESUME RESMI ]</span>
            <h2 className="font-display-lg text-2xl text-[#e1fdff]">FARHAN TRIPUTRA RAMADHAN, S.Kom</h2>
            <p className="font-code-sm text-xs text-[#ebb2ff]">Software Engineer // Full-Stack & Mobile Developer (Flutter, Laravel, Go, Python)</p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={cvPdf}
              download="CV_Farhan_TP_Ramadhan.pdf"
              target="_blank"
              rel="noreferrer"
              onClick={() => soundEffects.achievement()}
              className="px-4 py-2 bg-[#00f2ff] text-[#00363a] font-bold text-xs font-code-sm flex items-center gap-1.5 hover:bg-[#e1fdff] transition-colors shadow-[2px_2px_0px_0px_rgba(0,219,231,0.5)] cursor-pointer"
            >
              <Download className="w-4 h-4" /> DOWNLOAD CV PDF
            </a>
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
            <a href="https://wa.me/6282233878422" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-[#00fd40] hover:underline">
              <Phone className="w-4 h-4" /> +62 822-3387-8422
            </a>
            <span className="text-[#3a494b]">|</span>
            <span className="flex items-center gap-1.5 text-[#e1fdff]">
              <MapPin className="w-4 h-4" /> Malang, Jawa Timur
            </span>
            <span className="text-[#3a494b]">|</span>
            <a href="https://github.com/FarhanTZ" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-[#e1fdff] hover:underline">
              <GithubIcon className="w-4 h-4" /> github.com/FarhanTZ
            </a>
            <span className="text-[#3a494b]">|</span>
            <a href="https://linkedin.com/in/farhan-triputra-ramadhan-a70b67332" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-[#ebb2ff] hover:underline">
              <LinkedinIcon className="w-4 h-4" /> linkedin.com/in/farhan-triputra-ramadhan
            </a>
          </div>

          {/* Executive Summary */}
          <div>
            <h3 className="font-headline-md text-lg text-[#00f2ff] mb-2 flex items-center gap-2 border-b border-[#3a494b] pb-1">
              <Code2 className="w-5 h-5 text-[#00f2ff]" /> RINGKASAN PROFESIONAL
            </h3>
            <p className="font-body-md text-sm text-[#b9cacb] leading-relaxed">
              Software Engineer berlatar belakang Teknik Informatika (BINUS University, S.Kom, IPK 3.45 / 4.00) dengan spesialisasi pengembangan mobile (<strong>Flutter</strong>) dan backend (<strong>Laravel, Go, Python</strong>). Berpengalaman 1 tahun di bidang IT Support & Software Engineering di Malang Creative Center, merancang Event Booking System terintegrasi multi-role, sistem pemantauan CPG berbasis AI (YOLOv8s), arsitektur Clean Architecture & Cubit state management, serta integrasi RESTful API. Terbukti adaptif dalam mengelola sistem teknis end-to-end maupun kolaborasi tim secara efektif.
            </p>
          </div>

          {/* Technical Skills Matrix */}
          <div>
            <h3 className="font-headline-md text-lg text-[#ebb2ff] mb-3 flex items-center gap-2 border-b border-[#3a494b] pb-1">
              <Award className="w-5 h-5 text-[#ebb2ff]" /> KEAHLIAN & TEKNOLOGI
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-code-sm">
              <div className="p-3 bg-[#131b2e] border border-[#3a494b]">
                <h4 className="font-bold text-[#00f2ff] mb-1.5">MOBILE & FRONTEND</h4>
                <p className="text-[#b9cacb] leading-relaxed">Flutter (Dart), React 19, JavaScript, Clean Architecture, Cubit State Management, HTML5, CSS3, Tailwind CSS</p>
              </div>
              <div className="p-3 bg-[#131b2e] border border-[#3a494b]">
                <h4 className="font-bold text-[#ebb2ff] mb-1.5">BACKEND & DATABASES</h4>
                <p className="text-[#b9cacb] leading-relaxed">Laravel (PHP), Go (Golang), Python, RESTful API, MySQL, PostgreSQL, Relational Database Modeling</p>
              </div>
              <div className="p-3 bg-[#131b2e] border border-[#3a494b]">
                <h4 className="font-bold text-[#00e639] mb-1.5">AI, TOOLS & SOFT SKILLS</h4>
                <p className="text-[#b9cacb] leading-relaxed">YOLOv8s AI, Data Analytics, Git, Postman, Figma Design System, IT Support & Troubleshooting, Customer Service</p>
              </div>
            </div>
          </div>

          {/* Professional Experience */}
          <div>
            <h3 className="font-headline-md text-lg text-[#00e639] mb-4 flex items-center gap-2 border-b border-[#3a494b] pb-1">
              <Briefcase className="w-5 h-5 text-[#00e639]" /> PENGALAMAN KERJA
            </h3>

            <div className="space-y-6">
              <div className="border-l-2 border-[#00e639] pl-4 space-y-2">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center">
                  <h4 className="font-bold text-base text-[#e1fdff]">Software Engineer (IT Support Division)</h4>
                  <span className="font-code-sm text-xs text-[#00e639]">Februari 2025 – Februari 2026 (1 Tahun) // Malang Creative Center</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-sm text-[#b9cacb] font-body-md">
                  <li>Mengembangkan Event Booking System terintegrasi multi-role (Marketing, FO, Media Production, Duty Officer, Admin) dengan fitur Multi-Booking, Check-in/out QR Code, dan Virtual Tour 360°.</li>
                  <li>Membangun sistem pemantauan pengunjung CPG terintegrasi dengan kustomisasi form digital dan dashboard analisis data real-time untuk divisi internal berbasis AI (YOLOv8s).</li>
                  <li>Merancang & mengimplementasikan RESTful API berkinerja tinggi (Laravel/Go) serta mengoptimalkan skema basis data.</li>
                  <li>Melakukan audit & inventarisasi aset IT harian serta memberikan dukungan teknis operasional harian gedung MCC.</li>
                </ul>
              </div>

              <div className="border-l-2 border-[#00f2ff] pl-4 space-y-2">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center">
                  <h4 className="font-bold text-base text-[#e1fdff]">Customer Service Officer</h4>
                  <span className="font-code-sm text-xs text-[#00f2ff]">Juni 2026 (1 Bulan) // Brilliant English Course (Pare, Kediri)</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-sm text-[#b9cacb] font-body-md">
                  <li>Melayani konsultasi calon siswa terkait program pembelajaran bahasa Inggris secara bilingual (Bahasa Indonesia & Inggris).</li>
                  <li>Mengelola administrasi pendaftaran, jadwal kelas, serta menangani kendala teknis dan pertanyaan siswa harian secara efisien.</li>
                  <li>Membangun komunikasi positif untuk meningkatkan kepuasan layanan dan mempertahankan retensi pendaftaran siswa baru.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="font-headline-md text-lg text-[#e1fdff] mb-3 flex items-center gap-2 border-b border-[#3a494b] pb-1">
              <GraduationCap className="w-5 h-5 text-[#e1fdff]" /> PENDIDIKAN & SKRIPSI
            </h3>
            <div className="p-4 bg-[#131b2e] border border-[#3a494b] space-y-2">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center">
                <div>
                  <h4 className="font-bold text-[#e1fdff]">BINUS University — Sarjana Komputer (S.Kom)</h4>
                  <p className="text-xs text-[#00f2ff] font-code-sm">Teknik Informatika // IPK: 3.45 / 4.00 (Enrichment Internship Program)</p>
                </div>
                <span className="font-code-sm text-xs text-[#ebb2ff] mt-1 sm:mt-0">Lulus Mei 2026 (Wisuda 75 Cohort)</span>
              </div>
              <p className="text-xs text-[#b9cacb] font-body-md pt-1 border-t border-[#3a494b]/50">
                <strong>Judul Tugas Akhir / Skripsi:</strong> <em>"Aplikasi Kesehatan Berbasis Artificial Intelligence untuk Rekomendasi Makanan dan Aktivitas bagi Penderita Diabetes (Glupulse)."</em>
              </p>
            </div>
          </div>

          {/* Certifications & Courses */}
          <div>
            <h3 className="font-headline-md text-lg text-[#ebb2ff] mb-3 flex items-center gap-2 border-b border-[#3a494b] pb-1">
              <Award className="w-5 h-5 text-[#ebb2ff]" /> SERTIFIKASI & PELATIHAN
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-code-sm">
              <div className="p-3 bg-[#131b2e] border border-[#3a494b]">
                <span className="text-[#00f2ff] font-bold block mb-1">1. Introduction to JavaScript</span>
                <span className="text-[#b9cacb]">Great Learning Academy (Maret 2024)</span>
              </div>
              <div className="p-3 bg-[#131b2e] border border-[#3a494b]">
                <span className="text-[#ebb2ff] font-bold block mb-1">2. Creative Builder</span>
                <span className="text-[#b9cacb]">RRQ x Minetourn Bedwars Tournament Season 4</span>
              </div>
              <div className="p-3 bg-[#131b2e] border border-[#3a494b]">
                <span className="text-[#00e639] font-bold block mb-1">3. Pre-Basic & Basic Course</span>
                <span className="text-[#b9cacb]">Brilliant English Course (Pare, Kediri)</span>
              </div>
              <div className="p-3 bg-[#131b2e] border border-[#3a494b]">
                <span className="text-[#e1fdff] font-bold block mb-1">4. Intensive English Classes</span>
                <span className="text-[#b9cacb]">The Daffodils (Speak First, Listen & Talk, Step One, Pronunciation)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bar */}
        <div className="bg-[#171f33] px-6 py-3 border-t border-[#3a494b] flex justify-between items-center">
          <span className="font-code-sm text-xs text-[#849495]">FARHAN TRIPUTRA RAMADHAN, S.Kom // VERIFIED CV</span>
          <button
            onClick={() => {
              soundEffects.click();
              onClose();
            }}
            className="px-4 py-1.5 bg-[#2d3449] hover:bg-[#00f2ff] hover:text-[#0b1326] text-[#e1fdff] font-code-sm text-xs transition-colors"
          >
            KEMBALI KE PORTOFOLIO
          </button>
        </div>
      </div>
    </div>
  );
};
