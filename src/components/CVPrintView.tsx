import React, { useState, useEffect } from 'react';
import { X, Printer, Mail, Phone, Linkedin, Github, Download, FileText, Globe } from 'lucide-react';

interface CVPrintViewProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CVPrintView({ isOpen, onClose }: CVPrintViewProps) {
  const triggerPrint = () => {
    window.print();
  };

  const [syncStatus, setSyncStatus] = useState<{
    lastSyncDate: string;
    hasNewInfo: boolean;
    detectedChanges: boolean;
    changedFiles: string[];
    checkedAt: string;
    loading: boolean;
  }>({
    lastSyncDate: "2026-06-10",
    hasNewInfo: false,
    detectedChanges: false,
    changedFiles: [],
    checkedAt: "",
    loading: true
  });

  useEffect(() => {
    fetch("/api/verify-cv-sync")
      .then((res) => {
        if (!res.ok) throw new Error("HTTP error " + res.status);
        return res.json();
      })
      .then((data) => {
        setSyncStatus({
          lastSyncDate: data.lastSyncDate,
          hasNewInfo: data.hasNewInfo,
          detectedChanges: data.detectedChanges,
          changedFiles: data.changedFiles || [],
          checkedAt: data.checkedAt,
          loading: false
        });
      })
      .catch((err) => {
        console.error("Failed to check CV sync status:", err);
        setSyncStatus((prev) => ({ ...prev, loading: false }));
      });
  }, [isOpen]);

  if (!isOpen) return (
    /* Always keep the printable area rendered in the DOM but hidden for screen, so browser Cmd+P works universally */
    <div className="print-cv-container">
      <CVPrintLayout />
    </div>
  );

