import React, { useState } from 'react';
import { ChevronDown, RotateCw, Activity, Compass, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DRDOInternship } from './DRDOInternship';
import { DRDOInternship2024 } from './DRDOInternship2024';

const drdoBanner = new URL('../assets/images/drdo_banner_1780588833179.png', import.meta.url).href;

interface OnlineInternshipData {
  title: string;
  subtitle: string;
  period: string;
  teaser: string;
  expanded: string;
  domains: string[];
  icon: React.ReactNode;
}

function InternshipFlipCard({ item }: { item: OnlineInternshipData }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="group w-full h-[580px] md:h-[540px] [perspective:1200px] cursor-pointer relative"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div 
        className={`relative w-full h-full duration-700 transition-all [transform-style:preserve-3d] ${
          isFlipped ? '[transform:rotateY(180deg)]' : ''
        }`}
      >
        {/* FRONT SIDE (Teaser) */}
        <div 
          className="absolute inset-0 w-full h-full bg-[#050a08]/85 backdrop-blur-md border border-brand-green/20 rounded-xl p-6 md:p-8 flex flex-col justify-between shadow-[0_0_30px_rgba(0,0,0,0.5)] transition-all duration-300 hover:border-brand-green/50 hover:shadow-[0_0_40px_rgba(0,223,137,0.04)]"
          style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
        >
          <div className="flex-1 flex flex-col justify-between">
            {/* Header */}
            <div>
              <div className="flex justify-between items-start gap-3 mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 border border-brand-green/20 bg-brand-green/5 rounded">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-serif text-lg md:text-xl text-white tracking-wide font-semibold">{item.title}</h3>
                    <p className="font-mono text-[10px] md:text-xs text-brand-green tracking-wider uppercase mt-0.5">{item.subtitle}</p>
                  </div>
                </div>
                <div className="shrink-0 font-mono text-[9px] md:text-xs bg-brand-green/10 text-[#00df89] px-2.5 py-1 rounded border border-brand-green/20 uppercase tracking-wider flex items-center gap-1.5 font-bold">
                  <span className="w-1.5 h-1.5 bg-[#00df89] rounded-full animate-pulse" />
                  {item.period}
                </div>
              </div>

              {/* Teaser Paragraph */}
              <div className="mt-8 relative py-4 px-6 bg-white/[0.02] border border-white/5 rounded-lg">
                <span className="absolute top-0 left-4 -translate-y-1/2 font-serif text-4xl text-brand-green/30 select-none">“</span>
                <p className="font-serif text-base md:text-lg text-gray-200 italic leading-relaxed font-light text-left">
                  {item.teaser}
                </p>
                <span className="absolute bottom-0 right-4 translate-y-1/2 font-serif text-4xl text-brand-green/30 select-none">”</span>
              </div>
            </div>

            {/* Tap cue at bottom center of teaser body */}
            <div className="flex items-center gap-2 text-[11px] text-white/50 bg-[#0d2118]/60 border border-brand-green/20 py-2.5 px-4 rounded w-fit self-center tracking-widest uppercase font-mono animate-pulse">
              <Info className="w-3.5 h-3.5 text-[#00df89]" />
              Click Card to Reveal Brief
            </div>
          </div>

          {/* Footer Info */}
          <div className="flex justify-between items-center pt-4 border-t border-white/5 font-mono text-[10px] text-white/40">
            <span className="flex items-center gap-1 hover:text-[#00df89] transition-colors">
              <RotateCw className="w-3.5 h-3.5 text-[#00df89] group-hover:rotate-180 transition-transform duration-700" />
              Flip for detail
            </span>
            <span className="text-[9px] tracking-widest text-[#00df89]/70 uppercase font-bold">TEASER FRONT</span>
          </div>
        </div>

        {/* BACK SIDE (Detailed Expanded Brief) */}
        <div 
          className="absolute inset-0 w-full h-full bg-[#030805]/95 backdrop-blur-md border border-brand-green/45 rounded-xl p-6 md:p-8 flex flex-col justify-between shadow-[0_0_40px_rgba(0,223,137,0.06)] overflow-hidden"
          style={{ 
            backfaceVisibility: 'hidden', 
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            WebkitTransform: 'rotateY(180deg)'
          }}
        >
          <div className="flex flex-col h-[calc(100%-48px)]">
            {/* Header */}
            <div className="flex justify-between items-start gap-3 mb-4 pb-3 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="p-2 border border-brand-green/30 bg-brand-green/10 rounded">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-serif text-base md:text-lg text-white font-semibold">{item.title}</h3>
                  <p className="font-mono text-[10px] text-brand-green tracking-wider uppercase mt-0.5">{item.subtitle}</p>
                </div>
              </div>
              <div className="shrink-0 font-mono text-[9px] md:text-xs bg-brand-green/10 text-[#00df89] px-2.5 py-1 rounded border border-brand-green/20 uppercase tracking-widest font-bold">
                {item.period}
              </div>
            </div>

            {/* Detailed Body Scrollable area */}
            <div 
              className="flex-1 overflow-y-auto pr-2 text-xs md:text-[13px] text-gray-300 leading-relaxed font-light text-left select-text"
              onClick={(e) => e.stopPropagation()} // Let users select text/interact with scrollbar without triggering flip
            >
              <div className="space-y-4 pr-1">
                {item.expanded.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="text-gray-300 font-light italic-none whitespace-pre-line leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Domains Pills */}
            <div className="flex flex-wrap gap-1.5 pt-4 mt-3 border-t border-white/5">
              {item.domains.map((domain, index) => (
                <span 
                  key={index} 
                  className="font-mono text-[9px] text-[#00df89]/95 bg-[#00df89]/5 border border-brand-green/20 px-2.5 py-0.5 rounded uppercase tracking-wider font-medium hover:bg-[#00df89]/10 transition-colors"
                >
                  {domain}
                </span>
              ))}
            </div>
          </div>

          {/* Footer Info */}
          <div className="flex justify-between items-center pt-3 border-t border-white/5 font-mono text-[10px] text-white/40">
            <span className="flex items-center gap-1.5">
              <RotateCw className="w-3.5 h-3.5 text-[#00df89] group-hover:-rotate-180 transition-transform duration-700" />
              Flip back to teaser
            </span>
            <span className="text-[9px] tracking-widest text-[#00df89]/95 uppercase font-bold">EXPANDED BRIEF</span>
          </div>
        </div>
      </div>
    </div>
  );
}


