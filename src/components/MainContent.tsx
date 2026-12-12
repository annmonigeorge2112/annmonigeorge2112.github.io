import { Phone, Mail, Linkedin, Github, Trophy, FileText } from 'lucide-react';
import { CanvasParticles } from './CanvasParticles';
import { Internships } from './Internships';
import { ProjectUniverse } from './ProjectUniverse';
import { Certifications } from './Certifications';
import { ContactSection } from './ContactSection';
import { LeadershipSection } from './LeadershipSection';
import { AwardsAccoladesSection } from './AwardsAccoladesSection';
import { VolunteerSection } from './VolunteerSection';
import { MCProfile } from './MCProfile';
import { ExperiencesEngagements } from './ExperiencesEngagements';
import { FadeInUp } from './FadeInUp';

export function MainContent({ activeSection, setActiveSection, onExportPDF }: { activeSection: string; setActiveSection: (section: string) => void; onExportPDF: () => void }) {
  return (
    <main className="flex-1 min-h-screen relative overflow-x-hidden">
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-15"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=2000")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-brand-bg via-brand-bg/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-transparent to-transparent" />
      </div>

      {/* Aesthetic Bubbles */}
      <CanvasParticles />

      {/* Atmospheric Auras */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[radial-gradient(circle,rgba(128,0,32,0.08)_0%,rgba(128,0,32,0)_70%)] blur-[80px] z-0 pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[radial-gradient(circle,rgba(4,120,87,0.06)_0%,rgba(4,120,87,0)_70%)] blur-[100px] z-0 pointer-events-none" />


      <div className="relative z-10 px-6 py-24 md:px-16 md:py-32 max-w-6xl mx-auto flex flex-col items-center text-center">
        
        {activeSection === 'home' && (
          <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-start text-center space-y-8 md:space-y-10">
            {/* 1. Headline + sub-line + B.Tech of Electronics and Communication Engineering & Minor details */}
            <FadeInUp>
              <div className="space-y-6">
                <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl text-white font-medium tracking-tight leading-tight">
                  VLSI, Embedded Systems &amp; IoT Engineer <span className="text-brand-green/90 font-light">|</span> DRDO/CVRDE-trained <span className="text-brand-green/90 font-light">|</span> Available Jan 2027
                </h1>

                {/* Academic Profile Band */}
                <div className="inline-flex flex-col md:flex-row items-center justify-center gap-1.5 md:gap-3 py-2 px-5 bg-neutral-900 border border-neutral-800 rounded-lg max-w-3xl mx-auto shadow-md">
                  <span className="font-mono text-[10px] text-brand-green font-bold tracking-widest uppercase">
                    Bachelor of Technology
                  </span>
                  <span className="hidden md:inline text-neutral-700">|</span>
                  <span className="font-sans text-xs text-neutral-100 font-medium tracking-wide">
                    Electronics &amp; Communication Engineering
                  </span>
                  <span className="hidden md:inline text-neutral-700">|</span>
                  <span className="font-mono text-[10px] text-[#b5d0fd] tracking-wider uppercase">
                    Minor in Mechanical Engineering (Materials Stream)
                  </span>
                </div>

                <p className="font-mono text-xs md:text-sm text-neutral-450 tracking-wider max-w-3xl mx-auto leading-relaxed uppercase">
                  Two DRDO internships at CVRDE Vehicle Electronics Division (Ministry of Defence) <span className="text-brand-green">|</span> Published, ISTE National Conference 2025
                </p>
              </div>
            </FadeInUp>

            {/* 2. Stat band */}
            <FadeInUp delay={100}>
              <div className="grid grid-cols-3 gap-4 md:gap-8 w-full max-w-3xl py-4 border-y border-neutral-800">
                <div className="text-center space-y-1">
                  <div className="font-serif text-3xl md:text-5xl text-brand-green font-bold tracking-tight">2x</div>
                  <div className="font-mono text-[9px] md:text-xs text-neutral-400 uppercase tracking-wider">DRDO/CVRDE Internships</div>
                </div>
                <div className="text-center space-y-1 border-x border-neutral-800 animate-pulse">
                  <div className="font-serif text-3xl md:text-5xl text-brand-green font-bold tracking-tight">ISTE</div>
                  <div className="font-mono text-[9px] md:text-xs text-neutral-400 uppercase tracking-wider">National Conf. Presenter</div>
                </div>
                <div className="text-center space-y-1">
                  <div className="font-serif text-3xl md:text-5xl text-brand-green font-bold tracking-tight">IEEE</div>
                  <div className="font-mono text-[9px] md:text-xs text-neutral-400 uppercase tracking-wider">SPS Kerala Content Lead</div>
                </div>
              </div>
            </FadeInUp>

            {/* 3. Flagship project card (GATESENSE: Smart Attendance System) */}
            <FadeInUp delay={200} className="w-full max-w-2xl">
              <div 
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  setActiveSection('projects');
                }}
                className="group cursor-pointer bg-neutral-950 border border-neutral-850 hover:border-brand-green/50 p-4 md:p-6 rounded-lg transition-all duration-300 flex flex-col md:flex-row items-center gap-4 md:gap-6 text-left shadow-[0_0_30px_rgba(0,0,0,0.5)] hover:shadow-[0_0_30px_rgba(0,223,137,0.05)] w-full"
              >
                <div className="w-full md:w-32 h-20 md:h-24 bg-neutral-900 border border-neutral-800 rounded overflow-hidden shrink-0 flex items-center justify-center relative">
                  <img 
                    alt="GATESENSE Security System Thumbnail" 
                    className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500" 
                    referrerPolicy="no-referrer"
                    src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=300"
                  />
                  <div className="absolute inset-0 bg-brand-green/5 mix-blend-overlay" />
                </div>
                <div className="flex-1 space-y-1.5 w-full">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-brand-green uppercase tracking-widest font-bold">FLAGSHIP SYSTEM SPECIMEN</span>
                    <span className="text-neutral-500 text-[10px] uppercase font-mono">EDGE AI &amp; BIOMETRICS</span>
                  </div>
                  <h3 className="font-serif text-xl text-white group-hover:text-brand-green transition-colors">GATESENSE: Smart Attendance System</h3>
                  <p className="font-mono text-xs text-neutral-300 leading-normal">Automated continuous tracking system presented at ISTE National Conference 2025</p>
                </div>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    setActiveSection('projects');
                  }}
                  className="font-mono text-[10px] uppercase border border-neutral-700 group-hover:border-brand-green px-4 py-2 hover:bg-brand-green hover:text-black font-semibold tracking-wider transition-all duration-300 rounded whitespace-nowrap shrink-0"
                >
                  View Project
                </button>
              </div>
            </FadeInUp>

            {/* 4. Target line */}
            <FadeInUp delay={250}>
              <p className="font-sans text-xs md:text-sm text-neutral-200 tracking-wide font-medium">
                Actively seeking embedded systems, firmware, and IoT internships — <span className="text-brand-green">Singapore primary</span>, open to Malaysia, Hong Kong, Chennai, Bangalore
              </p>
            </FadeInUp>

            {/* 5. CTA row */}
            <FadeInUp delay={300}>
              <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
                <button
                  onClick={onExportPDF}
                  className="flex items-center gap-2 px-5 py-2.5 bg-brand-green text-black font-semibold font-mono text-xs uppercase tracking-wider hover:bg-white hover:text-black transition-all duration-300 rounded cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Download Curriculum Vitae (CV)</span>
                </button>
                <a
                  href="https://drive.google.com/file/d/1dc0v_5rSXPaz26tsitvAyMaSOGd0EgMW/view?usp=drive_link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 bg-brand-green/90 text-black font-semibold font-mono text-xs uppercase tracking-wider hover:bg-white hover:text-black transition-all duration-300 rounded"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Download Resume</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/ann-moni-george-2b3b4b34b/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 border border-neutral-700 hover:border-brand-green text-neutral-300 hover:text-white font-mono text-xs uppercase tracking-wider transition-all duration-300 rounded"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="mailto:annmonigeorge05@gmail.com"
                  className="flex items-center gap-2 px-5 py-2.5 border border-neutral-700 hover:border-brand-green text-neutral-300 hover:text-white font-mono text-xs uppercase tracking-wider transition-all duration-300 rounded"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email</span>
                </a>
                <a
                  href="https://github.com/annmonigeorge2112"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 border border-neutral-700 hover:border-brand-green text-neutral-300 hover:text-white font-mono text-xs uppercase tracking-wider transition-all duration-300 rounded"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              </div>
            </FadeInUp>

            {/* 6. (Below the fold only) brief "About" section */}
            <FadeInUp delay={350} className="w-full pt-16 md:pt-24 border-t border-neutral-900">
              <div className="max-w-2xl mx-auto text-left space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="w-1.5 h-3 bg-brand-green"></div>
                  <h2 className="font-serif text-lg text-white uppercase tracking-wider font-semibold">About / Professional Personality</h2>
                </div>
                <p className="font-sans text-sm text-neutral-300 leading-relaxed text-justify">
                  Beyond academic excellence, my work represents a balance of rigorous engineering design, community-driven technology deployment, and professional facilitation. I approach embedded systems with an analytical mindset—developing firmware, optimizing LPWAN communication topologies, and validating safety-critical systems with empirical field testing.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="bg-neutral-950 p-4 border border-neutral-900 rounded">
                    <h4 className="font-mono text-xs text-brand-green uppercase tracking-wider mb-2 font-bold">Primary Interests</h4>
                    <ul className="space-y-1 font-mono text-[11px] text-neutral-400">
                      <li>• Real-Time Operating Systems (RTOS)</li>
                      <li>• Low-Power Wide-Area Networks (LPWAN)</li>
                      <li>• Microcontroller Architectures</li>
                      <li>• Digital Signal Processing</li>
                    </ul>
                  </div>
                  <div className="bg-neutral-950 p-4 border border-neutral-950 rounded">
                    <h4 className="font-mono text-xs text-brand-green uppercase tracking-wider mb-2 font-bold">Personal Affiliations</h4>
                    <ul className="space-y-1 font-mono text-[11px] text-neutral-400">
                      <li>• IEEE Student Branch Content Lead</li>
                      <li>• Liturgical Choral Vocalist</li>
                      <li>• Public Event Emcee & Keynote Host</li>
                      <li>• Social Service Mobilizer</li>
                    </ul>
                  </div>
                </div>
              </div>
            </FadeInUp>
          </div>
        )}

        {activeSection === 'internships' && (
          <FadeInUp>
            <Internships />
          </FadeInUp>
        )}
        
        {activeSection === 'projects' && (
          <FadeInUp>
            <ProjectUniverse />
          </FadeInUp>
        )}

        {activeSection === 'leadership' && (
          <FadeInUp>
            <LeadershipSection />
          </FadeInUp>
        )}
        
        {activeSection === 'certifications' && (
          <FadeInUp>
            <Certifications />
          </FadeInUp>
        )}

        {activeSection === 'awards' && (
          <FadeInUp>
            <AwardsAccoladesSection />
          </FadeInUp>
        )}

        {activeSection === 'volunteer' && (
          <FadeInUp>
            <VolunteerSection />
          </FadeInUp>
        )}

        {activeSection === 'mc-profile' && (
          <FadeInUp>
            <MCProfile />
          </FadeInUp>
        )}

        {activeSection === 'experiences-engagements' && (
          <FadeInUp>
            <ExperiencesEngagements />
          </FadeInUp>
        )}

        {activeSection === 'contact' && (
          <FadeInUp>
            <ContactSection />
          </FadeInUp>
        )}
      </div>

      {/* Footer */}
      <footer className="w-full border-t border-brand-border bg-brand-bg relative z-10 px-8 py-12 md:px-16 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="font-sans font-bold text-lg tracking-widest text-white mb-2 uppercase">Ann Moni George</h3>
            <p className="text-gray-500 font-mono text-xs tracking-wider">
              © 2024 ANN MONI GEORGE. PORTFOLIO & ARCHIVE.
            </p>
          </div>
          <div className="flex gap-8">
             {[
               { label: 'LINKEDIN', url: 'https://www.linkedin.com/in/ann-moni-george-2b3b4b34b/' },
               { label: 'GITHUB', url: 'https://github.com/annmonigeorge2112' },
               { label: 'IEEE', url: '#' },
               { label: 'ORCID', url: '#' }
             ].map((link) => (
                <a 
                  key={link.label} 
                  href={link.url} 
                  target={link.url !== '#' ? '_blank' : undefined}
                  rel={link.url !== '#' ? 'noopener noreferrer' : undefined}
                  className="font-mono text-[11px] text-gray-400 hover:text-white tracking-widest transition-colors"
                >
                  {link.label}
                </a>
             ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