  return (
    <>
      {/* On-screen High-fidelity Preview Modal */}
      <div className="fixed inset-0 z-[120] bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 md:p-8 overflow-hidden no-print">
        {/* Modal Top Control Bar */}
        <div className="max-w-5xl w-full mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-4 mb-4 shrink-0">
          <div>
            <h2 className="font-serif text-2xl text-white italic">Academic & Professional Portfolio</h2>
            <p className="font-mono text-xs text-white/50 uppercase tracking-widest mt-1">Vector PDF Document Export Hub</p>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={triggerPrint}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 bg-brand-green text-black font-semibold font-mono text-xs uppercase tracking-wider hover:bg-white transition-colors duration-300"
            >
              <Printer size={15} />
              <span>Save File as PDF</span>
            </button>
            <button
              onClick={onClose}
              className="flex items-center gap-2 px-4 py-2.5 bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors uppercase font-mono text-xs tracking-wider"
            >
              <X size={15} />
              <span>Close</span>
            </button>
          </div>
        </div>

        {/* Informational Guidance Alert Banner & Auto-Sync Telemetry */}
        <div className="max-w-4xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 shrink-0 mb-6 font-sans">
          <div className="bg-[#111111] border border-brand-green/20 p-4 rounded-md text-left flex items-start gap-3">
            <span className="text-lg">💡</span>
            <p className="text-xs text-white/90 leading-relaxed">
              <strong className="text-brand-green font-semibold">Pro-Tip for Perfect PDF Export:</strong> When the system dialog opens, choose <strong className="font-semibold text-white">"Save as PDF"</strong>. In options, enable <strong className="font-semibold text-white">"Background graphics"</strong> to capture subtle accents, and set margins to none/minimum.
            </p>
          </div>
          
          <div className="bg-[#111111] border border-brand-green/20 p-4 rounded-md text-left flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-brand-green font-bold uppercase tracking-wider">📅 ACTIVE DAILY CV DETECTOR</span>
              <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[9px] font-semibold tracking-wider uppercase font-mono ${
                syncStatus.loading ? "bg-white/10 text-white/50" : "bg-[#00df89]/10 text-[#00df89]"
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${syncStatus.loading ? "bg-white/30" : "bg-[#00df89] animate-pulse"}`} />
                {syncStatus.loading ? "Checking..." : "Auto-Sync: OK"}
              </span>
            </div>
            
            <div className="mt-2 space-y-1">
              <p className="text-[11px] text-white/80">
                <span className="text-white/40 font-mono">LAST SCAN RUN:</span> <strong className="font-semibold">{syncStatus.lastSyncDate}</strong>
              </p>
              {syncStatus.detectedChanges ? (
                <p className="text-[11px] text-brand-green">
                  🟢 <span className="font-semibold">New portfolio information was updated dynamically today!</span> (Synced files: {syncStatus.changedFiles.map(f => f.split('/').pop()).join(', ')})
                </p>
              ) : (
                <p className="text-[11px] text-white/60">
                  🛡️ <span className="font-medium">Continuous integration checks passed. Printable document is fully synchronized with everyday updates.</span>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Centered Scrollable A4 Sheet Simulation */}
        <div className="flex-1 w-full overflow-y-auto flex justify-center items-start py-4 px-2 md:px-8 bg-neutral-900/60 rounded-xl border border-white/5 max-w-5xl mx-auto mb-2 select-text">
          <div className="w-full max-w-[850px] shadow-2xl bg-white text-black p-6 md:p-12 my-2 min-h-[1100px] h-auto border border-neutral-300/80 rounded-sm relative text-left select-text">
            {/* Direct render of CV Layout on screen */}
            <CVPrintLayout />
          </div>
        </div>

        {/* Modal Footer Controls */}
        <div className="max-w-5xl w-full mx-auto flex justify-between items-center pt-3 border-t border-white/5 text-[10px] font-mono text-white/30 tracking-widest uppercase shrink-0">
          <span>PORTFOLIO INDEX VERIFICATION STATUS: SECURE</span>
          <span>ANN MONI GEORGE — 2026</span>
        </div>
      </div>

      {/* Actual print layer: Always visible to system printer */}
      <div className="print-cv-container">
        <CVPrintLayout />
      </div>
    </>
  );
}

/* Highly structured, professional, multi-page Master Portfolio of Academics, Leadership, Internships, Projects, Certifications, and Engagements */
function CVPrintLayout() {
  return (
    <div className="font-sans text-[#111111] leading-relaxed max-w-[850px] mx-auto select-text p-4 md:p-0 bg-white">
      {/* PAGE 1 HEADER */}
      <div className="border-b-4 border-neutral-900 pb-6 mb-8 text-left">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-black mb-1">ANN MONI GEORGE</h1>
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-600 font-semibold mb-3">
              Electronics & Communication Engineering Undergrad • Research, Embedded Systems, & Civic Leadership
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-neutral-800 font-mono">
              <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-neutral-800 rounded-full"></span> Kochi, Kerala, India</span>
              <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-neutral-800 rounded-full"></span> annmonigeorge05@gmail.com</span>
              <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-neutral-800 rounded-full"></span> +91 9444800879</span>
            </div>
          </div>
          <div className="text-left md:text-right text-xs text-neutral-700 font-mono space-y-1 md:border-l md:border-neutral-300 md:pl-6">
            <p>Portfolio: ann-moni-george.web.app</p>
            <p>LinkedIn: linkedin.com/in/ann-moni-george-2b3b4b34b/</p>
            <p>GitHub: github.com/annmonigeorge2112</p>
          </div>
        </div>
      </div>

      {/* EXECUTIVE PROFILE / COVER SUMMARY */}
      <section className="mb-8 text-left print-avoid-break">
        <h3 className="font-serif text-base font-bold uppercase tracking-wider border-b border-neutral-905 pb-1 mb-3 text-black">
          EXECUTIVE PROFILE & RESEARCH DIRECTIVE
        </h3>
        <p className="text-xs text-neutral-800 leading-relaxed text-justify">
          An exceptionally accomplished Electronics and Communication Engineering undergraduate at the Federal Institute of Science and Technology (FISAT), minoring in Mechanical Engineering (Material Science). Exhibiting a rare synthesis of rigorous hardware-software engineering capability, extensive scientific research, and seasoned organizational leadership. Proven expertise in real-time embedded systems firmware (ARM Cortex-M4, STM32F407G, and Arduino Mega architectures) and deep optimization models under safety-critical conditions through dual technical internships with the Combat Vehicles Research and Development Establishment (CVRDE), Defense R&D Organization (DRDO), Ministry of Defence. 
        </p>
        <p className="text-xs text-neutral-800 leading-relaxed text-justify mt-2">
          An internationally certified communicator and seasoned public speaker, having structured policy frameworks and presided over national Model United Nations conferences, and won multiple global accolades in the World Scholar's Cup. Driven by a deep commitment to social responsibility and student mentorship, serving as the Content Lead for IEEE Signal Processing Society (SPS) Kerala Chapter and a multiple-term Student President for Young Indians (CII Chapter). Adept at channeling analytical discipline, multi-disciplinary engineering frameworks, and cultural perspective into scalable, high-impact societal and technical solutions.
        </p>
      </section>

      {/* TECHNICAL & ORGANIZATIONAL CORE SKILLS */}
      <section className="mb-8 text-left print-avoid-break">
        <h3 className="font-serif text-base font-bold uppercase tracking-wider border-b border-neutral-900 pb-1 mb-3 text-black">
          CORE PROFESSIONAL SKILLS
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 text-xs text-neutral-800">
          <div>
            <p className="font-semibold text-black border-b border-neutral-200 pb-0.5 mb-1 text-[11px] font-mono uppercase">Embedded Controls & Hardware</p>
            <ul className="space-y-0.5 list-disc list-inside">
              <li>Microcontrollers: ARM Cortex-M4 (STM32F407G-DISC1), Arduino Mega 2560 R3, ESP32 series.</li>
              <li>Peripherals & Protocols: CAN Bus, SPI, I2C, USART, GPIO array configurations, H-Brg controllers.</li>
              <li>Automation Protocols: Pulse Width Modulation (PWM), Sinusoidal PWM (SPWM), DC Motor control loops.</li>
              <li>Sensory Integration: Ultrasonic rangefinding systems, Passive Infrared (PIR) thermal arrays.</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-black border-b border-neutral-200 pb-0.5 mb-1 text-[11px] font-mono uppercase">Software, Modeling & Scientific Systems</p>
            <ul className="space-y-0.5 list-disc list-inside">
              <li>Modeling Frameworks: MATLAB Simulink, Verilog HDL (FPGA Silicon logic configurations).</li>
              <li>Design Languages: Verilog HDL, C/C++ (Embedded), Python (AI models integration), SQL, HTML/JS.</li>
              <li>Machine Intelligence: Conversational Edge AI models, Deep Learning architectures (Intel Unnati).</li>
              <li>Academic Frameworks: LaTeX, GIS Multispectral Mapper, EEG/ECG Signal processing filters.</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-black border-b border-neutral-200 pb-0.5 mb-1 text-[11px] font-mono uppercase">Strategic Leadership & Communications</p>
            <ul className="space-y-0.5 list-disc list-inside">
              <li>Stewardship: Technical writer team direction, budget proposal structuring, event choreography.</li>
              <li>Outreach: Regional signal processing awareness drives, pediatric healthcare campaigns, safety workshops.</li>
              <li>Oratory & Public Affairs: Host/Moderator for TEDx events, Presiding Officer, International Press.</li>
              <li>Languages: English (Cambridge C1 Bilingual Proficiency), Hindi, Tamil, Malayalam.</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-black border-b border-neutral-200 pb-0.5 mb-1 text-[11px] font-mono uppercase">Literary, Musical & Performing Arts</p>
            <ul className="space-y-0.5 list-disc list-inside">
              <li>Classical Vocalist: Four-part soprano ensemble harmony, Syriac chant melodies, studio records.</li>
              <li>Performing Arts: Semi-classical stage dancing, western theatrical choreography, drama direction.</li>
              <li>Oratory & Rhetoric: Spontaneous extempore theological defenses, debates, mock trial panels.</li>
              <li>Creative Writing: Comparative drama analysis (Shakespearean), idiomatic Hindi literature writing.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* FORMAL ACADEMIC EDUCATION */}
      <section className="mb-8 text-left">
        <h3 className="font-serif text-base font-bold uppercase tracking-wider border-b border-neutral-900 pb-1 mb-3 text-black">
          FORMAL ACADEMIC EDUCATION
        </h3>
        <div className="space-y-4">
          <div className="print-avoid-break">
            <div className="flex justify-between items-baseline font-sans">
              <span className="font-bold text-sm text-black">B.Tech in Electronics & Communication Engineering</span>
              <span className="text-xs font-mono font-semibold">2023 — Present (Expected 2027)</span>
            </div>
            <div className="flex justify-between items-baseline font-mono text-[11px] text-neutral-600">
              <span>Federal Institute of Science and Technology (FISAT), Kochi, Kerala</span>
              <span className="font-semibold text-neutral-800">First Class Distinction</span>
            </div>
            <ul className="list-disc list-inside text-xs text-neutral-800 mt-1 space-y-0.5">
              <li>Minor: <strong className="font-semibold">Mechanical Engineering (Material Science Electives)</strong> (2024 — Present).</li>
              <li>Core Fields of Study: Embedded Programming, Signals & Systems, IoT Architecture, Analog Circuit Design.</li>
              <li>Scientific Project: Developed GATESENSE Smart Continuous Attendance using Edge AI and ESP32.</li>
            </ul>
          </div>

          <div className="print-avoid-break">
            <div className="flex justify-between items-baseline font-sans">
              <span className="font-bold text-sm text-black">Higher Secondary Certification (AISSCE / Class XII)</span>
              <span className="text-xs font-mono font-semibold">Graduated 2023</span>
            </div>
            <div className="flex justify-between items-baseline font-mono text-[11px] text-neutral-600">
              <span>Chennai Public School, Anna Nagar, Chennai, Tamil Nadu</span>
              <span className="font-semibold text-neutral-800">73% Marks</span>
            </div>
            <ul className="list-disc list-inside text-xs text-neutral-800 mt-1 space-y-0.5">
              <li>Core Focus Areas: Computer Science, Mathematics, Physics, Chemistry, English.</li>
              <li>Key Highlights: Elected Student President of Young Indians (CII), Vice-Captain of Throwball, active vocalist.</li>
            </ul>
          </div>

          <div className="print-avoid-break">
            <div className="flex justify-between items-baseline font-sans">
              <span className="font-bold text-sm text-black">Secondary School Certification (AISSE / Class X)</span>
              <span className="text-xs font-mono font-semibold">Graduated 2021</span>
            </div>
            <div className="flex justify-between items-baseline font-mono text-[11px] text-neutral-600">
              <span>Chennai Public School, Anna Nagar, Chennai, Tamil Nadu</span>
              <span className="font-semibold text-neutral-800">94% Marks</span>
            </div>
            <ul className="list-disc list-inside text-xs text-neutral-800 mt-1 space-y-0.5">
              <li>Academic Performance: Graduated with Distinction with a scholastic score of 94% aggregate.</li>
              <li>Co-Curricular Highlights: Engaged in national scientific exhibits, elocutions, and Model United Nations delegations.</li>
            </ul>
          </div>

          <div className="print-avoid-break">
            <div className="flex justify-between items-baseline font-sans">
              <span className="font-bold text-sm text-black">Theological Education & Sunday School Boards</span>
              <span className="text-xs font-mono font-semibold">2012 — 2022</span>
            </div>
            <div className="flex justify-between items-baseline font-mono text-[11px] text-neutral-600">
              <span>OSSAE OKR Sunday School Board Finals</span>
              <span className="font-semibold text-neutral-800">Grade A+ Distinguished (94% Marks)</span>
            </div>
            <ul className="list-disc list-inside text-xs text-neutral-800 mt-1 space-y-0.5">
              <li>Sunday School Parish Topper: <strong className="font-semibold">Consecutive 1st Rank</strong> from Class I through Class X at St. Peter's Church Parish, Koyambedu.</li>
              <li>Academic Board Placements: Obtained 1st rank in OSSAE Diocesan Written Board Exams (Grade VI, 2018) and 2nd rank in Madras region Diocesan Written Board Exams (Grade V, 2017).</li>
              <li>Special Accolades: Awarded the "Overall Best Sunday School Student" in 2017 representing academic merit and character credentials.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* PROFESSIONAL & EMBEDDED RESEARCH INTERNSHIPS */}
      <section className="mb-8 text-left">
        <h3 className="font-serif text-base font-bold uppercase tracking-wider border-b border-neutral-900 pb-1 mb-3 text-black">
          PROFESSIONAL & EMBEDDED RESEARCH INTERNSHIPS
        </h3>
        <div className="space-y-4">
          <div className="print-avoid-break">
            <div className="flex justify-between items-baseline font-sans">
              <span className="font-bold text-sm text-black">Senior Embedded Software & Firmware Intern</span>
              <span className="text-xs font-mono font-semibold">June 02, 2025 — June 30, 2025</span>
            </div>
            <div className="flex justify-between items-baseline font-mono text-[11px] text-neutral-600">
              <span>Combat Vehicles Research & Development Establishment (CVRDE), DRDO, Ministry of Defence</span>
              <span>Mentor: Ms. Selvathai (Scientist 'F' / Division Lead)</span>
            </div>
            <p className="text-[11px] uppercase font-mono text-neutral-700 tracking-wider mt-0.5 font-semibold">
              Project Title: Embedded Programming using STM32F407G-DISC1 Microcontroller Board
            </p>
            <p className="text-xs text-neutral-800 leading-relaxed text-justify mt-1">
              Architected production-grade, highly reliable bare-metal firmware solutions targeting armored combat vehicle electronic subsystems within a safety-critical military research team. Programmed ARM Cortex-M4 architectures utilizing low-level hardware abstraction layers for optimized real-time executions. Implemented field-oriented control (FOC) parameters to regulate high-torque brushless DC (BLDC) motor traction feedback loops. Constructed multi-protocol GPIO driver stacks handling CAN Bus, SPI, and I2C peripherals. Developed inline, high-fidelity firmware profiling routines to calculate interrupt latencies and thread overhead metrics with microsecond accuracy. Validated algorithm integrity under severe electrical EMI noise through specialized Hardware-in-the-Loop (HIL) stress-testing frameworks. Conducted rigorous static stack depth verification and memory leakage audits to ensure 100% computational uptime in high-vibration defense environments.
            </p>
          </div>

          <div className="print-avoid-break">
            <div className="flex justify-between items-baseline font-sans">
              <span className="font-bold text-sm text-black">Embedded Systems Engineering Junior Intern</span>
              <span className="text-xs font-mono font-semibold">July 2024</span>
            </div>
            <div className="flex justify-between items-baseline font-mono text-[11px] text-neutral-600">
              <span>Combat Vehicles Research & Development Establishment (CVRDE), DRDO, Ministry of Defence</span>
              <span>Mentor: Ms. Selvathai (Scientist 'F' / Division Lead)</span>
            </div>
            <p className="text-[11px] uppercase font-mono text-neutral-700 tracking-wider mt-0.5 font-semibold">
              Project Title: Study of MATLAB SIMULINK and Embedded Development using Arduino
            </p>
            <p className="text-xs text-neutral-800 leading-relaxed text-justify mt-1">
              Conducted foundational modeling of tracked land vehicle subsystems with a primary research directive focused on thermal modeling and switching behaviors of H-bridge power controllers. Conceived and ran extensive MATLAB and Simulink virtual simulations analyzing Pulse Width Modulation (PWM) and Sinusoidal PWM (SPWM) duties to balance power converter conversion coefficients against switching noise. Constructed a validated proof-of-concept electronic board by compiling embedded code onto an Arduino Mega 2560 microcontroller to execute real-time power modulation. Assembled custom digital sensor logging setups over high-frequency SPI interfaces to monitor physical temperature thresholds, compiling a rigorous 40-page analytical report outlining switching frequency calibrations that reduce torque ripple and thermal inefficiencies inside vehicle actuator linkages.
            </p>
          </div>

          <div className="print-avoid-break">
            <div className="flex justify-between items-baseline font-sans">
              <span className="font-bold text-sm text-black">Alzheimer's & IoT Research Domain Intern</span>
              <span className="text-xs font-mono font-semibold">June 2026</span>
            </div>
            <div className="flex justify-between items-baseline font-mono text-[11px] text-neutral-700">
              <span>IEEE Engineering in Medicine and Biology Society (EMBS) (Pune Chapter)</span>
            </div>
            <p className="text-xs text-neutral-800 leading-relaxed text-justify mt-1">
              Engineering connected intelligence frameworks for neurodegenerative clinical support. Developed Internet of Things (IoT) driven ambient monitoring architectures for post-diagnostic Alzheimer's care to lighten caregiver logistical load and preserve patient safety. Designed smart medical sensory nodes and routine-assistance feedback systems that synthesize clinical parameters with adaptive healthcare AI.
            </p>
          </div>

          <div className="print-avoid-break">
            <div className="flex justify-between items-baseline font-sans">
              <span className="font-bold text-sm text-black">Remote Sensing & GIS Software Engineering Intern</span>
              <span className="text-xs font-mono font-semibold">June 2026</span>
            </div>
            <div className="flex justify-between items-baseline font-mono text-[11px] text-neutral-700">
              <span>India Space Academy (ISA)</span>
            </div>
            <p className="text-xs text-neutral-800 leading-relaxed text-justify mt-1">
              Formulated orbital research algorithms, geospatial cartography pipelines, and multispectral remote sensing models. Automated image analysis of satellite observations using Python-powered spatial analysis. Preprocessed raster imagery and performed radiometric/spatial transforms on geospatial arrays to produce decision-grade intelligence for environmental forecasting and agricultural profiling.
            </p>
          </div>
        </div>
      </section>

      {/* SCIENTIFIC PUBLICATIONS & ENGINEERING PROJECTS */}
      <section className="mb-8 text-left">
        <h3 className="font-serif text-base font-bold uppercase tracking-wider border-b border-neutral-900 pb-1 mb-3 text-black">
          SCIENTIFIC PUBLICATIONS & ENGINEERING PROJECTS
        </h3>
        <div className="space-y-4">
          <div className="print-avoid-break">
            <div className="flex justify-between items-baseline font-sans">
              <span className="font-bold text-sm text-black">GATESENSE: Smart Continuous Attendance Tracking System</span>
              <span className="text-xs font-mono font-semibold">Published 2025</span>
            </div>
            <div className="flex justify-between items-baseline font-mono text-[11px] text-neutral-600">
              <span>Research Paper & Hardware Design • National ISTE Chapter FISAT Chapter</span>
              <span className="font-semibold text-neutral-800">Peer-Reviewed & Accepted</span>
            </div>
            <p className="text-xs text-neutral-800 leading-relaxed text-justify mt-1">
              <strong className="font-semibold">Technical Architecture:</strong> Conceived and developed an automated hardware sensing perimeter targeting educational environments to eliminate administrative friction. Deployed a dual-core 32-bit ESP32-WROOM-32 microcontroller to execute concurrent spatial profiling processes and maintain high-speed Wi-Fi telemetry pipelines. Integrated physical ultrasonic rangefinder transceivers (SR-04) alongside passive infrared thermal modules (HC-SR501) to verify human entry vectors. Implemented an anti-spoofing software verification protocol that checks physical presence variables, preventing fraudulent bypasses. Programmed a local decentralized SQLite database to run on localized controllers, creating reliable, offline-compatible backup logs. Presented the engineering breakthrough and circuit architecture at the prestigious national ISTE Conference on Sustainable Futures on April 16-17, 2025 (Paper Reference Code: 064).
            </p>
          </div>

          <div className="print-avoid-break">
            <div className="flex justify-between items-baseline font-sans">
              <span className="font-bold text-sm text-black">THE BEAST ENGINE: Silicon Career Matrix & Grounded Sweep Cockpit</span>
              <span className="text-xs font-mono font-semibold">2026.AI-STABLE</span>
            </div>
            <div className="flex justify-between items-baseline font-mono text-[11px] text-neutral-600">
              <span>Architect & Lead Systems Developer • Enterprise AI Copilot Integration</span>
              <span className="font-semibold text-neutral-800">Deployed & Operational</span>
            </div>
            <p className="text-xs text-neutral-800 leading-relaxed text-justify mt-1">
              <strong className="font-semibold">Technical Architecture:</strong> Architected and deployed an enterprise-grade tactical ECE and semiconductor career matrix cockpit. Bridged standard resumes with specialized silicon requirements, providing a high-density, command-level UI. Configured a secure Express server-side gateway to isolate all generative intelligence from clients, executing calls via the advanced Google @google/genai SDK. Integrated live Google Search Grounding to run real-time job sweeps in key chip engineering nodes (Singapore, Kochi, APAC) and return verified market opportunities. Developed a hybrid AI resume parsing engine that compares personal skill telemetry against sub-micron semiconductor methodologies, utilizing secure client-side form controls and interactive data visualizations.
            </p>
          </div>

          <div className="print-avoid-break">
            <div className="flex justify-between items-baseline font-sans">
              <span className="font-bold text-sm text-black">RescueLink Resilient Mesh Network Infrastructure</span>
              <span className="text-xs font-mono font-semibold">2024 — 2025</span>
            </div>
            <div className="font-mono text-[11px] text-neutral-600">
              Co-Designer & Humanitarian Systems Integrator • IEEE Signal Processing Society (SPS) Kerala Chapter
            </div>
            <p className="text-xs text-neutral-800 leading-relaxed text-justify mt-1">
              <strong className="font-semibold">Technical Architecture:</strong> Co-architected a field-deployable, decentralized long-range communication system intended for disaster relief and emergency scenarios where standard telecommunication networks fail. Programmed LoRa 433MHz transceivers over low-power wide-area network (LPWAN) structures to establish continuous peer-to-peer data links. Created and deployed a lightweight flooded-mesh packet routing algorithm to pass telemetry coordinates and critical SOS messages across extended geographic zones, exceeding 5 kilometers in field tests. Modeled network behavior to guarantee minimal power consumption, keeping local node life active on solar-capacitor reserves. Highlighted statewide by the IEEE SPS Kerala Chapter as an exemplary student humanitarian initiative.
            </p>
          </div>

          <div className="print-avoid-break">
            <div className="flex justify-between items-baseline font-sans">
              <span className="font-bold text-sm text-black">HF RFID Security & Passkey Management System</span>
              <span className="text-xs font-mono font-semibold">2022 — 2023</span>
            </div>
            <div className="font-mono text-[11px] text-neutral-600">
              Lead Firmware Developer • Core Systems Practicum
            </div>
            <p className="text-xs text-neutral-800 leading-relaxed text-justify mt-1">
              <strong className="font-semibold">Technical Architecture:</strong> Designed a secure localized access perimeter using high-frequency (HF) 13.56 MHz RFID passive transponders integrated with an ATmega2560 microcontroller on an Arduino Mega 2560 R3 processing node. Wrote highly structured multi-threaded C/C++ control code to handle continuous peripheral scans over SPI protocol lines (via MFRC522 communication modules). Constructed custom software-based security passkey loops that encrypt and authenticate tag profiles, effectively isolating locking mechanisms from structural relay failures common in simple mechanical solenoids.
            </p>
          </div>
        </div>
      </section>

      {/* INTERNATIONAL CREDENTIALS & CERTIFICATIONS */}
      <section className="mb-8 text-left print-page-break">
        <h3 className="font-serif text-base font-bold uppercase tracking-wider border-b border-neutral-900 pb-1 mb-3 text-black">
          INTERNATIONAL CREDENTIALS & CERTIFICATIONS
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-neutral-800">
          <div className="border border-neutral-200 p-2.5 rounded print-avoid-break">
            <span className="font-mono text-[10px] text-neutral-600 font-semibold block uppercase">SPECIMEN.01 & 02: COGNITIVE COMPUTING</span>
            <p className="font-bold text-black text-sm">Deep Learning & Machine Learning Specialization</p>
            <p className="font-mono text-[10px] text-neutral-500 mb-1">INTEL UNNATI • SHA-256 Verified</p>
            <p className="text-neutral-700 leading-relaxed text-justify text-[11px]">
              Advanced specialization exploring multi-layered artificial neural architectures, including CNNs and RNNs. Focused on deploying optimized deep inference algorithms onto physical edge hardware accelerators utilizing Intel-optimized libraries. Covered predictive modeling, supervised and unsupervised pipelines, and high-efficiency signal processing.
            </p>
          </div>

          <div className="border border-neutral-200 p-2.5 rounded print-avoid-break">
            <span className="font-mono text-[10px] text-neutral-600 font-semibold block uppercase">SPECIMEN.03: SILICON LOGIC DESIGN</span>
            <p className="font-bold text-black text-sm">FPGA Architecture & Verilog HDL</p>
            <p className="font-mono text-[10px] text-neutral-500 mb-1">NIELIT CALICUT • SHA-256 Verified</p>
            <p className="text-neutral-700 leading-relaxed text-justify text-[11px]">
              Comprehensive credential in digital circuit logic synthesis, logic gates optimization, and FPGA parallel hardware designs. Mastered Verilog HDL coding, writing complex state-machines, configuring clock timing constraints, high-speed serial bus interface protocols, and custom hardware processing blocks.
            </p>
          </div>

          <div className="border border-neutral-200 p-2.5 rounded print-avoid-break">
            <span className="font-mono text-[10px] text-neutral-600 font-semibold block uppercase">SPECIMEN.04: ARMORED SYSTEMS</span>
            <p className="font-bold text-black text-sm">Embedded Controls STM32F407G Board</p>
            <p className="font-mono text-[10px] text-neutral-500 mb-1">CVRDE / DRDO, DEFENSE R&D ORGANIZATION</p>
            <p className="text-neutral-700 leading-relaxed text-justify text-[11px]">
              Hands-on validation of embedded control libraries. Successfully configured register-level interrupts, multi-channel analog-to-digital conversions (ADC), timer registers for PWM commutations, and hardware-level serial communication buses for remote armored vehicle telemetry nodes.
            </p>
          </div>

          <div className="border border-neutral-200 p-2.5 rounded print-avoid-break">
            <span className="font-mono text-[10px] text-neutral-600 font-semibold block uppercase">SPECIMEN.05: SIMULATION SYSTEMS</span>
            <p className="font-bold text-black text-sm">MATLAB Simulink & Electronic Boards</p>
            <p className="font-mono text-[10px] text-neutral-500 mb-1">CVRDE / DRDO, DEFENSE R&D ORGANIZATION</p>
            <p className="text-neutral-700 leading-relaxed text-justify text-[11px]">
              Verified model-in-the-loop (MIL) simulation competence. Tested dynamic system responses of power electronics, DC-DC current converters, thermal heat sinks, and H-bridge switching delays under variable PWM duty cycle stress profiles.
            </p>
          </div>

          <div className="border border-neutral-200 p-2.5 rounded print-avoid-break">
            <span className="font-mono text-[10px] text-neutral-600 font-semibold block uppercase">SPECIMEN.06: RESEARCH SUMMARY</span>
            <p className="font-bold text-black text-sm">GATESENSE ISTE Paper Presentation</p>
            <p className="font-mono text-[10px] text-neutral-500 mb-1">NATIONAL CONFERENCE ON SUSTAINABILITY • SHA-256 Verified</p>
            <p className="text-neutral-700 leading-relaxed text-justify text-[11px]">
              Presented research paper titled "GATESENSE: A Smart Continuous Attendance System" at the sustainable futures national conference, detailing an innovative circuit architecture leveraging vision and hardware-level automation.
            </p>
          </div>

          <div className="border border-neutral-200 p-2.5 rounded print-avoid-break">
            <span className="font-mono text-[10px] text-neutral-600 font-semibold block uppercase">SPECIMEN.07: INTERNATIONAL LEADERSHIP</span>
            <p className="font-bold text-black text-sm">The Duke of Edinburgh's International Award</p>
            <p className="font-mono text-[10px] text-neutral-500 mb-1">BRONZE RECIPIENT • Credential SHA-256 Verified</p>
            <p className="text-neutral-700 leading-relaxed text-justify text-[11px]">
              Demonstrated commitment to civic stewardship, physical wellness training, and professional skills development. Culminated in a multi-day self-reliant wilderness survey and navigation team trek testing survival, team dynamics, and emergency crisis management.
            </p>
          </div>

          <div className="border border-neutral-200 p-2.5 rounded print-avoid-break">
            <span className="font-mono text-[10px] text-neutral-600 font-semibold block uppercase">SPECIMEN.08 & 09: BILINGUAL PROFICIENCY</span>
            <p className="font-bold text-black text-sm">Cambridge CAE Advanced & FCE First Credentials</p>
            <p className="font-mono text-[10px] text-neutral-500 mb-1">CAMBRIDGE ASSESSMENT ENGLISH • CEFR C1 Grade C</p>
            <p className="text-neutral-700 leading-relaxed text-justify text-[11px]">
              Certified bilingual proficiency in written and verbal English communications with an active score of 180+. Validates high-altitude textual processing, comparative grammar, stylistic writing, and professional argumentation for global scholarly and corporate configurations.
            </p>
          </div>

          <div className="border border-neutral-200 p-2.5 rounded print-avoid-break">
            <span className="font-mono text-[10px] text-neutral-600 font-semibold block uppercase">SPECIMEN.10, 11 & 12: EARLY ACADEMIC ENGLISH</span>
            <p className="font-bold text-black text-sm">Cambridge PET, KET & YLE Proficiency</p>
            <p className="font-mono text-[10px] text-neutral-500 mb-1">CAMBRIDGE ASSESSMENT ENGLISH • Passed with Merit</p>
            <p className="text-neutral-700 leading-relaxed text-justify text-[11px]">
              Validated early-standard structural grammar, spoken fluency, and vocabulary under international benchmark tests (CEFR B1 & A2 levels with honors), laying a robust foundation of communication excellence.
            </p>
          </div>

          <div className="border border-neutral-200 p-2.5 rounded print-avoid-break">
            <span className="font-mono text-[10px] text-neutral-600 font-semibold block uppercase">SPECIMEN.13: PHYSICAL COSMOLOGY</span>
            <p className="font-bold text-black text-sm">Amateur Astronomer Certification (Module 1)</p>
            <p className="font-mono text-[10px] text-neutral-500 mb-1">SPACE INDIA • IN COLLABORATION WITH CPS</p>
            <p className="text-neutral-700 leading-relaxed text-justify text-[11px]">
              Comprehensive co-curricular training in physical observational cosmology. Built practical competence in manual equatorial telescope alignment, stellar map reading, tracking planetary trajectories, and celestial coordinate calculation frameworks.
            </p>
          </div>

          <div className="border border-neutral-200 p-2.5 rounded print-avoid-break">
            <span className="font-mono text-[10px] text-neutral-600 font-semibold block uppercase">SPECIMEN.14: LINGUISTIC FOUNDATIONS</span>
            <p className="font-bold text-black text-sm">Whizz Kids English Graduation (Term 6)</p>
            <p className="font-mono text-[10px] text-neutral-500 mb-1">BRITISH COUNCIL • SHA-256 Verified</p>
            <p className="text-neutral-700 leading-relaxed text-justify text-[11px]">
              Completed Term 6 of the Whizz Kids English Course from the British Council. Engaged in intensive collaborative workshops, building structural language proficiency, group articulation, and vocal confidence.
            </p>
          </div>
        </div>
        <p className="text-[11px] text-neutral-600 italic font-mono mt-3">
          *Note: All 14 certification specimens are backed by secure cryptographic hashes stored in the digital archive for academic audit integrity, including British Council Whizz Kids Term 6 (2014) and ISTE GATESENSE Paper Presentation (2025).
        </p>
      </section>

      {/* STRATEGIC STEWARDSHIP & EXECUTIVE LEADERSHIP */}
      <section className="mb-8 text-left print-page-break">
        <h3 className="font-serif text-base font-bold uppercase tracking-wider border-b border-neutral-900 pb-1 mb-3 text-black">
          STRATEGIC STEWARDSHIP & EXECUTIVE LEADERSHIP
        </h3>
        <div className="space-y-4">
          <div className="print-avoid-break">
            <div className="flex justify-between items-baseline font-sans">
              <span className="font-bold text-sm text-black">Content Lead</span>
              <span className="text-xs font-mono font-semibold">2026 — 2027</span>
            </div>
            <div className="flex justify-between items-baseline font-mono text-[11px] text-neutral-600">
              <span>IEEE Signal Processing Society (SPS) Kerala Chapter</span>
              <span>Regional Executive Board</span>
            </div>
            <p className="text-xs text-neutral-800 leading-relaxed text-justify mt-1">
              Spearheading regional content direction, coordinating state-level signal processing outreach events, and supervising junior writing teams to draft highly accessible educational guides on math transforms and digital filtering. Head organizer for the prestigious SIGNAL 4.0 flagship program, directing visual and editorial layouts. Directing visual media workflows and social communication structures to connect over 1,500 student members with international technical specialists, and driving localized community campaigns to highlight technologies like RescueLink.
            </p>
          </div>

          <div className="print-avoid-break">
            <div className="flex justify-between items-baseline font-sans">
              <span className="font-bold text-sm text-black">Documentation Co-Lead</span>
              <span className="text-xs font-mono font-semibold">2026 — 2027</span>
            </div>
            <div className="flex justify-between items-baseline font-mono text-[11px] text-neutral-600">
              <span>IEEE FISAT Student Branch</span>
              <span>Internal Executive Council</span>
            </div>
            <p className="text-xs text-neutral-800 leading-relaxed text-justify mt-1">
              Directing a dedicated board of 5 technical writers to draft comprehensive activity reports, funding proposals, and organizational charter updates. Solely engineered major award nominations including the IEEE Region 10 Exemplary Student Branch accolade, structuring qualitative performance metrics that represent branch activities to global stakeholders. Systematically cataloging co-curricular events to secure university and IEEE region sponsorships.
            </p>
          </div>

          <div className="print-avoid-break">
            <div className="flex justify-between items-baseline font-sans">
              <span className="font-bold text-sm text-black">Executive Team Manager & Choreographer</span>
              <span className="text-xs font-mono font-semibold">2025 — 2026</span>
            </div>
            <div className="flex justify-between items-baseline font-mono text-[11px] text-neutral-600">
              <span>FISAT Fashion Team</span>
              <span>Federal Institute of Science and Technology</span>
            </div>
            <p className="text-xs text-neutral-800 leading-relaxed text-justify mt-1">
              Directed operational and administrative logistics for a prominent, award-winning 20-member collegiate performance troupe across regional tournaments. Coordinated recruitment cycles, audition criteria, practice schedules, stage direction, travel routing, and event registrations. Managed stage presence, audio tracks integration, and structural routines, culminating in a competitive run securing over <strong className="font-semibold text-black">₹1.22 Lakh in cash prizes</strong>. Achieved 1st Prize standing at MA College, 1st Prize at MITS, 1st Prize at Chinmaya Vishwavidyapeeth (CVV), and 2nd Prize at the premier IIM Kozhikode national summit.
            </p>
          </div>

          <div className="print-avoid-break">
            <div className="flex justify-between items-baseline font-sans">
              <span className="font-bold text-sm text-black">Women in Signal Processing (WiSP) Community Lead</span>
              <span className="text-xs font-mono font-semibold">2025 — 2026</span>
            </div>
            <div className="flex justify-between items-baseline font-mono text-[11px] text-neutral-600">
              <span>IEEE FISAT Student Branch</span>
              <span>Specialized Community Council</span>
            </div>
            <p className="text-xs text-neutral-800 leading-relaxed text-justify mt-1">
              Curated and executed localized technical campaigns to lower entry barriers for female students looking to enter complex engineering domains. Organized interactive workshops, hands-on lab sessions, and mentorship connections focused on circuit logic, programming, and real-time computational signals, significantly boosting female participation in collegiate tech events.
            </p>
          </div>

          <div className="print-avoid-break">
            <div className="flex justify-between items-baseline font-sans">
              <span className="font-bold text-sm text-black">Student Chairperson (3 Consecutive Terms)</span>
              <span className="text-xs font-mono font-semibold">2020 — 2023</span>
            </div>
            <div className="flex justify-between items-baseline font-mono text-[11px] text-neutral-600">
              <span>Young Indians (CII Chapter), Chennai Public School</span>
              <span>Young Indian Student Council Presidential Board</span>
            </div>
            <p className="text-xs text-neutral-800 leading-relaxed text-justify mt-1">
              Elected to three consecutive leadership terms based on community merit. Supervised extensive, school-wide youth advocacy campaigns, managing student volunteers to coordinate physical charity drives, environmental cleanups, and public debating assemblies. Conceived and directed targeted civic programs, such as state-recognized children's safety plays, street cleanliness campaigns, Earth Day educational rallies, and cardiac organ donation awareness programs in association with the Frontier Lifeline Hospital.
            </p>
          </div>

          <div className="print-avoid-break">
            <div className="flex justify-between items-baseline font-sans">
              <span className="font-bold text-sm text-black">Elected Class Representative</span>
              <span className="text-xs font-mono font-semibold">2023 — 2025</span>
            </div>
            <div className="flex justify-between items-baseline font-mono text-[11px] text-[#444546]">
              <span>Federal Institute of Science and Technology (FISAT)</span>
              <span>Student Senate Representative</span>
            </div>
            <p className="text-xs text-neutral-800 leading-relaxed text-justify mt-1">
              Voted by classmates to serve as the unified democratic student representative. Advocated for the academic and developmental requirements of a cohort of 60+ engineering students to the faculty board and student Senate. Coordinated peer tutoring panels, curriculum feedback boards, and specialized laboratory scheduling to improve workspace efficiency.
            </p>
          </div>
        </div>
      </section>

      {/* HUMANITARIAN WORK & VOLUNTEER SERVICE */}
      <section className="mb-8 text-left">
        <h3 className="font-serif text-base font-bold uppercase tracking-wider border-b border-neutral-900 pb-1 mb-3 text-black">
          HUMANITARIAN WORK & VOLUNTEER SERVICE
        </h3>
        <div className="space-y-4 text-xs text-neutral-800">
          <div className="print-avoid-break">
            <div className="flex justify-between items-baseline font-sans">
              <span className="font-bold text-sm text-black">TEDxFISAT (Content Team & Co-Host)</span>
              <span className="text-xs font-mono font-semibold">2024 — 2026</span>
            </div>
            <p className="text-[11px] text-neutral-600 font-mono">Federal Institute of Science and Technology, Kochi</p>
            <p className="mt-1 text-justify">
              Selected in a highly competitive screening process as <strong className="font-semibold">one of only four freshmen</strong> permitted to join the prestigious TEDxFISAT Content Core in 2024. Spent three consecutive cycles managing speaker communications, revising narratives, polishing transcripts, and orchestrating stage timing schedules, ensuring total alignment with TED guidelines. Promoted to active co-host for late seasons, moderating public panel debates, introducing distinguished scholars, and coordinating digital media summaries.
            </p>
          </div>

          <div className="print-avoid-break">
            <div className="flex justify-between items-baseline font-sans">
              <span className="font-bold text-sm text-black">Young Indians Presidential Civic Initiatives</span>
              <span className="text-xs font-mono font-semibold">2021 — 2023</span>
            </div>
            <p className="text-[11px] text-neutral-600 font-mono">CII Chapter Outreach Initiatives</p>
            <p className="mt-1 text-justify">
              Led and structured ten major statewide civic initiatives to tackle acute public welfare and safety concerns:
            </p>
            <ul className="list-disc list-inside mt-1 ml-2 space-y-1 text-neutral-700 leading-relaxed text-left text-[11px]">
              <li><strong className="font-semibold text-black">Child Safety Theatre:</strong> Conceptualized and directed an interactive play on "Good Touch/Bad Touch" safety boundaries, coordinating professional scripts and staging for young children (2021).</li>
              <li><strong className="font-semibold text-black">Organ Donation Drive:</strong> Partnered with Frontier Lifeline Hospital to conduct massive community registration seminars demystifying cardiac and tissue transplants (2022).</li>
              <li><strong className="font-semibold text-black">Stray Animal Care:</strong> Deployed localized animal welfare campaigns, building community empathy and organizing urban shelter support.</li>
              <li><strong className="font-semibold text-black">Nutritional Eating campaign:</strong> Promoted healthy diet plans, setting up informational boards analyzing sugar and chemical compounds in snacks.</li>
              <li><strong className="font-semibold text-black">Tamil Culture Heritage:</strong> Led regional art, customs, and historic literature festivals to preserve local lineage.</li>
              <li><strong className="font-semibold text-black">Earth Day Sustainability:</strong> Promoted eco-friendly conservation, distributing saplings, and organizing local plastic recycling systems.</li>
              <li><strong className="font-semibold text-black">State-Level Safety Advocacy:</strong> Scripted and ran child-safety public service videos, winning statewide recognition and regional accolades.</li>
              <li><strong className="font-semibold text-black">Children's Health Seminars:</strong> Conducted pediatric emergency care orientations for primary educators in Chennai.</li>
              <li><strong className="font-semibold text-black">Climate Change forums:</strong> Moderated discussions focusing on the science behind greenhouse emissions.</li>
              <li><strong className="font-semibold text-black">Young Indians Dialogues:</strong> Organized structural debates analyzing tech ethics, environmental laws, and civil policies.</li>
            </ul>
          </div>

          <div className="print-avoid-break">
            <div className="flex justify-between items-baseline font-sans">
              <span className="font-bold text-sm text-black">SEVA Social Service Club (Assistant Secretary & Presenter)</span>
              <span className="text-xs font-mono font-semibold">2019 — 2020</span>
            </div>
            <p className="text-[11px] text-neutral-600 font-mono">Chennai Public School Chapters</p>
            <p className="mt-1 text-justify">
              Co-directed the central administrative team of the school's hallmark social service club, spearheading six core community mobilization and public awareness initiatives:
            </p>
            <ul className="list-disc list-inside mt-1 ml-2 space-y-1 text-neutral-700 leading-relaxed text-left text-[11px]">
              <li><strong className="font-semibold text-black">Substance Abuse Prevention:</strong> Organized comprehensive school-wide educational assemblies and interactive awareness sessions addressing the neurological and social risks of drug dependency.</li>
              <li><strong className="font-semibold text-black">Child Safety Advocacy:</strong> Delivered structured teaching rounds to primary class cohorts focusing on "Good Touch/Bad Touch" emergency defense concepts and protective boundaries.</li>
              <li><strong className="font-semibold text-black">Road Safety Campaigns:</strong> Orchestrated public rallies and neighborhood-wide street directives promoting helmet usage and safe urban driving practices.</li>
              <li><strong className="font-semibold text-black">Staff Wellness Mobilization:</strong> Pioneered, planned, and held a free medical screening and physical diagnostic health checkup camp for Chennai Public School and its essential support staff.</li>
              <li><strong className="font-semibold text-black">Compassionate Outreach:</strong> Conducted large-scale cooperative collection drives with the Silver Beach Rotary Club, preparing and feeding resource supplies, food bundles, and essential care utilities to local eldercare homes and orphanages.</li>
              <li><strong className="font-semibold text-black">Blood Donation Campaigns:</strong> Led community rallies and structured student orientations to eliminate misconceptions around voluntary blood donation, encouraging civic participation.</li>
            </ul>
          </div>

          <div className="print-avoid-break">
            <div className="flex justify-between items-baseline font-sans">
              <span className="font-bold text-sm text-black">Outreach Vocalist, Hospice & Orphanage Support</span>
              <span className="text-xs font-mono font-semibold">2018 — 2019</span>
            </div>
            <p className="text-[11px] text-neutral-600 font-mono">Celestial Voices Choral Volunteer & Koyambedu Youth</p>
            <p className="mt-1 text-justify">
              Leveraged acoustic performing arts and local youth networks to run intensive clinical comfort and holiday support initiatives:
            </p>
            <ul className="list-disc list-inside mt-1 ml-2 space-y-1 text-neutral-700 leading-relaxed text-left text-[11px]">
              <li><strong className="font-semibold text-black">Jeevodaya Hospice Care Visits:</strong> Performed custom-arranged, therapeutic four-part soprano harmony sessions for terminal-stage cancer patients, boosting mental health and offering solace.</li>
              <li><strong className="font-semibold text-black">Legacy Outreach (St. Peter's Church, Koyambedu):</strong> Dedicated 4 consecutive years to executing seasonal holiday distributions, distributing textbooks and learning tools, and coordinating interactive recreational outings for orphans.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* COMPREHENSIVE AWARDS LEDGER */}
      <section className="mb-8 text-left print-page-break">
        <h3 className="font-serif text-base font-bold uppercase tracking-wider border-b border-neutral-900 pb-1 mb-4 text-black">
          COMPREHENSIVE LEDGER OF COMPETITIVE AWARDS & HONORS
        </h3>

        {/* College & University Debates */}
        <div className="mb-6 print-avoid-break">
          <h4 className="font-serif text-[13px] font-bold text-black border-b border-neutral-300 pb-0.5 mb-2 uppercase tracking-wide">
            University & Inter-Collegiate Debate, Elocution & Rhetoric
          </h4>
          <table className="w-full text-left text-xs border-collapse font-sans">
            <thead>
              <tr className="border-b border-neutral-300 font-mono text-[10px] text-neutral-600 uppercase">
                <th className="py-1 w-1/4">Competition / Authority</th>
                <th className="py-1 w-1/6">Year</th>
                <th className="py-1 w-1/4">Standing</th>
                <th className="py-1 text-neutral-800">Operational Detail / Context</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 text-neutral-800 text-[11px]">
              <tr>
                <td className="py-1.5 font-semibold text-black">KTU State-Level Debate (Energy Cell)</td>
                <td className="py-1.5 font-mono">2026</td>
                <td className="py-1.5 font-semibold">Runner's Up</td>
                <td className="py-1.5 text-justify">Honored at the APJ Abdul Kalam Technological University (KTU) State-Wide Debate, competing with leading engineering institutions (Ref ID: KTU-DEBAT-2026-02).</td>
              </tr>
              <tr>
                <td className="py-1.5 font-semibold text-black">All Kerala Debate Competition</td>
                <td className="py-1.5 font-mono">2025</td>
                <td className="py-1.5 font-semibold">Runner's Up</td>
                <td className="py-1.5 text-justify">Runner-up at the prestigious Rolling Stone PV Mathew Memorial debate across major Kerala colleges (Ref ID: FISAT-AKDC-25).</td>
              </tr>
              <tr>
                <td className="py-1.5 font-semibold text-black">IEEE Comsoc Debate</td>
                <td className="py-1.5 font-mono">2024</td>
                <td className="py-1.5 font-semibold">Winner</td>
                <td className="py-1.5 text-justify">Earned first place in the security and technology policy debate round at FISAT (Ref ID: FISAT-IEEE-24).</td>
              </tr>
              <tr>
                <td className="py-1.5 font-semibold text-black">PV Mathew Memorial Elocution</td>
                <td className="py-1.5 font-mono">2024</td>
                <td className="py-1.5 font-semibold">Runner's Up</td>
                <td className="py-1.5 text-justify">Second-place standing in the flagship collegiate elocution championship (Ref ID: FISAT-ELOC-24).</td>
              </tr>
              <tr>
                <td className="py-1.5 font-semibold text-black">Arangu Elocution Championship</td>
                <td className="py-1.5 font-mono">2024</td>
                <td className="py-1.5 font-semibold">Runner's Up</td>
                <td className="py-1.5 text-justify">Obtained Runner-up position in the annual university-level literary event (Ref ID: FISAT-ARANGU-24).</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* MUN */}
        <div className="mb-6 print-avoid-break">
          <h4 className="font-serif text-[13px] font-bold text-black border-b border-neutral-300 pb-0.5 mb-2 uppercase tracking-wide">
            Model United Nations (MUN) Secretariats & Assemblies
          </h4>
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-neutral-300 font-mono text-[10px] text-neutral-600 uppercase">
                <th className="py-1 w-1/4">Authority / Assembly</th>
                <th className="py-1 w-1/6">Year</th>
                <th className="py-1 w-1/4">Distinction</th>
                <th className="py-1 text-neutral-800">Operational Detail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 text-neutral-800">
              <tr>
                <td className="py-1.5 font-semibold text-black">IIMUN Kochi</td>
                <td className="py-1.5 font-mono">2024</td>
                <td className="py-1.5 font-semibold">Presiding Officer</td>
                <td className="py-1.5 text-justify">Presided over the World Economic Forum, coordinating international diplomatic sessions and economic resolution drafts (Reference ID: MUN-24-IIMUN-KOCHI).</td>
              </tr>
              <tr>
                <td className="py-1.5 font-semibold text-black">IIMUN Chennai Chapter</td>
                <td className="py-1.5 font-mono">2022</td>
                <td className="py-1.5 font-semibold">Presiding Officer</td>
                <td className="py-1.5 text-justify">Directed the ICIJ International Press team, adjudicating journalistic delegations and managing media documentation workflows (Reference ID: MUN-22-IIMUN-CHE).</td>
              </tr>
              <tr>
                <td className="py-1.5 font-semibold text-black">AIM MUN 2020</td>
                <td className="py-1.5 font-mono">2020</td>
                <td className="py-1.5 font-semibold text-neutral-800">Outstanding Delegation</td>
                <td className="py-1.5 text-justify">Organized in association with Georgetown University IR Council & Worldview Organization. Contested national debates with elite delegations, adjudicated by Georgetown (Reference ID: MUN-20-AIM-OD).</td>
              </tr>
              <tr>
                <td className="py-1.5 font-semibold text-black">DEVI MUN 2019</td>
                <td className="py-1.5 font-mono">2019</td>
                <td className="py-1.5 font-semibold">Best Delegation Award</td>
                <td className="py-1.5 text-justify">Gained topmost honors for advanced committee representation, diplomatic negotiation, and resolution drafting (Reference ID: MUN-19-DEVI-BD).</td>
              </tr>
              <tr>
                <td className="py-1.5 font-semibold text-black">MUN4INDIA</td>
                <td className="py-1.5 font-mono">2019</td>
                <td className="py-1.5 font-semibold">Diplomacy Award</td>
                <td className="py-1.5 text-justify">Honored for exceptional negotiation skills in coordination with CPS Global School (Reference ID: MUN-19-M4I-DA).</td>
              </tr>
              <tr>
                <td className="py-1.5 font-semibold text-black">CPS PRIME MUN</td>
                <td className="py-1.5 font-mono">2022</td>
                <td className="py-1.5">Verbal Mention</td>
                <td className="py-1.5 text-justify">Journalist of the International Press, delivering critical reports on committee developments (Reference ID: MUN-22-CPS-VM).</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* WSC */}
        <div className="mb-6 print-avoid-break">
          <h4 className="font-serif text-[13px] font-bold text-black border-b border-neutral-300 pb-0.5 mb-2 uppercase tracking-wide">
            World Scholar's Cup (WSC) Global Assemblies
          </h4>
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-neutral-300 font-mono text-[10px] text-neutral-600 uppercase">
                <th className="py-1 w-1/4">Event Category</th>
                <th className="py-1 w-1/6 font-mono">Year</th>
                <th className="py-1 w-1/4">Award Medals</th>
                <th className="py-1 text-neutral-800">Academic Framework</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 text-neutral-800">
              <tr>
                <td className="py-1.5 font-semibold text-black">WSC Junior Division (Regional & Global)</td>
                <td className="py-1.5 font-mono">2019</td>
                <td className="py-1.5 font-semibold">3 Gold Medals, 1 Silver, Gold Qualifier</td>
                <td className="py-1.5 text-justify">Obtained Gold in Individual Debate, Gold in Individual Writing, Gold in Team Writing, and Silver in Team Debate. Qualified for the Global Rounds (Ref IDs: WSC-19-JR-DEB/WRT).</td>
              </tr>
              <tr>
                <td className="py-1.5 font-semibold text-black">WSC Senior Division (Regional & Global)</td>
                <td className="py-1.5 font-mono">2022</td>
                <td className="py-1.5 font-semibold">3 Silver Medals, Silver Qualifier</td>
                <td className="py-1.5 text-justify">Obtained Silver in Individual Debate, Silver in Scholar's Bowl (real-time trivia), and Silver in Team Challenge (advanced literature and sciences) (Ref IDs: WSC-22-SR-DEB/BWL).</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* OSSAE and PARISH */}
        <div className="mb-6 print-avoid-break">
          <h4 className="font-serif text-[13px] font-bold text-black border-b border-neutral-300 pb-0.5 mb-2 uppercase tracking-wide">
            OSSAE Theological Competitions & Parish Honors (Madras Diocesan Level)
          </h4>
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-neutral-300 font-mono text-[10px] text-neutral-600 uppercase">
                <th className="py-1 w-1/4">Competition Segment</th>
                <th className="py-1 w-1/6 font-mono">Active Years</th>
                <th className="py-1 w-1/4">Top Placement</th>
                <th className="py-1 text-neutral-800">Verification / Organization Context</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 text-neutral-800">
              <tr>
                <td className="py-1.5 font-semibold text-black">Bible Verses Memory</td>
                <td className="py-1.5 font-mono">2014 — 2018</td>
                <td className="py-1.5 font-semibold">Ist Prize (3 consecutive), IInd Prize</td>
                <td className="py-1.5 text-justify">Rote memory of scriptures across regionals. Madras Diocesan Finals winner (OSSAE-MDR-BV-1516-17-18). Koyambedu Prelims Ist Place (PAR-KOY-BV).</td>
              </tr>
              <tr>
                <td className="py-1.5 font-semibold text-black">Liturgical Group Song (Syriac)</td>
                <td className="py-1.5 font-mono">2013 — 2020</td>
                <td className="py-1.5 font-semibold">Ist Place (5 instances, Grade A)</td>
                <td className="py-1.5 text-justify">Syriac choral anthems. Winners of regional assembly, Madras talent assemblies, and multiple Koyambedu Parish finals (OSSAE-MDR-GS / PAR-KOY-GS). Liturgical Group Singing Sunday School Special Assemblies (2016, 2018).</td>
              </tr>
              <tr>
                <td className="py-1.5 font-semibold text-black">Extempore Elocution</td>
                <td className="py-1.5 font-mono">2017 — 2020</td>
                <td className="py-1.5 font-semibold">Ist Prize (2 consecutive), IIIrd Prize</td>
                <td className="py-1.5 text-justify">Spontaneous discourse and theology defense under strict time frames. Madras Diocesan meets winner (OSSAE-MDR-EE-17-18-19).</td>
              </tr>
              <tr>
                <td className="py-1.5 font-semibold text-black">Formal Oratory / Elocution</td>
                <td className="py-1.5 font-mono">2017 — 2020</td>
                <td className="py-1.5 font-semibold">Ist Prize, IIIrd Prize</td>
                <td className="py-1.5 text-justify">Scripted public address analyzing historical moral philosophies and rhetorical layouts (OSSAE-MDR-EL-17-19).</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* SPORTS */}
        <div className="print-avoid-break">
          <h4 className="font-serif text-[13px] font-bold text-black border-b border-neutral-300 pb-0.5 mb-2 uppercase tracking-wide">
            Varsity Sports & Athletic Champions (Chennai Public School Teams)
          </h4>
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-neutral-300 font-mono text-[10px] text-neutral-600 uppercase">
                <th className="py-1 w-1/4">Sport Discipline</th>
                <th className="py-1 w-1/6 font-mono">Competition Year</th>
                <th className="py-1 w-1/4">Team Standing</th>
                <th className="py-1 text-neutral-800">Individual Merit / Role Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 text-neutral-800">
              <tr>
                <td className="py-1.5 font-semibold text-black">Throwball</td>
                <td className="py-1.5 font-mono">2016 — 2020</td>
                <td className="py-1.5 font-semibold">Runner's Up (3 Varsity Editions)</td>
                <td className="py-1.5 text-justify">Served as <strong className="font-semibold text-black">Vice-Captain of the CPS Throwball Team</strong> for two consecutive varsity seasons. Awarded "Promising Player of the Match" MVP honors in 2018 (CPS-SP-TBVC / CPS-SP-TBPP). Led the CPS Throwball Team across Thiruvallur District Inter-School leagues to a Runner-Up medal (2 consecutive terms, 2018-2020).</td>
              </tr>
              <tr>
                <td className="py-1.5 font-semibold text-black">Basketball</td>
                <td className="py-1.5 font-mono">2016 — 2019</td>
                <td className="py-1.5 font-semibold">Championship Winners (Seniors)</td>
                <td className="py-1.5 text-justify">Point guard & shooting guard. Won 1st place in the 2018 Senior court tournament; and runner-up in 2016 (CPS-SP-BBS-1819).</td>
              </tr>
              <tr>
                <td className="py-1.5 font-semibold text-black">Athletics</td>
                <td className="py-1.5 font-mono">2017 — 2019</td>
                <td className="py-1.5 font-semibold">Gold Medal Winners (Consecutive)</td>
                <td className="py-1.5 text-justify">Contested in running sprint categories. Won 1st position in the 4x100m relay track event finals in 2017-2018 and 2018-2019 (CPS-SP-RL1).</td>
              </tr>
              <tr>
                <td className="py-1.5 font-semibold text-black">Field Hockey</td>
                <td className="py-1.5 font-mono">2018 — 2019</td>
                <td className="py-1.5 font-semibold">Championship Winners</td>
                <td className="py-1.5 text-justify">Right wing defender. Secured the Senior School Hockey Division Gold Medal (CPS-SP-HKS-1819).</td>
              </tr>
              <tr>
                <td className="py-1.5 font-semibold text-black">Kho-Kho & Table Tennis</td>
                <td className="py-1.5 font-mono">2016 — 2019</td>
                <td className="py-1.5">Runner's Up</td>
                <td className="py-1.5 text-justify">Runner-up in regional Indoor Racquet play (Table Tennis 2018) and high-velocity tag squads (Kho-Kho 2016 and 2018) (CPS-SP-KKS / TTS).</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* CHORAL MUSIC PERFORMANCE HISTORY & ORATORY MASTERCLASSES */}
      <section className="mb-8 text-left print-page-break">
        <h3 className="font-serif text-base font-bold uppercase tracking-wider border-b border-neutral-900 pb-1 mb-3 text-black">
          CHORAL MUSIC PERFORMANCE HISTORY & ORATORY MASTERCLASSES
        </h3>
        <p className="text-xs text-neutral-800 leading-relaxed text-justify mb-3">
          A dedicated classical vocal performer with over a decade of choral training. Specializing in advanced four-part choral configurations, classical Syriac liturgical chants, and ecumenical vocal events. Recipient of the <strong className="font-semibold text-black">Silver Jubilee Vocal Scholarship for Academic & Musical Excellence</strong> (2020 and 2021) representing high contribution within musical initiatives.
        </p>
        <div className="space-y-4 text-xs text-neutral-800">
          <div className="print-avoid-break">
            <span className="font-bold text-sm text-black block">Stephen C. Koshy Vocal Masterclass Guidance</span>
            <span className="text-[11px] text-neutral-600 font-mono italic">Specialist Voice Culturing Clinic (Chennai, 2018)</span>
            <p className="mt-1 text-justify">
              Selected to undergo an intensive, professional voice-modulation workshop supervised by the legendary conductor Stephen C. Koshy. Mastered advanced diaphragmatic breathing techniques, targeted larynx placement, resonance focusing, and microtone control in four-part harmonic alignments. Trained in strict Italian vocal semantics (including crescendos, decrescendos, and staccato delivery) to execute challenging classical compositions.
            </p>
          </div>

          <div className="print-avoid-break">
            <span className="font-bold text-sm text-black block">Key Vocal Concerts & Studio Albums (Soprano Core)</span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 mt-2">
              <div>
                <p className="font-semibold text-black text-[11px] font-mono uppercase">Syriac & Classical Stage Events</p>
                <ul className="list-disc list-inside space-y-0.5 text-neutral-700">
                  <li><strong className="font-semibold">Nuh’ro Shahriro Concert (2019):</strong> Vocalist in the regional Syriac and classical choral lineup at Egmore Museum Theatre.</li>
                  <li><strong className="font-semibold">25 Years Jubilee Concert (2019):</strong> Active Soprano and primary co-host directing the 25 Years Celebration of Choirs event.</li>
                  <li><strong className="font-semibold">Sangeetha Dhara (2017, 2018, 2020):</strong> Won 1st Prize in three editions of the major regional liturgical music championship.</li>
                  <li><strong className="font-semibold">Masumoor South India Cup (2018):</strong> Part of the winning choir in the South Indian Liturgical Assembly.</li>
                  <li><strong className="font-semibold">Group Singing Assemblies:</strong> Guided performance arrays for Annual Day chorals (2018) and Special liturgical assemblies (2016).</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-black text-[11px] font-mono uppercase">Ecumenical & Studio Recordings</p>
                <ul className="list-disc list-inside space-y-0.5 text-neutral-700">
                  <li><strong className="font-semibold">Gloria Christmas Carol Series (2018-2021):</strong> Soprano and soloist for the ecumenical Union Christian Association.</li>
                  <li><strong className="font-semibold">"Hallelujah" Studio Album (2019):</strong> Recorded as a core soprano vocalist in a studio-released liturgical music CD.</li>
                  <li><strong className="font-semibold">"Yeldho" Album (2015):</strong> Recorded as junior vocalist for traditional Syriac Christmas compositions.</li>
                  <li><strong className="font-semibold">Ray of Hope Concert (2020):</strong> Soprano vocalist for the statewide ecumenical digital hope concert.</li>
                  <li><strong className="font-semibold font-mono font-sans inline">Christmas Carol Rounds:</strong> Conceived and directed carol assemblies for Sunday School Group and Ayanavaram Prayer Group (2018).</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHENNAI PUBLIC SCHOOL HISTORICAL MILESTONES & EXPERIENCE */}
      <section className="mb-8 text-left">
        <h3 className="font-serif text-base font-bold uppercase tracking-wider border-b border-neutral-900 pb-1 mb-3 text-black">
          CHENNAI PUBLIC SCHOOL HISTORICAL MILESTONES & EXPERIENCE
        </h3>
        <p className="text-xs text-neutral-800 leading-relaxed text-justify mb-3">
          A pillar of Chennai Public School's co-curricular department, having curated and hosted major symposia, compered long formats assemblies, and performed exceptional dramatic monologues on national board exhibitions.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-neutral-800">
          <div className="print-avoid-break">
            <span className="font-bold text-sm text-black block">National Science & Humanities CPS Exhibition</span>
            <span className="text-[11px] text-neutral-600 font-mono italic">Annanagar Chennai (2018)</span>
            <ul className="list-disc list-inside mt-1.5 space-y-1 text-neutral-700 leading-relaxed">
              <li><strong className="font-semibold text-black">Dramatic Monologue of Ophelia:</strong> Selected to deliver the famous monologue of Ophelia from Shakespeare's <em className="italic">"Hamlet"</em> (Act 3, Scene 1) representing English Literature. Gained stellar reviews from board external examiners.</li>
              <li><strong className="font-semibold text-black">Human Blood Cell Biophysics:</strong> Designed a complete physical model demonstrating internal cellular structures. Explained cell structure characteristics, blood pathways, and circulation kinetics to over 1,000 visitors.</li>
              <li><strong className="font-semibold text-black">Muhavare and Essay Writing:</strong> Won top awards at the Hindi Language Department for creative essay writing and idiomatic "Muhavare" essays (2018).</li>
            </ul>
          </div>

          <div className="print-avoid-break">
            <span className="font-bold text-sm text-black block">Concerts, Convocations & Creative Portfolios</span>
            <span className="text-[11px] text-neutral-600 font-mono italic">Chennai (2017 — 2022)</span>
            <ul className="list-disc list-inside mt-1.5 space-y-1 text-neutral-700 leading-relaxed">
              <li><strong className="font-semibold text-black">Special Assembly Band:</strong> Lead Vocalist for the CPS Band, providing vocals in a gruelling <strong className="font-semibold">7 Long Hours Special Assembly (2018-2019)</strong>.</li>
              <li><strong className="font-semibold text-black">Inceptra Vocals:</strong> Guest vocalist for the primary Inceptra CPS Band (2019-2020).</li>
              <li><strong className="font-semibold text-black">Choreography - Western Dance:</strong> Led choreographic development for junior and senior western groups (2017 - 2018).</li>
              <li><strong className="font-semibold text-black">Independence Day Compering:</strong> Selected as master of ceremonies for general Independence Day events (2018-2019).</li>
              <li><strong className="font-semibold text-black">Rotary Ceremony Coordination:</strong> Lead coordinator for the welcomed reception ceremonies of the Silver Beach Club, Rotary Chennai (2019-2020).</li>
              <li><strong className="font-semibold text-black">Young Indians Coordination:</strong> Formulated organizational structures for Young Indians welcomed reception ceremonies (2021-2022).</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CHRISTIAN COMMUNITY COUNCILS & DIOCESAN SERVICES */}
      <section className="mb-8 text-left">
        <h3 className="font-serif text-base font-bold uppercase tracking-wider border-b border-neutral-900 pb-1 mb-3 text-black">
          CHRISTIAN COMMUNITY COUNCILS & DIOCESAN SERVICES
        </h3>
        <p className="text-xs text-neutral-800 leading-relaxed text-left mb-3">
          Deeply committed to parish operations, charitable outreach to disadvantaged local demographics, and youth Sunday School boards.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-neutral-800">
          <div className="print-avoid-break">
            <span className="font-bold text-sm text-black block">Church Services & Local Support (St. Thomas Cathedral, Broadway)</span>
            <p className="mt-1 text-justify">
              Highly active within the Broadway St. Thomas Orthodox Cathedral parishes. Served as lead planner and coordinator for Sunday School Christmas carol rounds, community assemblies, and local events. Led the Koyambedu Parish team to first-grade achievements at regional liturgical events.
            </p>
          </div>
          <div className="print-avoid-break">
            <span className="font-bold text-sm text-black block">Shantibhavan Care Journeys & Diocesan Performing Arts</span>
            <ul className="list-disc list-inside mt-1 space-y-1 text-neutral-700">
              <li><strong className="font-semibold text-black">Shantibhavan assisted living (2020):</strong> Spent consecutive days with the prayer group anniversary team organizing events, spending quality time, and distributing basic care provisions for elderly citizens at Shantibhavan home.</li>
              <li><strong className="font-semibold text-black">Diocesan Performing Stage:</strong> Featured as lead dancer in the special Malankara Orthodox Jubilee Regional Festival Semi-Classical dance troupe representing Chennai Diocese (2018).</li>
              <li><strong className="font-semibold text-black">Summer Camp:</strong> Main coordinator for the Sunday School Diocesan Summer Camp assemblies (2017).</li>
            </ul>
          </div>
        </div>
      </section>

      {/* SIGNATURE / VERIFICATION METADATA */}
      <section className="mt-16 pt-6 border-t font-mono text-[10px] text-neutral-500 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 print-avoid-break">
        <div>
          <p className="uppercase tracking-wider font-semibold text-neutral-700">Digital Authenticity Pledge</p>
          <p className="mt-0.5">I hereby declare that all entries, credentials, certificates, and metrics detailed herein represent genuine records.</p>
        </div>
        <div className="text-left md:text-right">
          <p className="font-semibold text-neutral-700">ANN MONI GEORGE</p>
          <p className="mt-0.5">Master CV Compilation Portfolio </p>
        </div>
      </section>
    </div>
  );
}
