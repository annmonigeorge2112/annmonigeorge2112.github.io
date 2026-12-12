import {
  Home,
  Briefcase,
  KanbanSquare,
  Award,
  Mail,
  Star,
  Menu,
  X,
  Sprout,
  Sun,
  Leaf,
  Snowflake,
  RefreshCw,
  Trophy,
  Mic,
  HeartHandshake,
  Calendar
} from 'lucide-react';
import { useState } from 'react';
import { BotanicalTheme } from './CreeperScrollIndicator';

const navItems = [
  { id: 'home', label: 'HOME', icon: Home },
  { id: 'internships', label: 'INTERNSHIPS', icon: Briefcase },
  { id: 'projects', label: 'PROJECTS', icon: KanbanSquare },
  { id: 'leadership', label: 'LEADERSHIP', icon: Star },
  { id: 'certifications', label: 'CERTIFICATIONS', icon: Award },
  { id: 'awards', label: 'AWARDS & ACCOLADES', icon: Trophy },
  { id: 'volunteer', label: 'VOLUNTEER SERVICES', icon: HeartHandshake },
  { id: 'mc-profile', label: 'HOSTING & EVENT FACILITATION', icon: Mic },
  { id: 'experiences-engagements', label: 'EXPERIENCES & ENGAGEMENTS', icon: Calendar },
  { id: 'contact', label: 'CONTACT', icon: Mail },
];

const bottomLinks = [
  { label: 'LINKEDIN', url: 'https://www.linkedin.com/in/ann-moni-george-2b3b4b34b/' },
  { label: 'GITHUB', url: 'https://github.com/annmonigeorge2112' },
  { label: 'IEEE', url: '#' }
];

interface SidebarProps {
  activeSection: string;
  setActiveSection: (id: string) => void;
  botanicalTheme: BotanicalTheme;
  setBotanicalTheme: (theme: BotanicalTheme) => void;
  isAutoSeason: boolean;
  setIsAutoSeason: (val: boolean) => void;
  onExportPDF: () => void;
}