export function Internships() {
  const [isInternshipOpen, setIsInternshipOpen] = useState(false);
  const [isInternship2Open, setIsInternship2Open] = useState(false);

  return (
    <div className="w-full flex flex-col items-center">
      {/* Immersive Combined DRDO Professional Header with integrated Background Banner */}
      <div className="w-full max-w-5xl mb-12 overflow-hidden border border-brand-green/20 rounded-2xl relative group shadow-[0_0_50px_rgba(0,0,0,0.6)] bg-[#030704]/90 backdrop-blur-md py-12 px-6 md:p-16 text-center">
        {/* Background Banner Image as a subtle hint */}
        <div className="absolute inset-0 z-0 bg-black">
          <img 
            src={drdoBanner} 
            alt="DRDO Background Specimen" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[center_55%] scale-[1.05] group-hover:scale-[1.02] opacity-[0.38] transition-transform duration-1000 ease-out"
          />
          {/* Subtle gradient overlays to ensure extreme legibility ("shadow-y so all writings are seen") */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/45 to-black/90" />
        </div>

        {/* Content container raised above the background image */}
        <div className="relative z-10 w-full flex flex-col items-center">
          {/* Futuristic badge overlay */}
          <div className="mb-6 bg-[#00df89]/10 border border-brand-green/30 px-3 py-1.5 rounded font-mono text-[9px] md:text-xs tracking-[0.25em] text-[#00df89] uppercase flex items-center gap-2 font-bold max-w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00df89] animate-pulse" />
            Official Research Exhibits
          </div>

          <h2 className="font-serif text-3xl md:text-5xl tracking-wide mb-6 uppercase text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
            Professional Experience
          </h2>

          <p className="font-mono text-[11px] md:text-sm text-brand-green tracking-[0.2em] uppercase max-w-4xl mx-auto leading-relaxed drop-shadow-[0_1px_5px_rgba(0,0,0,0.9)]">
            Combat Vehicles Research & Development Establishment (CVRDE)
          </p>

          <div className="flex flex-col gap-1.5 mt-6 uppercase tracking-widest text-xs md:text-sm border border-[#00df89]/20 py-5 px-6 md:px-10 bg-black/75 rounded-xl mx-auto max-w-2xl backdrop-blur-sm shadow-[0_4px_20px_rgba(0,0,0,0.4)]">
            <span className="text-[#b5d0fd] font-bold tracking-[0.15em] text-sm md:text-base">Defence Research and Development Organisation (DRDO)</span>
            <span className="text-brand-green font-medium text-[11px] md:text-xs tracking-[0.2em] mt-1">Ministry of Defence</span>
            <span className="text-white/50 text-[10px] md:text-xs tracking-[0.15em]">Government of India</span>
          </div>

          {/* Elegant minimalist divider line inside the card */}
          <div className="w-full max-w-lg flex items-center justify-center pt-8 opacity-40">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-brand-green/50" />
            <div className="w-1 h-1 bg-brand-green rotate-45 mx-3 shrink-0 shadow-[0_0_6px_#00df89]" />
            <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-brand-green/50" />
          </div>
        </div>
      </div>

      {/* Internship Dropdown */}
      <div className="w-full max-w-5xl mb-4 z-20 relative text-left">
        <button 
          onClick={() => setIsInternshipOpen(!isInternshipOpen)}
          className="w-full border border-brand-border bg-brand-surface/40 backdrop-blur-md p-6 md:px-10 flex justify-between items-center hover:bg-brand-surface/80 hover:border-brand-green transition-all"
        >
          <div className="flex items-start gap-4">
             <div className="w-2 h-2 bg-brand-green mt-2 flex-shrink-0" />
             <div className="flex flex-col items-start gap-1">
               <span className="font-mono text-xs md:text-sm tracking-[0.2em] text-white uppercase">Internship 1: Defence Research and Development Organisation (<span className="text-[#b5d0fd]">DRDO</span>)</span>
               <span className="font-mono text-xs md:text-sm tracking-[0.2em] text-brand-green uppercase">CVRDE 2025</span>
               <span className="font-mono text-[10px] md:text-xs tracking-[0.1em] text-white/60 uppercase">Embedded Programming using STM32F407G-DISC1 Microcontroller Board (BLDC Motor)</span>
             </div>
          </div>
          <motion.div animate={{ rotate: isInternshipOpen ? 180 : 0 }} className="text-brand-green">
            <ChevronDown />
          </motion.div>
        </button>
        
        <AnimatePresence>
          {isInternshipOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden bg-[#0a0a0a]/80 border-x border-b border-brand-border backdrop-blur-xl"
            >
              <div className="p-6 md:p-12 overflow-x-hidden">
                <DRDOInternship />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Internship Dropdown 2 */}
      <div className="w-full max-w-5xl mb-6 z-20 relative text-left">
        <button 
          onClick={() => setIsInternship2Open(!isInternship2Open)}
          className="w-full border border-brand-border bg-brand-surface/40 backdrop-blur-md p-6 md:px-10 flex justify-between items-center hover:bg-brand-surface/80 hover:border-brand-green transition-all"
        >
          <div className="flex items-start gap-4">
             <div className="w-2 h-2 bg-brand-green mt-2 flex-shrink-0" />
             <div className="flex flex-col items-start gap-1">
               <span className="font-mono text-xs md:text-sm tracking-[0.2em] text-white uppercase">Internship 2: Defence Research and Development Organisation (<span className="text-[#b5d0fd]">DRDO</span>)</span>
               <span className="font-mono text-xs md:text-sm tracking-[0.2em] text-brand-green uppercase">CVRDE 2024</span>
               <span className="font-mono text-[10px] md:text-xs tracking-[0.1em] text-white/60 uppercase">Study of MATLAB SIMULINK and Embedded Development using Arduino</span>
             </div>
          </div>
          <motion.div animate={{ rotate: isInternship2Open ? 180 : 0 }} className="text-brand-green">
            <ChevronDown />
          </motion.div>
        </button>
        
        <AnimatePresence>
          {isInternship2Open && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden bg-[#0a0a0a]/80 border-x border-b border-brand-border backdrop-blur-xl"
            >
              <div className="p-6 md:p-12 overflow-x-hidden">
                <DRDOInternship2024 />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Other Internships Section */}
      <div className="w-full max-w-5xl mb-24 z-20 relative text-left">
        <div className="w-full flex items-center justify-center my-12 opacity-60">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-brand-green/30 to-brand-green/60" />
          <span className="font-mono text-xs md:text-sm uppercase tracking-[0.3em] text-[#00df89] mx-6 shrink-0 px-4 py-1.5 border border-brand-green/20 bg-[#050a08]/90 backdrop-blur-md rounded shadow-[0_0_15px_rgba(0,223,137,0.08)]">
            Online Research Internships
          </span>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-brand-green/30 to-brand-green/60" />
        </div>

        {/* Friendly instruction banner */}
        <div className="text-center mb-8">
          <p className="font-mono text-[10px] md:text-xs text-gray-400 tracking-widest uppercase">
            ⚡ Click any card to flip and expand the technical details
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          {/* Card 1: IEEE EMBS Pune */}
          <InternshipFlipCard 
            item={{
              title: "IEEE EMBS Pune Chapter",
              subtitle: "Alzheimer's & IoT Research Domain",
              period: "June 2026",
              teaser: "Engineering the Memory of Tomorrow — Before It Fades. A research internship at the confluence of neurodegenerative medicine and connected intelligence — developing IoT-driven frameworks for post-diagnostic Alzheimer's care under the aegis of the Institute of Electrical and Electronics Engineers Engineering in Medicine and Biology Society, Pune.",
              expanded: "Alzheimer's Disease, that most insidious of neurological adversaries, robs its victims not merely of recollection but of identity itself — one synapse at a time. My internship with IEEE EMBS, Pune Chapter, situates me at the precise intersection where clinical compassion meets technological ingenuity.\n\nThe work focuses on post-diagnostic care — the long, demanding chapter that begins after the neurologist has delivered the verdict and the family must somehow hold everything together. Using Internet of Things architectures, the project aims to build systems that meaningfully reduce the cognitive and logistical burden on caregivers, while simultaneously preserving the dignity and safety of the patient. Think ambient monitoring, intelligent alerts, routine assistance, and seamless communication — technology that quietly does the heavy lifting so that the human relationship at the centre of caregiving can breathe.\n\nThe goal is not to replace the caregiver's presence but to augment their capacity — ensuring that neither patient nor caregiver is left navigating one of medicine's most exhausting diagnoses entirely alone.",
              domains: ["Biomedical IoT", "Post-Diagnostic Care", "Caregiver Support", "Smart Sensing", "Healthcare AI", "IEEE EMBS"],
              icon: <Activity className="w-5 h-5 text-[#00df89]" />
            }}
          />

          {/* Card 2: India Space Academy */}
          <InternshipFlipCard 
            item={{
              title: "India Space Academy",
              subtitle: "Remote Sensing & GIS using Python",
              period: "June 2026",
              teaser: "Reading the Earth From Orbit, One Pixel at a Time. A geospatial training and internship with India Space Academy, navigating the magnificent cartography of satellite imagery, remote sensing pipelines, and Python-powered spatial analysis — in service of decoding what our planet whispers from 600 kilometres above.",
              expanded: "Earth, it turns out, is an extraordinarily verbose planet — broadcasting terabytes of spectral data every single day across the electromagnetic spectrum, from the thermal infrared to the synthetic aperture radar. The India Space Academy's intensive Remote Sensing & GIS program is, in essence, a masterclass in listening.\n\nOver an immersive 30–45 day curriculum, I engaged with the full analytical pipeline of Earth observation: ingesting and preprocessing multispectral satellite imagery, performing spatial and radiometric analysis on geospatial datasets, and translating raw raster data into interpretable, decision-grade intelligence using Python. The program's pedagogy — live online lectures, LMS-archived recordings, and a capstone hands-on project — ensured that theoretical rigour was never decoupled from applied execution.\n\nThe internship phase, unlocked upon submission of the project, culminated in formal certification — a credential that marks not merely the completion of training, but the acquisition of a genuinely rare and consequential skill set in an era when geospatial data is quietly reshaping climate science, urban planning, agriculture, and national security alike.",
              domains: ["Remote Sensing", "GIS & Spatial", "Satellite Imagery", "Python Spatial", "Earth Observation", "Space Academy"],
              icon: <Compass className="w-5 h-5 text-[#00df89]" />
            }}
          />
        </div>
      </div>
    </div>
  );
}
