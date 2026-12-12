import { useState } from 'react';
import { Terminal, Fingerprint, Radio, CreditCard, Cpu, Layers } from 'lucide-react'; 

function FlipCard({ front, back, className = '' }: any) {
  const [isFlipped, setIsFlipped] = useState(false);
  return (
    <div 
      className={`flip-card group transition-all duration-500 ease-out hover:scale-[1.015] hover:shadow-[0_15px_45px_rgba(0,223,137,0.12)] border border-transparent rounded-lg ${className} ${isFlipped ? 'flipped' : ''}`} 
      data-cursor-text="Click for Summary"
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('a')) return;
        setIsFlipped(!isFlipped);
      }}
    >
      <div className="flip-card-inner h-full w-full">
        <div className="flip-card-front h-full w-full">
          {front}
        </div>
        <div className="flip-card-back h-full w-full">
          {back}
        </div>
      </div>
    </div>
  );
}

export function ProjectUniverse() {
  return (
    <div className="w-full relative py-12 md:py-0">
      {/* Header Section */}
      <section className="mb-16 text-left">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 pb-6">
          <div>
            <span className="font-mono text-xs text-[#10B981] mb-2 block uppercase tracking-widest">
              Repository Index / 2025.A
            </span>
            <h1 className="font-serif text-5xl md:text-6xl text-white font-light tracking-wide leading-none">
              Project <span className="text-brand-green italic font-normal">Universe</span>
            </h1>
          </div>
          <p className="font-serif text-lg text-white/80 italic font-light max-w-md text-left md:text-right hidden md:block leading-relaxed tracking-wide">
            "A curated collection of electronic systems, communication architectures, and verified research specimens developed between 2021 and 2025."
          </p>
        </div>

        {/* Subtle Horizontal Divider Line */}
        <div className="w-full flex items-center justify-center py-4 opacity-40">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-brand-green/30 to-brand-green/60" />
          <div className="w-1.5 h-1.5 bg-brand-green rotate-45 mx-4 shrink-0 shadow-[0_0_8px_#00df89]" />
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-brand-green/30 to-brand-green/60" />
        </div>
      </section>

      {/* Projects */}
      <section className="space-y-12 md:space-y-20 text-left">
        {/* GATESENSE Flip Card */}
        <FlipCard 
          front={
            <div className="bg-[#1c1b1b]/70 backdrop-blur-md p-6 md:p-12 relative overflow-hidden border border-[#ba1a1a]/20 h-full">
              <div className="absolute top-0 right-0 p-4 md:p-8">
                <span className="font-mono text-[10px] md:text-[11px] text-[#ba1a1a]/80 border border-[#ba1a1a]/30 px-3 py-1">PEER REVIEWED</span>
              </div>
              <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center h-full">
                <div className="space-y-6">
                  <div className="space-y-2 mt-8 md:mt-0">
                    <span className="font-mono text-[11px] md:text-[13px] text-[#ba1a1a]">ISTE FISAT 2025 PUBLICATION</span>
                    <h2 className="font-serif text-3xl text-white">GATESENSE: Smart Biometric Attendance System</h2>
                  </div>
                  <p className="font-sans text-base text-white/80 leading-relaxed">An innovative IoT-based automated attendance tracking solution utilizing ultrasonic and passive infrared (PIR) sensing arrays.</p>
                  <div className="flex flex-wrap gap-4 font-mono text-[11px] text-white/40">
                    <div className="flex items-center gap-2"><Terminal size={14} /> ARCH: 5nm GOLD</div>
                    <div className="flex items-center gap-2"><Fingerprint size={14} /> PAPER ID: 064</div>
                  </div>
                </div>
                <div className="relative mt-4 md:mt-0">
                  <img alt="Processor Architecture" className="w-full grayscale group-hover:grayscale-0 transition-all duration-1000 border border-white/10" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxuoqRA4iFX1u4pdSH8hLpK6XjbkOFF4IFktJXjspQniOGXz-ENPYR6gRiJxSkwE4fSa4tVM_N6oUJ3KCeAAwY1hn_Zr-Fu-raDXYzLTAZhcDSkXDKottm05pTTnMyEhC-L0uyrT_C57rYDNI3ILuecqtys_3X9KdgThsOWd1exEpKe8A2i-VpjYfJZBfSfa0rYpvOLVv7sNATw29VHsphyLFLDln_pKClKw5c_RhTyBYF82cco8MJuqApcSPqCPQU4B-xdxKmUiI" />
                </div>
              </div>
            </div>
          }
          back={
            <div className="bg-[#4A0E0E]/20 backdrop-blur-md p-6 md:p-12 h-full border border-[#ba1a1a]/40 flex flex-col justify-center">
              <div className="max-w-2xl mx-auto text-center space-y-6">
                <h3 className="font-serif text-2xl md:text-3xl text-[#ba1a1a]">Technical Deep-Dive: ESP32 Core</h3>
                <p className="font-sans text-sm md:text-base text-white/80 leading-relaxed">The system leverages an ESP32-WROOM-32 MCU for concurrent dual-core edge processing and manages its own unified Wi-Fi/Bluetooth communication stack. Integrated seamlessly with precision SR-04 ultrasonic rangefinders and localized HC-SR501 PIR thermal modules, it performs multi-layered human presence verification before logging state-changes. This multi-sensing architecture prevents spoofing and cuts down on false positives within open corridor environments.</p>
                <div className="pt-6">
                  <a className="border border-[#10B981] text-[#10B981] px-6 py-3 md:px-8 md:py-3 font-mono text-[11px] md:text-[13px] hover:bg-[#10B981] hover:text-black transition-all duration-300 inline-block uppercase tracking-widest cursor-none z-10 relative" href="https://drive.google.com/file/d/1H1N9V_5q47syJlxRTQ2JCFw1eMkmQ4aH/view?usp=drive_link" onClick={(e) => e.stopPropagation()} target="_blank" rel="noreferrer">Verify Publication (GDrive)</a>
                </div>
              </div>
            </div>
          }
        />

        {/* THE BEAST ENGINE Flip Card - Cosmic Slate / Tactical Cockpit Theme */}
        <FlipCard 
          className="w-full"
          front={
            <div className="bg-[#0b0c10]/80 backdrop-blur-md p-6 md:p-12 relative overflow-hidden border border-[#8a5cf5]/20 h-full rounded-lg shadow-[0_0_30px_rgba(138,92,245,0.05)]">
              {/* Badges */}
              <div className="absolute top-0 right-0 p-4 md:p-8 flex flex-col md:flex-row gap-2 items-end md:items-center">
                <span className="font-mono text-[9px] md:text-[10px] text-[#8a5cf5] border border-[#8a5cf5]/30 px-2 py-0.5 rounded tracking-widest bg-[#8a5cf5]/5 font-semibold">V1.5.0-STABLE</span>
                <span className="font-mono text-[9px] md:text-[10px] text-[#00df89] border border-[#00df89]/30 px-2 py-0.5 rounded tracking-widest bg-[#00df89]/5 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-[#00df89] rounded-full animate-pulse"></span> IMPLEMENTED & DEPLOYED
                </span>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center h-full">
                <div className="space-y-6">
                  <div className="space-y-2 mt-8 md:mt-0">
                    <span className="font-mono text-[11px] md:text-[13px] text-[#8a5cf5] font-semibold tracking-wider uppercase">ECE & HARDWARE SEMICONDUCTOR MATRIX</span>
                    <h2 className="font-serif text-3xl md:text-4xl text-white tracking-wide">
                      THE BEAST ENGINE
                    </h2>
                    <p className="font-mono text-xs text-white/50">
                      Hardware Career Matrix & Sweep Interface
                    </p>
                  </div>
                  
                  <p className="font-sans text-base text-white/80 leading-relaxed text-left">
                    An enterprise-grade tactical cockpit bridging traditional resume curation with real-world silicon requirements, featuring live Google Search Grounding ECE jobs globally (Singapore, Kochi, APAC nodes) and hybrid AI parser engines.
                  </p>
                  
                  {/* High-density Telemetry Interface simulation */}
                  <div className="bg-[#121620] border border-white/5 p-4 rounded text-xs space-y-3 font-mono">
                    <div className="flex justify-between text-white/60">
                      <span>TELEMETRY CHANNEL</span>
                      <span className="text-[#8a5cf5]">SYS_ACTIVE</span>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-white/40">CAREER READINESS SCORE</span>
                        <span className="text-[#00df89] font-bold">98.4% CLOUD_INDEX</span>
                      </div>
                      <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-[#8a5cf5] h-full" style={{ width: '98.4%' }}></div>
                      </div>
                    </div>
                    
                    {/* Status Matrix */}
                    <div className="grid grid-cols-4 gap-2 text-[10px] pt-1">
                      <div className="bg-[#1a1f2c] p-1.5 rounded text-center border border-white/5">
                        <div className="text-white/40">RTL</div>
                        <div className="text-[#00df89] font-bold">OK.01</div>
                      </div>
                      <div className="bg-[#1a1f2c] p-1.5 rounded text-center border border-white/5">
                        <div className="text-white/40">FPGA</div>
                        <div className="text-[#00df89] font-bold">OK.02</div>
                      </div>
                      <div className="bg-[#1a1f2c] p-1.5 rounded text-center border border-white/5">
                        <div className="text-white/40">VLSI</div>
                        <div className="text-[#00df89] font-bold">OK.03</div>
                      </div>
                      <div className="bg-[#1a1f2c] p-1.5 rounded text-center border border-white/5">
                        <div className="text-white/40">AI</div>
                        <div className="text-[#569aff] font-bold animate-pulse">GEMINI</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 font-mono text-[11px] text-white/40">
                    <div className="flex items-center gap-2"><Cpu size={14} className="text-[#8a5cf5]" /> ARCH: SILICON COCKPIT</div>
                    <div className="flex items-center gap-2"><Layers size={14} className="text-[#00df89]" /> NODE: GLOBAL SWITCHING</div>
                  </div>
                </div>
                
                {/* Visual rendering of architecture or schematic */}
                <div className="relative mt-4 md:mt-0 flex flex-col justify-center h-full p-6 border border-white/5 bg-[#0a0c10] rounded-lg">
                  <div className="absolute top-2 left-2 text-[9px] font-mono text-white/30 tracking-widest uppercase">
                    SYSTEM_TOPOGRAPHY
                  </div>
                  <div className="space-y-4 py-4 font-mono text-[10.5px]">
                    {/* Node 1 */}
                    <div className="flex items-center justify-between p-2 border border-white/5 rounded bg-white/[0.02]">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-[#8a5cf5]"></div>
                        <span className="text-white/75 font-semibold">COCKPIT CLIENT</span>
                      </div>
                      <span className="text-[#8a5cf5] font-semibold text-[9px] border border-[#8a5cf5]/20 px-1 rounded">REACT/VITE</span>
                    </div>
                    {/* Arrow */}
                    <div className="flex justify-center my-[#10px]">
                      <div className="w-0.5 h-3 bg-gradient-to-b from-[#8a5cf5] to-[#569aff]"></div>
                    </div>
                    {/* Node 2 */}
                    <div className="flex items-center justify-between p-2 border border-white/5 rounded bg-white/[0.02]">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-[#569aff]"></div>
                        <span className="text-white/75 font-semibold">SECURED REST CORE</span>
                      </div>
                      <span className="text-[#569aff] font-semibold text-[9px] border border-[#569aff]/20 px-1 rounded">EXPRESS / LIMITER</span>
                    </div>
                    {/* Arrow */}
                    <div className="flex justify-center my-[#10px]">
                      <div className="w-0.5 h-3 bg-gradient-to-b from-[#569aff] to-[#00df89]"></div>
                    </div>
                    {/* Node 3 */}
                    <div className="flex items-center justify-between p-2 border border-[#00df89]/20 rounded bg-[#00df89]/5 animate-pulse">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-[#00df89]"></div>
                        <span className="text-[#00df89] font-bold font-semibold">HYBRID AI CO-PILOT</span>
                      </div>
                      <span className="text-[#00df89] font-bold text-[9px] border border-[#00df89]/30 px-1 rounded">GEMINI SDK & GROUNDING</span>
                    </div>
                  </div>
                  <div className="text-center mt-2 text-[9px] font-mono text-white/30 tracking-widest leading-normal">
                    60 REQ/MIN RATE-LIMIT HARDENING • FULL CSP PROTECTION
                  </div>
                </div>
              </div>
            </div>
          }
          back={
            <div className="bg-[#120f1c]/95 backdrop-blur-md p-6 md:p-12 h-full border border-[#8a5cf5]/40 flex flex-col justify-center rounded-lg">
              <div className="max-w-3xl mx-auto space-y-6">
                <div className="text-center">
                  <span className="font-mono text-[10px] text-[#8a5cf5] tracking-widest uppercase">TACTICAL CAPABILITIES DIRECTIVE</span>
                  <h3 className="font-serif text-2xl md:text-3xl text-[#8a5cf5] mt-1">Multi-Agent Advisory & Grounding System</h3>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4 text-left font-sans text-xs md:text-sm text-white/80">
                  <div className="space-y-2 border-l-2 border-[#8a5cf5] pl-3 py-1">
                    <h4 className="font-bold text-white font-mono text-xs uppercase tracking-wider text-[#8a5cf5]">1. Professional Resume Synthesizer</h4>
                    <p className="text-white/70 leading-relaxed text-[12px]">Accepts high-density technical resumes (PDF/Word), executing direct Gemini stream parsing to compile technical profiles, research histories, and output a strict objective Telemetry Score highlighting key hardware stack mismatches.</p>
                  </div>
                  <div className="space-y-2 border-l-2 border-[#00df89] pl-3 py-1">
                    <h4 className="font-bold text-white font-mono text-xs uppercase tracking-wider text-[#00df89]">2. Grounded Job Sweep Architecture</h4>
                    <p className="text-white/70 leading-relaxed text-[12px]">Proxies searches server-side combining Google Search Grounding with JSON templating. Dynamic "Freshness Seed" (timestamp/high temperature) delivers hyper-fresh feeds, with robust procedural fallbacks to APAC/Singapore semiconductor company hubs if throttled.</p>
                  </div>
                  <div className="space-y-2 border-l-2 border-[#569aff] pl-3 py-1">
                    <h4 className="font-bold text-white font-mono text-xs uppercase tracking-wider text-[#569aff]">3. Recruiter Discovery Matrix</h4>
                    <p className="text-white/70 leading-relaxed text-[12px]">Scans executive headhunters and talent acquisition leads globally. Rates matches by strict geographic and technological proximity indicators specifically tied to deep-tech silicon nodes.</p>
                  </div>
                  <div className="space-y-2 border-l-2 border-[#ff3b30] pl-3 py-1">
                    <h4 className="font-bold text-white font-mono text-xs uppercase tracking-wider text-[#ff3b30]">4. Outreach Advisor & Security Hardening</h4>
                    <p className="text-white/70 leading-relaxed text-[12px]">Drafts personalized cold outreach pitches linked immediately to target roles. Protected with active sandbox-fallback Auth gates, custom in-memory DDoS rate limits, and server-side secret API proxies.</p>
                  </div>
                </div>

                <div className="pt-4 text-center">
                  <div className="inline-flex flex-wrap justify-center gap-2">
                    <span className="font-mono text-[9px] md:text-[10px] bg-white/5 border border-white/10 px-3 py-1.5 rounded text-white tracking-widest">REACT SPA COCKPIT</span>
                    <span className="font-mono text-[9px] md:text-[10px] bg-white/5 border border-white/10 px-3 py-1.5 rounded text-white tracking-widest font-bold text-[#8a5cf5]">FIREBASE AUTH</span>
                    <span className="font-mono text-[9px] md:text-[10px] bg-white/5 border border-white/10 px-3 py-1.5 rounded text-white tracking-widest">SANDBOX BYPASS CORE</span>
                  </div>
                </div>
              </div>
            </div>
          }
        />

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {/* RescueLink Flip Card */}
          <FlipCard 
            className="md:h-[500px]"
            front={
              <div className="bg-[#1c1b1b]/70 backdrop-blur-md p-6 md:p-10 h-full flex flex-col border border-[#10B981]/20">
                <span className="font-mono text-[11px] text-[#10B981] mb-2 uppercase tracking-widest">Comm Protocol</span>
                <h4 className="font-serif text-2xl text-white mb-4">RescueLink Network</h4>
                <div className="h-48 overflow-hidden mb-4 border border-white/10 flex items-center justify-center relative bg-white">
                  <img alt="RescueLink Network" className="w-full h-full object-contain p-4 opacity-80 grayscale group-hover:grayscale-0 transition-all" src="https://upload.wikimedia.org/wikipedia/commons/2/21/IEEE_logo.svg" />
                </div>
                <p className="font-sans text-sm text-white/60 flex-grow">An IEEE SPS Kerala Chapter humanitarian initiative focused on deploying localized, long-range mesh networks for resilient communications during emergencies.</p>
                <div className="pt-4 mt-6 border-t border-white/10 flex justify-between items-center">
                  <span className="font-mono text-[11px] text-white">IEEE SPS KERALA</span>
                  <Radio className="text-white/40" size={20} />
                </div>
              </div>
            }
            back={
              <div className="bg-[#10B981]/10 backdrop-blur-md p-6 md:p-10 h-full border border-[#10B981]/40 flex flex-col justify-center">
                <h3 className="font-mono text-[13px] text-[#10B981] uppercase mb-4 tracking-widest">Network Initiative Summary</h3>
                <p className="font-sans text-sm text-white/80 mb-6 flex-grow leading-relaxed">Built using LoRa 433MHz transceiver modules to ensure robust connectivity in remote and disaster-stricken zones without relying on standard cellular infrastructure. The system utilizes a lightweight flood-routing mesh protocol for reliable telemetry and message propagation across extended ranges exceeding 5 kilometers between nodes. It heavily leverages low-power wide-area network (LPWAN) topologies to maintain critical communication channels during power grid failures or emergency rescue operations.</p>
                <a className="text-white font-mono text-[11px] border-b border-[#10B981] self-start hover:text-[#10B981] transition-all uppercase tracking-widest cursor-none z-10 relative pb-1" href="https://www.linkedin.com/posts/ieeespskc_t4g-ieeehtb-share-7263498796767035392-QcBr" onClick={(e) => e.stopPropagation()} target="_blank" rel="noreferrer">View Initiative Link</a>
              </div>
            }
          />

          {/* RFID Attendance Flip Card */}
          <FlipCard 
            className="md:h-[500px]"
            front={
              <div className="bg-[#1c1b1b]/70 backdrop-blur-md p-6 md:p-10 h-full flex flex-col border border-[#10B981]/20">
                <span className="font-mono text-[11px] text-white/40 mb-2 uppercase tracking-widest">Ident Logic</span>
                <h4 className="font-serif text-2xl text-white mb-4">RFID Management System</h4>
                <div className="h-48 overflow-hidden mb-4 border border-white/10">
                  <img alt="RFID System" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2bHkfFvyfUXiWqcrjp2a_Utp7_w_x6H8faBih1l-PJ9OpmJyDamjBBDeZFEhB6_nwVmp5ogDm5YfEiFpHi95TMXZImxDm4AkI3ciUQrPh8NG-WZb6goBwuuyM3BO3Ow59wLFHHtqh3T70NAJAk3Vo8c6x9_SrM4Zjezd-BrgWa1CMKNGHhVSjii__Uah52bab8PaAyqdvIMmY1UsY1JxS9y0s67TQ3wIEltSn5nNV32TJFEA51yle5fRCjk9HbarP_Wc40Xv5irE" />
                </div>
                <p className="font-sans text-sm text-white/60 flex-grow">An advanced computer architecture project focusing on secure high-frequency RFID authentication logic and digital passkey verification loops.</p>
                <div className="pt-4 border-t mt-6 border-white/10 flex justify-between items-center">
                  <span className="font-mono text-[11px] text-[#10B981] tracking-widest uppercase">Arduino Mega 2560</span>
                  <CreditCard className="text-white/40" size={20} />
                </div>
              </div>
            }
            back={
              <div className="bg-[#1c1b1b] backdrop-blur-md p-6 md:p-10 h-full border border-white/20 flex flex-col justify-center">
                <h3 className="font-mono text-[13px] text-[#ba1a1a] uppercase mb-4 tracking-widest">System Stack & Specs</h3>
                <ul className="space-y-2 text-white/70 font-mono text-[11px] mb-6 flex-grow uppercase tracking-widest">
                  <li>• Controller: Arduino Mega 2560 R3</li>
                  <li>• Frequency: 13.56 MHz (HF)</li>
                  <li>• Interface: SPI / MFRC522</li>
                  <li>• Verif: Software-based Passkey</li>
                </ul>
                <p className="font-sans text-sm text-white/60 mb-6 leading-relaxed flex-grow">A localized access control perimeter designed to read, authenticate, and register high-frequency passive tags in real-time. The framework processes unique user identification through high-speed SPI communication and establishes virtual access barriers via strict serial authentication, effectively isolating digital logging mechanisms from standard mechanical solenoid constraints to improve resilience.</p>
              </div>
            }
          />
        </div>
      </section>
    </div>
  );
}
