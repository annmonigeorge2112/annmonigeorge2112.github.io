import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { MainContent } from './components/MainContent';
import { CustomCursor } from './components/CustomCursor';
import { CreeperScrollIndicator, BotanicalTheme } from './components/CreeperScrollIndicator';
import { SeasonalDoodles } from './components/SeasonalDoodles';
import { CVPrintView } from './components/CVPrintView';

// Determine season automatically from month index
function getNaturalSeason(date: Date): BotanicalTheme {
  const month = date.getMonth(); // 0 is January, 11 is December
  if (month >= 2 && month <= 4) return 'spring';  // Mar, Apr, May
  if (month >= 5 && month <= 7) return 'summer';  // Jun, Jul, Aug
  if (month >= 8 && month <= 10) return 'autumn'; // Sep, Oct, Nov
  return 'winter';                                // Dec, Jan, Feb
}

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isAutoSeason, setIsAutoSeason] = useState(true);
  const [manualSeason, setManualSeason] = useState<BotanicalTheme | null>(null);
  const [isPrintOpen, setIsPrintOpen] = useState(false);

  // Compute active theme based on selected mode
  const currentNaturalSeason = getNaturalSeason(new Date());
  const botanicalTheme = isAutoSeason || !manualSeason ? currentNaturalSeason : manualSeason;

  const handleSetSeasonManually = (season: BotanicalTheme) => {
    setIsAutoSeason(false);
    setManualSeason(season);
  };

  const handleSetAutoSeason = (val: boolean) => {
    setIsAutoSeason(val);
    if (val) {
      setManualSeason(null);
    }
  };

  return (
    <>
      <div className="flex min-h-screen bg-brand-bg text-white selection:bg-brand-green selection:text-black relative no-print">
        <CustomCursor />
        <SeasonalDoodles theme={botanicalTheme} />
        <CreeperScrollIndicator theme={botanicalTheme} />
        <div className="atmospheric-aura" />
        <Sidebar 
          activeSection={activeSection} 
          setActiveSection={setActiveSection} 
          botanicalTheme={botanicalTheme}
          setBotanicalTheme={handleSetSeasonManually}
          isAutoSeason={isAutoSeason}
          setIsAutoSeason={handleSetAutoSeason}
          onExportPDF={() => setIsPrintOpen(true)}
        />
        <MainContent 
          activeSection={activeSection} 
          setActiveSection={setActiveSection}
          onExportPDF={() => setIsPrintOpen(true)}
        />
      </div>
      <CVPrintView 
        isOpen={isPrintOpen} 
        onClose={() => setIsPrintOpen(false)} 
      />
    </>
  );
}

