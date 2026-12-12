import { Settings, Cpu, Quote, FileText, ExternalLink } from 'lucide-react';

export function DRDOInternship2024() {
  return (
    <div className="flex flex-col text-gray-200">
      {/* Hero Section */}
      <section className="mb-16">
        <div className="max-w-4xl">
          <div className="mb-6">
            <span className="font-mono text-xs uppercase bg-white/10 px-3 py-1 text-white tracking-widest">Case Study: 02-2024</span>
          </div>
          <h1 className="font-serif text-4xl md:text-6xl mb-8 text-white tracking-wide leading-tight">
            DRDO Internship 2024 (Arduino + MATLAB Simulink): <br />
            <span className="italic text-white/90">Motor Control Systems</span>
          </h1>
          <div className="flex flex-wrap gap-12 mt-12 border-t border-white/10 pt-8">
            <div>
              <p className="font-mono text-[11px] text-white/60 uppercase mb-2 tracking-widest">Role</p>
              <p className="font-sans text-lg text-white">Embedded Systems Junior Intern</p>
            </div>
            <div>
              <p className="font-mono text-[11px] text-white/60 uppercase mb-2 tracking-widest">Institution</p>
              <p className="font-sans text-lg text-white">CVRDE / DRDO</p>
              <p className="font-sans text-sm text-[#c4c7c7] mt-1">Vehicle Electronics Division</p>
              <p className="font-sans text-sm text-[#c4c7c7]">Mentor: Ms. Selvathai - Scientist 'F'</p>
            </div>
            <div>
              <p className="font-mono text-[11px] text-white/60 uppercase mb-2 tracking-widest">Location</p>
              <p className="font-sans text-lg text-white">Chennai, India</p>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specs Bento */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-24">
        <div className="md:col-span-8 flex flex-col justify-between p-8 border border-white/10 bg-[#1a1b1b]/50 backdrop-blur-sm">
          <div>
            <h2 className="font-serif text-3xl mb-6 text-white font-medium">Overview</h2>
            <p className="font-serif text-xl text-white/90 italic tracking-wide leading-relaxed font-light">
              "Conducted at the Combat Vehicles Research and Development Establishment (CVRDE), this internship focused on the design and validation of Pulse Width Modulation (PWM) based bidirectional motor control systems for tracked vehicle subsystems."
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-16">
            <div>
              <h4 className="font-mono text-[13px] uppercase mb-4 flex items-center gap-2 text-white tracking-widest">
                <Settings className="w-4 h-4" />
                Stack
              </h4>
              <ul className="space-y-3">
                <li className="font-sans text-sm text-[#c4c7c7] flex items-center gap-3">
                  <span className="w-1.5 h-1.5 bg-white"></span> MATLAB
                </li>
                <li className="font-sans text-sm text-[#c4c7c7] flex items-center gap-3">
                  <span className="w-1.5 h-1.5 bg-white"></span> SIMULINK
                </li>
                <li className="font-sans text-sm text-[#c4c7c7] flex items-center gap-3">
                  <span className="w-1.5 h-1.5 bg-white"></span> ARDUINO MEGA 2560
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-mono text-[13px] uppercase mb-4 flex items-center gap-2 text-white tracking-widest">
                <Cpu className="w-4 h-4" />
                Protocols
              </h4>
              <ul className="space-y-3">
                <li className="font-sans text-sm text-[#c4c7c7] flex items-center gap-3">
                  <span className="w-1.5 h-1.5 bg-white"></span> PWM Control
                </li>
                <li className="font-sans text-sm text-[#c4c7c7] flex items-center gap-3">
                  <span className="w-1.5 h-1.5 bg-white"></span> H-Bridge Logic
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="md:col-span-4 aspect-square md:aspect-auto border border-white/10 overflow-hidden group">
          <img 
            alt="Systems Detail" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100 filter grayscale group-hover:grayscale-0" 
            src="https://lh3.googleusercontent.com/aida/ADBb0uiYeI4pr--d1CwInPx519IK4f4302CdZwzcE7m8UbrD03fXhrsX2k6qnLoR6Cn7ky3QjVFqPm6GNaz2Bj63h0f0Wwulen38HmTOc9KgukVy0YJkGNmrU34yVjKPglXidsGzY-3XitHIE3KTRFGANPRabANQyViEOKcfBuc0Yq3rZr08gfP1ehRS0JgBabpTz-cE478e5nL1NyLH1lWR3MOhs9W-3xLvHfvAvFr9FbRH3XvwSdjiVOdOZl8" 
          />
        </div>
      </section>

      {/* Objectives & Deliverables */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
        <div>
          <h3 className="font-mono text-xs uppercase tracking-widest text-[#8e9191] mb-6">01 — Objectives</h3>
          <h2 className="font-serif text-3xl mb-8 italic text-white line-clamp-3">Performance Analysis & Optimization</h2>
          <div className="space-y-6">
            <p className="font-sans text-base text-[#c4c7c7] leading-relaxed">
              The primary mandate was to conduct a comprehensive performance analysis of existing motor control logic. This involved identifying thermal inefficiencies and switching losses within the H-bridge architecture.
            </p>
            <p className="font-sans text-base text-[#c4c7c7] leading-relaxed">
              Optimization modeling focused on reducing torque ripple and improving the responsiveness of bidirectional transitions under high-load scenarios.
            </p>
          </div>
        </div>
        <div>
          <div className="p-8 border border-white/10 bg-[#1e1f1f]/50 backdrop-blur-sm">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#8e9191] mb-8">02 — Deliverables</h3>
            <ul className="space-y-8">
              <li className="border-b border-white/5 pb-6">
                <span className="font-mono text-sm uppercase text-white block mb-2">Hardware Prototype</span>
                <p className="font-sans text-sm text-[#c4c7c7]">Functional PWM-based bidirectional control system using the Mega 2560 platform.</p>
              </li>
              <li className="border-b border-white/5 pb-6">
                <span className="font-mono text-sm uppercase text-white block mb-2">Simulink Models</span>
                <p className="font-sans text-sm text-[#c4c7c7]">Validated virtual models with accurate performance specifications for varying duty cycles.</p>
              </li>
              <li className="pb-2">
                <span className="font-mono text-sm uppercase text-white block mb-2">Technical Documentation</span>
                <p className="font-sans text-sm text-[#c4c7c7]">A 40-page exhaustive report on switching frequency optimization and thermal profiling.</p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Technical Accent Image */}
      <section className="mb-24">
        <div className="relative h-[400px] overflow-hidden border border-white/10 group">
          <img 
            alt="Microscopic Analysis" 
            className="w-full h-full object-cover filter grayscale opacity-60 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-1000" 
            src="https://lh3.googleusercontent.com/aida/ADBb0ug3HW0NC0KrpGwFGGG2a5mugdhv1YcMjMZsstSw41OG1vj0XolwE7T8BINqnPPupyx4_bZdnybfOHolnhgjOnF6snB_2rpWlL52F9uxTEUwjtwFb8AH8LTqYJHDmHqzxAsff7pAoNM5MH26BIkPuOAQA9mPNn56jHkaBzACfrH_lF_PCopjFOQDJYXoizK8rpCzzxjb3prsBhMBpBczm2FfwaU7tkL-IiUbH2qscLsgM44cHpEINaMXIQ" 
          />
          <div className="absolute inset-0 bg-[#050505]/5 mix-blend-overlay"></div>
          <div className="absolute bottom-8 left-8 text-black bg-white px-4 py-2 border border-white/10 shadow-lg">
            <p className="font-mono text-xs uppercase tracking-widest font-bold">Fig 4.2 — Material Lattice Structure Mapping</p>
          </div>
        </div>
      </section>

      {/* Trajectory / Comparison */}
      <section className="mb-24">
        <h2 className="font-serif text-3xl mb-16 text-center text-white">Development & Systems Trajectory: <span className="italic">2024 to 2025</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-white/10 transform -translate-x-1/2"></div>
          
          {/* 2024 Side */}
          <div className="p-4 md:p-8 md:text-right">
            <span className="font-mono text-xs bg-white/10 text-white px-4 py-1 mb-6 inline-block tracking-widest uppercase">2024 Baseline</span>
            <h3 className="font-serif text-2xl mb-4 text-white">Foundation in Modeling</h3>
            <p className="font-sans text-sm text-[#c4c7c7] mb-8 max-w-sm md:ml-auto leading-relaxed">
              Focus on high-level abstraction with Arduino Mega and Simulink logic blocks. Understanding the physics of motor control.
            </p>
            <div className="flex flex-wrap md:justify-end gap-3">
              <span className="font-mono text-[10px] bg-white/5 border border-white/10 px-3 py-1 text-white tracking-widest">BLOCK LOGIC</span>
              <span className="font-mono text-[10px] bg-white/5 border border-white/10 px-3 py-1 text-white tracking-widest">PROTOTYPING</span>
            </div>
          </div>
          
          {/* 2025 Side */}
          <div className="p-4 md:p-8">
            <span className="font-mono text-xs bg-white text-black px-4 py-1 mb-6 inline-block tracking-widest uppercase font-bold text-center">2025 Advanced</span>
            <h3 className="font-serif text-2xl mb-4 text-white">Firmware Mastery</h3>
            <p className="font-sans text-sm text-[#c4c7c7] mb-8 max-w-sm leading-relaxed">
              Shift to register-level programming on STM32 platforms. Bare-metal RTOS development and high-frequency firmware optimization.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="font-mono text-[10px] bg-white/5 border border-white/10 px-3 py-1 text-white tracking-widest">BARE METAL</span>
              <span className="font-mono text-[10px] bg-white/5 border border-white/10 px-3 py-1 text-white tracking-widest">STM32 FIRMWARE</span>
            </div>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-16 md:py-24 border-t border-b border-white/10 mb-24">
        <blockquote className="max-w-4xl mx-auto text-center px-4">
          <Quote className="w-8 h-8 text-white/20 mb-8 mx-auto" />
          <p className="font-serif text-2xl md:text-3xl italic leading-relaxed text-white">
            "The transition from modeling in Simulink to architecting real-time firmware represents a fundamental shift from understanding <span className="not-italic font-normal text-brand-green">what</span> a system does to controlling <span className="not-italic font-normal text-brand-green">how</span> it communicates with the physical world."
          </p>
          <cite className="block mt-8 font-mono text-xs uppercase tracking-[0.2em] text-[#8e9191] font-style-normal">— Internship Synthesis</cite>
        </blockquote>
      </section>

      {/* Artifacts */}
      <section>
        <h2 className="font-serif text-3xl mb-12 text-center text-white">Technical Legitimacy & Artifacts</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Documentation Card */}
          <div className="group relative p-8 border border-white/10 bg-[#1e1f1f]/40 backdrop-blur-sm transition-all duration-300 hover:bg-[#1e1f1f]/60 hover:border-white/20">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-[#cc334d] opacity-80"></div>
            <h3 className="font-serif text-2xl mb-4 text-white">Executive Summary</h3>
            <p className="font-sans text-sm text-[#c4c7c7] mb-8 leading-relaxed">Extensive 75-page performance optimization and modeling report detailing the CVRDE internship outcomes.</p>
            
            <div className="relative aspect-video bg-white/5 border border-white/10 mb-8 overflow-hidden group/preview">
              <div className="absolute inset-0 flex flex-col p-6 opacity-40 group-hover/preview:opacity-60 transition-opacity">
                <div className="w-full h-2 bg-white/20 mb-3"></div>
                <div className="w-3/4 h-2 bg-white/10 mb-6"></div>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="h-12 bg-white/5"></div>
                  <div className="h-12 bg-white/5"></div>
                </div>
                <div className="w-full h-1 bg-white/5 mb-1"></div>
                <div className="w-full h-1 bg-white/5 mb-1"></div>
                <div className="w-2/3 h-1 bg-white/5"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-black/60 backdrop-blur-sm p-4 border border-white/10 flex items-center gap-3 shadow-2xl">
                  <FileText className="text-white w-6 h-6" />
                  <span className="font-mono text-xs uppercase tracking-widest text-white">Report_Preview.pdf</span>
                </div>
              </div>
            </div>
            
            <a href="https://drive.google.com/file/d/1VtIWDl7WusqaaC73FkN8zUTWiAWLQDE9/view?usp=sharing" target="_blank" rel="noreferrer" className="block w-full py-4 border border-white text-white font-mono text-sm uppercase tracking-widest text-center hover:bg-white hover:text-black transition-all">Download Report</a>
          </div>

          {/* Certification Card */}
          <div className="group relative p-8 border border-white/10 bg-[#1e1f1f]/40 backdrop-blur-sm transition-all duration-300 hover:bg-[#1e1f1f]/60 hover:border-white/20">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-[#10b981] opacity-80"></div>
            <h3 className="font-serif text-2xl mb-4 text-white">Internship Certification</h3>
            <p className="font-sans text-sm text-[#c4c7c7] mb-8 leading-relaxed">
              Official completion certificate from the Combat Vehicles Research and Development Establishment (CVRDE).
            </p>
            
            <div className="aspect-video bg-white/5 border border-dashed border-white/20 mb-8 flex items-center justify-center group-hover:border-white/40 transition-colors p-4">
              <img 
                alt="DRDO Internship Certificate" 
                className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105 filter grayscale hover:grayscale-0" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9jQwxsK2ohUDl-cNdprwTr4Cja7S7bOEApB5o80H9pAWWlWttl-WKu53NbKRx3JCccOoqCD0gNAS74lPHKtEp7H6_k2vhYrCh1ES4kq8ekUwJJ4dbNEoFh8BS0Zfgc7SPmlCNI4jZdA6AKSaVS8DxMwca12kdysHNxO7lfTUZ2KJOqXvEzSmt6xE_FGS_AJ6TfTFDHupBgXnPZwBKvIEwZELNj22AY7ZeLXXdJdEnpqka_u_vIWPctq7utfpE540-ZXzPuXAZ0ok" 
              />
            </div>
            
            <a href="https://lh3.googleusercontent.com/aida-public/AB6AXuC9jQwxsK2ohUDl-cNdprwTr4Cja7S7bOEApB5o80H9pAWWlWttl-WKu53NbKRx3JCccOoqCD0gNAS74lPHKtEp7H6_k2vhYrCh1ES4kq8ekUwJJ4dbNEoFh8BS0Zfgc7SPmlCNI4jZdA6AKSaVS8DxMwca12kdysHNxO7lfTUZ2KJOqXvEzSmt6xE_FGS_AJ6TfTFDHupBgXnPZwBKvIEwZELNj22AY7ZeLXXdJdEnpqka_u_vIWPctq7utfpE540-ZXzPuXAZ0ok" target="_blank" rel="noreferrer" className="block w-full py-4 border border-white text-white font-mono text-sm uppercase tracking-widest text-center hover:bg-white hover:text-black transition-all">View Certificate</a>
          </div>

        </div>
      </section>

    </div>
  );
}
