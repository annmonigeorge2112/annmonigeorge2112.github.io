import { Terminal, Cpu, ShieldCheck, Microchip, ExternalLink } from 'lucide-react';

export function DRDOInternship() {
  return (
    <div className="flex flex-col text-gray-200">
      {/* Hero Section */}
      <section className="mb-12">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 border-b border-white/10 pb-12">
          <div className="max-w-3xl">
            <span className="font-mono text-sm uppercase tracking-widest text-[#8e9191] mb-4 block">Case Study // 2025</span>
            <h1 className="font-serif text-4xl md:text-5xl leading-tight mb-8">
              DRDO Internship 2025 (BLDC Motor + STM32): <br />
              <span className="italic text-[#c4c7c7]">Vehicle Electronics & Firmware</span>
            </h1>
            <div className="flex flex-wrap gap-4">
              <span className="bg-[#1e1f1f] border border-white/10 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-white">STM32F407G</span>
              <span className="bg-[#1e1f1f] border border-white/10 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-white">BLDC Motor Control</span>
              <span className="bg-[#1e1f1f] border border-white/10 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-white">Firmware Development</span>
              <span className="bg-[#1e1f1f] border border-white/10 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-white">Real-Time Systems</span>
            </div>
          </div>
          <div className="w-full md:w-1/3 pt-4">
            <div className="border-l-2 border-white pl-6 py-2">
              <p className="font-mono text-[13px] uppercase text-[#c4c7c7] mb-2 tracking-widest">Role</p>
              <p className="font-sans text-lg font-medium text-white">Senior Embedded Systems Engineer (Intern)</p>
              <p className="font-sans text-sm text-[#8e9191] mt-2 leading-relaxed">Combat Vehicles Research & Development Establishment (CVRDE)</p>
              <p className="font-sans text-sm text-[#c4c7c7] mt-1">Vehicle Electronics Division</p>
              <p className="font-sans text-sm text-[#c4c7c7]">Mentor: Ms. Selvathai - Scientist 'F'</p>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Overview Bento */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-16">
        <div className="md:col-span-8 flex flex-col gap-6">
          <div className="bg-[#1a1b1b]/50 backdrop-blur-sm p-8 border border-white/5">
            <h2 className="font-serif text-3xl mb-6 text-white font-medium">Overview</h2>
            <p className="font-serif text-xl text-white/90 italic tracking-wide leading-relaxed mb-6 font-light">
              "Architected production-grade firmware for advanced vehicle electronics, focusing on high-reliability environments and mission-critical safety parameters. The project necessitated a deep integration of low-level hardware abstraction and high-level control logic."
            </p>
            <div className="h-[1px] bg-white/10 w-full my-8"></div>
            <h3 className="font-mono text-[13px] uppercase tracking-widest mb-6 text-[#cc334d]">Objectives</h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <Terminal className="text-white mt-1 w-5 h-5 flex-shrink-0" />
                <p className="font-sans text-base">Implement sophisticated BLDC motor control algorithms with precise field-oriented control (FOC) parameters.</p>
              </li>
              <li className="flex items-start gap-4">
                <Cpu className="text-white mt-1 w-5 h-5 flex-shrink-0" />
                <p className="font-sans text-base">Develop multi-protocol GPIO interfacing layers to handle complex sensor arrays and actuator feedback loops.</p>
              </li>
              <li className="flex items-start gap-4">
                <ShieldCheck className="text-white mt-1 w-5 h-5 flex-shrink-0" />
                <p className="font-sans text-base">Execute real-time system validation employing advanced profiling and hardware-in-the-loop (HIL) testing methodologies.</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="md:col-span-4 bg-white text-black p-8 flex flex-col justify-between border border-white">
          <div>
            <h3 className="font-mono text-[13px] uppercase mb-8 tracking-widest opacity-70">Technical Stack</h3>
            <div className="space-y-6">
              <div>
                <p className="font-mono text-[11px] uppercase opacity-50 mb-1">Architecture</p>
                <p className="font-serif text-2xl font-normal">ARM Cortex-M4</p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase opacity-50 mb-1">MCU</p>
                <p className="font-serif text-2xl font-normal">STM32F407G</p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase opacity-50 mb-1">Protocol</p>
                <p className="font-serif text-2xl font-normal">CAN Bus / SPI / I2C</p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase opacity-50 mb-1">Paradigm</p>
                <p className="font-serif text-2xl font-normal">RTOS Interfacing</p>
              </div>
            </div>
          </div>
          <div className="mt-12 flex justify-end text-black">
            <Microchip className="w-12 h-12 opacity-20" />
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="aspect-square relative overflow-hidden group border border-white/5">
            <img 
              src="https://lh3.googleusercontent.com/aida/ADBb0ujsQpZXwdvpMX0wTVQmReAw_j3aioDRIQfoq8kdN20L5ZIYkEfRhrh3OaUVUlsn6M40_EwGTSjqme1RJwt8l_slJnET4Ce-ymUzTJjcshIfMGyZuqFMupvU4RHgwxu8uNb7dJ_DfXCOYiteFFuFNhXpxluigOMkMdSbY2THm8EK1PIkfOQ6lHrHJe-eqpVUR7DLjGtfcjv5w5Q0-_lBKovNXaUY3JUO_9Bp_nRr-mWmADT1Jg3kRaKsmzs" 
              alt="Semiconductor" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            />
            <div className="absolute bottom-0 left-0 p-6 bg-black/90 backdrop-blur-sm w-full translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <p className="font-mono text-sm uppercase text-[#cc334d] mb-1">Visual 01: Semiconductor Architecture</p>
              <p className="font-sans text-sm text-[#c4c7c7]">Macro detail of the custom processing unit used for BLDC control logic.</p>
            </div>
          </div>
          <div className="aspect-square relative overflow-hidden group border border-white/5">
            <img 
              src="https://lh3.googleusercontent.com/aida/ADBb0ujBdlX6Qqs-WrsYt38SY3l-0uOGjcZwDT9Iiz8DQ4vH6iKT4NquY2ovgLEeCvhZWf2dt28ShEbouh89TlVSUNW2GUc7jhsnSJ7tzh7zcEAg9YKhcgQ9R-ZAyOM3WypFOcsLQuwC3seR82CPWQnWcu7RekKnLWfs43x9h5ZKcva74QGpKVUX5WzxUYKjC--W1qROL1LfkzyoACvOVml2RyegpObwgPrtgQuOqtJtf0ZVfPeJt_f-YyDEEDo" 
              alt="Integrated Pathways" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            />
            <div className="absolute bottom-0 left-0 p-6 bg-black/90 backdrop-blur-sm w-full translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <p className="font-mono text-sm uppercase text-[#10b981] mb-1">Visual 02: Integrated Pathways</p>
              <p className="font-sans text-sm text-[#c4c7c7]">Visualization of multi-protocol GPIO interfacing and routing complexity.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Deep Dive Section */}
      <section className="mb-24">
        <div className="max-w-4xl">
          <h2 className="font-serif text-3xl mb-12">Testing & Validation</h2>
          <div className="space-y-12">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-12 h-12 flex-shrink-0 bg-[#1e1f1f] flex items-center justify-center border border-white/10">
                <span className="font-mono text-sm text-white">01</span>
              </div>
              <div>
                <h4 className="font-sans text-xl font-bold mb-2">Real-Time Profiling</h4>
                <p className="font-sans text-base text-[#c4c7c7] leading-relaxed">Deployed custom instrumentation hooks within the firmware to measure interrupt latency and task execution timing with microsecond precision, ensuring the BLDC commutation cycles never missed a critical window.</p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-12 h-12 flex-shrink-0 bg-[#1e1f1f] flex items-center justify-center border border-white/10">
                <span className="font-mono text-sm text-white">02</span>
              </div>
              <div>
                <h4 className="font-sans text-xl font-bold mb-2">Hardware-in-the-loop (HIL)</h4>
                <p className="font-sans text-base text-[#c4c7c7] leading-relaxed">Created a simulated vehicle environment that interfaced directly with the STM32F407G, allowing for stress-testing of motor control algorithms under extreme electrical noise and simulated mechanical failure states.</p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-12 h-12 flex-shrink-0 bg-[#1e1f1f] flex items-center justify-center border border-white/10">
                <span className="font-mono text-sm text-white">03</span>
              </div>
              <div>
                <h4 className="font-sans text-xl font-bold mb-2">Firmware Hardening</h4>
                <p className="font-sans text-base text-[#c4c7c7] leading-relaxed">Conducted comprehensive memory leak audits and stack depth analysis to ensure 100% uptime in high-vibration, high-temperature operational environments typical of CVRDE combat vehicles.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-[#1e1f1f]/30 backdrop-blur-sm p-12 md:p-24 text-center border border-white/10 mb-24">
        <h3 className="font-serif text-2xl mb-6 italic font-light text-white leading-relaxed">"The intersection of mechanical brute force and digital precision is where modern defense systems thrive."</h3>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8e9191] m-0">— Technical Summary, DRDO CVRDE Archive</p>
      </section>

      {/* Artifacts */}
      <section>
        <h2 className="font-serif text-3xl mb-12">Technical Legitimacy & Artifacts</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Card 1 */}
          <div className="bg-[#1e1f1f]/40 p-8 border-l-4 border-[#cc334d] flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-2xl mb-4">Official Internship Report</h3>
              <p className="font-sans text-base text-[#c4c7c7] mb-8">Comprehensive technical documentation covering firmware architecture, BLDC control methodology, and validation results submitted to CVRDE.</p>
              <div className="aspect-[3/4] bg-white/5 relative overflow-hidden border border-white/10 mb-8 cursor-pointer hover:bg-white/10 transition-all group">
                <div className="absolute inset-0 p-8 flex flex-col gap-4">
                  <div className="h-1 bg-[#cc334d]/40 w-1/4"></div>
                  <div className="h-8 bg-white/10 w-3/4"></div>
                  <div className="h-4 bg-white/10 w-1/2"></div>
                  <div className="mt-auto flex justify-between items-end">
                    <div className="space-y-2">
                      <div className="h-2 bg-white/10 w-24"></div>
                      <div className="h-2 bg-white/10 w-32"></div>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-[11px] uppercase text-[#cc334d]">Executive Summary</p>
                      <p className="font-mono text-xs text-white/40 mt-1">75 Pages</p>
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-sm">
                  <ExternalLink className="w-12 h-12 text-white" />
                </div>
              </div>
            </div>
            <a href="https://drive.google.com/file/d/1p87tPy06C1UoutJpfXM9xZSC8GVE1dLC/view?usp=drive_link" target="_blank" rel="noreferrer" className="block w-full py-4 border border-white font-mono text-sm uppercase text-center hover:bg-white hover:text-black transition-all">View Technical Report</a>
          </div>

          {/* Card 2 */}
          <div className="bg-[#1e1f1f]/40 p-8 border-l-4 border-[#047857] flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-2xl mb-4">Certificate of Completion</h3>
              <p className="font-sans text-base text-[#c4c7c7] mb-8">Official recognition of service and technical contribution at Combat Vehicles Research & Development Establishment (DRDO).</p>
              <div className="aspect-video bg-white/5 flex items-center justify-center border border-white/10 mb-8 p-4">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwYcDc_ScchRw4pwMxBUEffizziil_WJOkNxSPnaXGkqMvz-29M4rJZrs3tTJVu7qmFQUZT6EfbHA3AjvqnGPlmNrbBAkhosbPkkqgr7osD73jJMSFoPKM9lblq5Z33-9fPv9XmjFLGJTmfV6lfPYqLXDFKE1-NaYjGdSzs4SQ9y5WMHx_8tXemLLnk7BZs29U41acaa7xCbFbNbEG10hNmhZzsynFFkXY5Nhc3bF2x7_u8nqiBaHyBvhYoSdLVyRnSsZ7kVvj0Yk" 
                  alt="Certificate" 
                  className="w-full h-full object-contain filter grayscale hover:grayscale-0 transition-all duration-500" 
                />
              </div>
            </div>
            <a href="https://lh3.googleusercontent.com/aida-public/AB6AXuDwYcDc_ScchRw4pwMxBUEffizziil_WJOkNxSPnaXGkqMvz-29M4rJZrs3tTJVu7qmFQUZT6EfbHA3AjvqnGPlmNrbBAkhosbPkkqgr7osD73jJMSFoPKM9lblq5Z33-9fPv9XmjFLGJTmfV6lfPYqLXDFKE1-NaYjGdSzs4SQ9y5WMHx_8tXemLLnk7BZs29U41acaa7xCbFbNbEG10hNmhZzsynFFkXY5Nhc3bF2x7_u8nqiBaHyBvhYoSdLVyRnSsZ7kVvj0Yk" target="_blank" rel="noreferrer" className="block w-full py-4 border border-white font-mono text-sm uppercase text-center hover:bg-white hover:text-black transition-all">Verify Certification</a>
          </div>

        </div>
      </section>

    </div>
  );
}