export function Sidebar({ 
  activeSection, 
  setActiveSection, 
  botanicalTheme, 
  setBotanicalTheme,
  isAutoSeason,
  setIsAutoSeason,
  onExportPDF,
}: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Dynamic Theme Styling configurations
  const themeColors: Record<BotanicalTheme, string> = {
    spring: '#00df89',
    summer: '#fbbf24',
    autumn: '#f97316',
    winter: '#38bdf8',
  };

  const activeColor = themeColors[botanicalTheme] || '#00df89';

  return (
    <>
      {/* Mobile Toggle */}
      <button 
        className="md:hidden fixed top-6 right-6 z-50 text-white bg-black/60 backdrop-blur-md border border-white/10 p-2.5 rounded-lg"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar Navigation */}
      <nav className={`
        fixed md:sticky top-0 left-0 h-screen w-72 bg-brand-bg md:bg-transparent
        border-r border-brand-border flex flex-col pt-12 pb-8 px-8
        transition-transform duration-300 z-40 overflow-y-auto
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        {/* Brand */}
        <div className="mb-4">
          <p className="font-mono text-[9px] text-brand-green tracking-[0.18em] leading-relaxed uppercase font-bold" style={{ color: activeColor }}>
            Holistic Portfolio &<br />ECE Profile
          </p>
        </div>

        {/* Primary Nav */}
        <div className="flex-1 space-y-1.5">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            const Icon = item.icon;
            return (
              <div key={item.id} className="w-full">
                <button
                  onClick={() => {
                    setActiveSection(item.id);
                    setIsOpen(false); // Close mobile sidebar on select
                  }}
                  className={`
                    w-full flex items-center space-x-3 px-3 py-2 text-xs tracking-wider font-semibold
                    transition-all duration-200 border-l-2 rounded-r-md whitespace-nowrap
                    ${isActive 
                      ? 'border-brand-green text-white bg-brand-surface-dim/80' 
                      : 'border-transparent text-gray-400 hover:text-white hover:bg-brand-surface-dim/40'}
                  `}
                  style={{ borderLeftColor: isActive ? activeColor : 'transparent' }}
                >
                  <Icon size={14} className="transition-colors duration-200 shrink-0" style={{ color: isActive ? activeColor : undefined }} />
                  <span>{item.label}</span>
                </button>
              </div>
            );
          })}
        </div>



        {/* Seasonal Flora Selector */}
        <div className="pt-5 border-t border-brand-border text-left mb-5">
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-[9px] text-brand-green tracking-[0.2em] uppercase font-bold">
              PATHWAY FLORA
            </span>
            {isAutoSeason ? (
              <div className="flex items-center space-x-1">
                <span className="inline-block w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: activeColor }} />
                <span className="font-mono text-[8px] tracking-[0.1em] uppercase font-bold" style={{ color: activeColor }}>
                  AUTO ACTIVE
                </span>
              </div>
            ) : (
              <button 
                onClick={() => setIsAutoSeason(true)}
                title="Reset to automatically match current date"
                className="flex items-center space-x-1 group/sync hover:opacity-100 opacity-60 transition-opacity"
              >
                <RefreshCw size={9} className="animate-spin text-gray-400 group-hover/sync:text-brand-green" />
                <span className="font-mono text-[8px] text-gray-400 tracking-[0.1em] uppercase font-bold group-hover/sync:text-white hover:underline">
                  SYNC AUTO
                </span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-4 gap-1.5 p-1 bg-black/40 border border-brand-border/40 rounded-lg">
            {[
              { id: 'spring', label: 'SPRING', icon: Sprout, color: 'text-[#00df89]', bg: 'hover:bg-[#00df89]/10' },
              { id: 'summer', label: 'SUMMER', icon: Sun, color: 'text-[#fbbf24]', bg: 'hover:bg-[#fbbf24]/10' },
              { id: 'autumn', label: 'AUTUMN', icon: Leaf, color: 'text-[#f97316]', bg: 'hover:bg-[#f97316]/10' },
              { id: 'winter', label: 'WINTER', icon: Snowflake, color: 'text-[#38bdf8]', bg: 'hover:bg-[#38bdf8]/10' }
            ].map((season) => {
              const isSelected = botanicalTheme === season.id;
              const IconComponent = season.icon;
              return (
                <button
                  key={season.id}
                  onClick={() => setBotanicalTheme(season.id as any)}
                  title={`Manually switch view to ${season.label}`}
                  className={`
                    flex flex-col items-center justify-center py-2 px-1 rounded transition-all duration-300 relative group/btn
                    ${isSelected ? 'bg-white/5 border border-brand-border/60 shadow-[0_0_10px_rgba(255,255,255,0.02)]' : 'border border-transparent ' + season.bg}
                  `}
                >
                  <IconComponent 
                    size={14} 
                    className={`
                      transition-transform duration-500 group-hover/btn:scale-110 
                      ${isSelected ? season.color : 'text-gray-500 hover:text-white'}
                    `} 
                  />
                  <span className="font-mono text-[7px] tracking-wider text-gray-400 mt-1 uppercase scale-[0.9]">
                    {season.label.slice(0, 4)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* PDF Export Premium Area */}
        <div className="pt-4 pb-2 text-left shrink-0">
          <button
            onClick={() => {
              onExportPDF();
              setIsOpen(false);
            }}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 border text-white hover:text-black transition-all duration-300 rounded-lg group select-none text-left cursor-pointer"
            style={{ 
              borderColor: activeColor + '44',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = activeColor;
              e.currentTarget.style.backgroundColor = activeColor;
              e.currentTarget.style.color = '#000000';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = activeColor + '44';
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = '#ffffff';
            }}
          >
            <span className="font-mono text-[9px] tracking-[0.2em] uppercase font-bold text-center w-full">
              Export Resume PDF
            </span>
          </button>
        </div>

        {/* Bottom Links */}
        <div className="mt-auto pt-5 border-t border-brand-border space-y-3">
          {bottomLinks.map((link) => (
            <a 
              key={link.label} 
              href={link.url}
              target={link.url !== '#' ? '_blank' : undefined}
              rel={link.url !== '#' ? 'noopener noreferrer' : undefined}
              className="block font-mono text-[10px] text-gray-400 tracking-widest hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
