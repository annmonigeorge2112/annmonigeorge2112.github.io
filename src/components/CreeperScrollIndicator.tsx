import React, { useEffect, useState } from 'react';

export type BotanicalTheme = 'spring' | 'summer' | 'autumn' | 'winter';

interface BotanData {
  id: number;
  type: 'leaf' | 'daisy' | 'lily';
  x: number;
  y: number;
  angle: number;
  side: 'left' | 'right';
  progressThreshold: number;
}

interface CreeperScrollIndicatorProps {
  theme?: BotanicalTheme;
}

export function CreeperScrollIndicator({ theme = 'spring' }: CreeperScrollIndicatorProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [leafRotation, setLeafRotation] = useState(0);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let lastTime = performance.now();
    let velocity = 0;
    let animationFrameId: number;
    let scrollTimeout: NodeJS.Timeout;

    const handleScroll = () => {
      const totalScrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScrollable > 0) {
        const progress = window.scrollY / totalScrollable;
        setScrollProgress(progress);
      }

      const now = performance.now();
      const currentScrollY = window.scrollY;
      const dt = Math.max(now - lastTime, 1); // avoids NaN / division by zero
      const dy = currentScrollY - lastScrollY;

      // Check if actual scroll occurred
      if (Math.abs(dy) > 0.2) {
        const instantVelocity = dy / dt; // pixels per millisecond
        // Apply smooth lerp/damping to the velocity
        velocity = velocity * 0.35 + instantVelocity * 0.65;
      }

      lastScrollY = currentScrollY;
      lastTime = now;

      // Keep velocity decaying to zero if scrolling stops
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        velocity = 0;
      }, 50);
    };

    const updatePhysics = () => {
      // Natural passive decay when idle
      velocity *= 0.92;

      // Map velocity to angle. Down scroll -> positive rot; up scroll -> negative rot
      // Scale velocity to degrees (up to max +- 50 degrees for very fast scrolls)
      const targetRotation = Math.min(Math.max(velocity * 15, -50), 50);

      setLeafRotation((prev) => {
        // Continuous smooth rotation transitions
        const diff = targetRotation - prev;
        const next = prev + diff * 0.16;
        if (Math.abs(next) < 0.05 && Math.abs(velocity) < 0.001) {
          return 0;
        }
        return next;
      });

      animationFrameId = requestAnimationFrame(updatePhysics);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    animationFrameId = requestAnimationFrame(updatePhysics);

    // Initial sync
    const timer = setTimeout(handleScroll, 100);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
      clearTimeout(timer);
      clearTimeout(scrollTimeout);
    };
  }, []);

  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickY = e.clientY - rect.top;
    
    // Adjust for the top/bottom spacing of the clickable area
    const totalHeight = 550;
    const progress = Math.min(Math.max((clickY - 10) / totalHeight, 0), 1);
    
    const totalScrollable = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({
      top: progress * totalScrollable,
      behavior: 'smooth'
    });
  };

  // Botanical timeline positioned along the 550px tall SVG
  const botanicals: BotanData[] = [
    // --- Phase 1: Upper section (Leaves & Early Sprouts) --- 0% to 30%
    { id: 1, type: 'leaf', x: 23, y: 35, angle: 30, side: 'right', progressThreshold: 0.05 },
    { id: 2, type: 'leaf', x: 9, y: 65, angle: -145, side: 'left', progressThreshold: 0.10 },
    { id: 3, type: 'leaf', x: 24, y: 95, angle: 45, side: 'right', progressThreshold: 0.15 },
    { id: 4, type: 'leaf', x: 8, y: 130, angle: -130, side: 'left', progressThreshold: 0.22 },
    { id: 5, type: 'leaf', x: 25, y: 160, angle: 15, side: 'right', progressThreshold: 0.28 },

    // --- Phase 2: Mid-section (Lush Leaves & Charming Daisies) --- 30% to 65%
    { id: 6, type: 'daisy', x: 23, y: 195, angle: 0, side: 'right', progressThreshold: 0.34 },
    { id: 7, type: 'leaf', x: 8, y: 220, angle: -160, side: 'left', progressThreshold: 0.40 },
    { id: 8, type: 'daisy', x: 9, y: 255, angle: 30, side: 'left', progressThreshold: 0.46 },
    { id: 9, type: 'leaf', x: 24, y: 285, angle: 60, side: 'right', progressThreshold: 0.52 },
    { id: 10, type: 'daisy', x: 22, y: 320, angle: -15, side: 'right', progressThreshold: 0.58 },
    { id: 11, type: 'leaf', x: 8, y: 350, angle: -120, side: 'left', progressThreshold: 0.64 },

    // --- Phase 3: Bottom section (Glorious Lilies & Flowering Ivy) --- 65% to 100%
    { id: 12, type: 'lily', x: 23, y: 385, angle: 25, side: 'right', progressThreshold: 0.70 },
    { id: 13, type: 'leaf', x: 9, y: 415, angle: -150, side: 'left', progressThreshold: 0.75 },
    { id: 14, type: 'lily', x: 8, y: 445, angle: -30, side: 'left', progressThreshold: 0.81 },
    { id: 15, type: 'leaf', x: 24, y: 475, angle: 35, side: 'right', progressThreshold: 0.87 },
    { id: 16, type: 'lily', x: 22, y: 505, angle: 10, side: 'right', progressThreshold: 0.93 },
    { id: 17, type: 'leaf', x: 10, y: 535, angle: -110, side: 'left', progressThreshold: 0.98 }
  ];

  const height = 550;
  const currentY = scrollProgress * height;

  // Active theme properties mapping
  const themeColors: Record<BotanicalTheme, string> = {
    spring: '#00df89',
    summer: '#fbbf24',
    autumn: '#ea580c',
    winter: '#38bdf8'
  };

  const activeColor = themeColors[theme] || '#00df89';

  return (
    <div 
      className="fixed right-1 sm:right-3 top-1/2 -translate-y-1/2 h-[600px] w-12 z-50 flex flex-col items-center select-none cursor-pointer transition-all duration-700 ease-in-out opacity-40 hover:opacity-100 group"
      onClick={handleTrackClick}
      title="Creeper Scroll Track"
    >
      <style>{`
        @keyframes daisy-bloom-keyframes {
          0% {
            transform: scale(0) rotate(-45deg);
            opacity: 0;
            filter: brightness(0.6) saturate(0.5);
          }
          55% {
            transform: scale(1.85) rotate(15deg);
            opacity: 0.85;
            filter: brightness(1.15) saturate(1.35);
          }
          80% {
            transform: scale(1.3) rotate(-5deg);
            opacity: 0.95;
          }
          100% {
            transform: scale(1.45) rotate(0deg);
            opacity: 1;
            filter: brightness(1) saturate(1);
          }
        }

        @keyframes lily-bloom-keyframes {
          0% {
            transform: scale(0) translate(0, 7px) rotate(-30deg);
            opacity: 0;
            filter: brightness(0.5) saturate(0.4);
          }
          60% {
            transform: scale(1.9) translate(0, -3px) rotate(12deg);
            opacity: 0.9;
            filter: brightness(1.2) saturate(1.4);
          }
          85% {
            transform: scale(1.35) translate(0, 1px) rotate(-4deg);
            opacity: 0.95;
          }
          100% {
            transform: scale(1.45) translate(0, 0) rotate(0deg);
            opacity: 1;
            filter: brightness(1) saturate(1);
          }
        }

        @keyframes leaf-bloom-keyframes {
          0% {
            transform: scale(0) rotate(-40deg);
            opacity: 0;
          }
          65% {
            transform: scale(1.15) rotate(5deg);
            opacity: 0.9;
          }
          100% {
            transform: scale(0.85) rotate(0deg);
            opacity: 1;
          }
        }

        @keyframes pulse-glow {
          0%, 100% {
            filter: drop-shadow(0 0 2px rgba(255, 255, 255, 0.4));
          }
          50% {
            filter: drop-shadow(0 0 8px var(--active-theme-color, #00df89));
          }
        }

        .daisy-blooming {
          animation: daisy-bloom-keyframes 1.1s cubic-bezier(0.34, 1.56, 0.64, 1) forwards !important;
        }

        .lily-blooming {
          animation: lily-bloom-keyframes 1.25s cubic-bezier(0.34, 1.56, 0.64, 1) forwards !important;
        }

        .leaf-blooming {
          animation: leaf-bloom-keyframes 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards !important;
        }

        .viewport-center-highlight {
          animation: pulse-glow 2.2s infinite ease-in-out !important;
        }
      `}</style>
      {/* Super fine subtitle */}
      <span className="font-mono text-[8px] tracking-[0.25em] uppercase opacity-0 group-hover:opacity-85 transition-opacity duration-300 mb-1 font-semibold" style={{ color: activeColor }}>
        {theme}
      </span>

      <div className="relative w-8 h-[550px]">
        {/* Ambient glow behind the active portion of the vine */}
        <div 
          className="absolute left-1/2 -translate-x-1/2 top-0 w-[2.5px] rounded-full transition-all duration-300"
          style={{ 
            height: `${currentY}px`,
            backgroundColor: activeColor,
            boxShadow: `0 0 10px ${activeColor}`,
            opacity: 0.2
          }}
        />

        <svg 
          width="32" 
          height="550" 
          viewBox="0 0 32 550" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="overflow-visible"
        >
          {/* Definitions for beautiful organic coloring */}
          <defs>
            <filter id="creeper-glow-strong" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="2.2" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            
            <linearGradient id="creeper-grad-tall" x1="0" y1="0" x2="0" y2="550" gradientUnits="userSpaceOnUse">
              {theme === 'summer' && (
                <>
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8" />
                  <stop offset="60%" stopColor="#fb7185" />
                  <stop offset="100%" stopColor="#e11d48" />
                </>
              )}
              {theme === 'autumn' && (
                <>
                  <stop offset="0%" stopColor="#ea580c" stopOpacity="0.8" />
                  <stop offset="50%" stopColor="#b45309" />
                  <stop offset="100%" stopColor="#7c2d12" />
                </>
              )}
              {theme === 'winter' && (
                <>
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
                  <stop offset="65%" stopColor="#bae6fd" />
                  <stop offset="100%" stopColor="#0284c7" />
                </>
              )}
              {theme === 'spring' && (
                <>
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
                  <stop offset="60%" stopColor="#34d399" />
                  <stop offset="100%" stopColor="#0ea5e9" />
                </>
              )}
            </linearGradient>

            <linearGradient id="plain-bar-grad-tall" x1="0" y1="0" x2="0" y2="550" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1f2937" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#374151" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#1f2937" stopOpacity="0.4" />
            </linearGradient>
          </defs>

          {/* 1. Static Vine Wire - The central thin path */}
          <line 
            x1="16" 
            y1="0" 
            x2="16" 
            y2="550" 
            stroke="url(#plain-bar-grad-tall)" 
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Glowing active central guide path representing scroll progression */}
          <line 
            x1="16" 
            y1="0" 
            x2="16" 
            y2={currentY} 
            stroke={activeColor} 
            strokeWidth="1.2"
            strokeOpacity="0.75"
            strokeLinecap="round"
          />

          {/* 2. Plant Creeper Vine 1 - Primary undulating helix winding down the track */}
          <path 
            d="M 16,0 
               C 24,10 8,20 16,30
               C 24,40 8,50 16,60
               C 24,70 8,80 16,90
               C 24,100 8,110 16,120
               C 24,130 8,140 16,150
               C 24,160 8,170 16,180
               C 24,190 8,200 16,210
               C 24,220 8,230 16,240
               C 24,250 8,260 16,270
               C 24,280 8,290 16,300
               C 24,310 8,320 16,330
               C 24,340 8,350 16,360
               C 24,370 8,380 16,390
               C 24,400 8,410 16,420
               C 24,430 8,440 16,450
               C 24,460 8,470 16,480
               C 24,490 8,500 16,510
               C 24,520 8,530 16,540
               C 24,545 10,548 16,550" 
            stroke="#111f19" 
            strokeWidth="1" 
            fill="none"
          />

          {/* Growing active Vine 1 */}
          <path 
            d="M 16,0 
               C 24,10 8,20 16,30
               C 24,40 8,50 16,60
               C 24,70 8,80 16,90
               C 24,100 8,110 16,120
               C 24,130 8,140 16,150
               C 24,160 8,170 16,180
               C 24,190 8,200 16,210
               C 24,220 8,230 16,240
               C 24,250 8,260 16,270
               C 24,280 8,290 16,300
               C 24,310 8,320 16,330
               C 24,340 8,350 16,360
               C 24,370 8,380 16,390
               C 24,400 8,410 16,420
               C 24,430 8,440 16,450
               C 24,460 8,470 16,480
               C 24,490 8,500 16,510
               C 24,520 8,530 16,540
               C 24,545 10,548 16,550" 
            stroke="url(#creeper-grad-tall)" 
            strokeWidth="1.6" 
            fill="none"
            strokeDasharray="1400"
            strokeDashoffset={1400 - Math.min(scrollProgress * 1400, 1400)}
            style={{ transition: 'stroke-dashoffset 0.12s ease-out' }}
            filter="url(#creeper-glow-strong)"
          />

          {/* 3. Plant Creeper Vine 2 - Secondary inverse intertwining ivy line */}
          <path 
            d="M 16,0 
               C 8,10 24,20 16,30
               C 8,40 24,50 16,60
               C 8,70 24,80 16,90
               C 8,100 24,110 16,120
               C 8,130 24,140 16,150
               C 8,160 24,170 16,180
               C 8,190 24,200 16,210
               C 8,220 24,230 16,240
               C 8,250 24,260 16,270
               C 8,280 24,290 16,300
               C 8,310 24,320 16,330
               C 8,340 24,350 16,360
               C 8,370 24,380 16,390
               C 8,400 24,410 16,420
               C 8,430 24,440 16,450
               C 8,460 24,470 16,480
               C 8,490 24,500 16,510
               C 8,520 24,530 16,540
               C 8,545 22,548 16,550" 
            stroke="#111f19" 
            strokeWidth="0.8" 
            fill="none"
          />

          {/* Growing active Vine 2 */}
          <path 
            d="M 16,0 
               C 8,10 24,20 16,30
               C 8,40 24,50 16,60
               C 8,70 24,80 16,90
               C 8,100 24,110 16,120
               C 8,130 24,140 16,150
               C 8,160 24,170 16,180
               C 8,190 24,200 16,210
               C 8,220 24,230 16,240
               C 8,250 24,260 16,270
               C 8,280 24,290 16,300
               C 8,310 24,320 16,330
               C 8,340 24,350 16,360
               C 8,370 24,380 16,390
               C 8,400 24,410 16,420
               C 8,430 24,440 16,450
               C 8,460 24,470 16,480
               C 8,490 24,500 16,510
               C 8,520 24,530 16,540
               C 8,545 22,548 16,550" 
            stroke="#059669" 
            strokeWidth="1.2" 
            fill="none"
            strokeOpacity="0.65"
            strokeDasharray="1400"
            strokeDashoffset={1400 - Math.min(scrollProgress * 1400, 1400)}
            style={{ transition: 'stroke-dashoffset 0.14s ease-out' }}
          />

          {/* 4. Beautiful leaves, daisies, and lilies scaling and blooming as reader scrolls */}
          {botanicals.map((botan) => {
            const isFullyBloomed = scrollProgress >= botan.progressThreshold;
            const isNearCenter = isFullyBloomed && Math.abs(scrollProgress - botan.progressThreshold) < 0.08;
            const rotation = botan.angle;
            
            return (
              <g 
                key={botan.id} 
                transform={`translate(${botan.x}, ${botan.y}) rotate(${rotation})`}
                style={{ 
                  transformOrigin: '0 0'
                }}
              >
                <g
                  className={`${isFullyBloomed ? (
                    botan.type === 'daisy' ? 'daisy-blooming' :
                    botan.type === 'lily' ? 'lily-blooming' :
                    'leaf-blooming'
                  ) : 'not-bloomed'} ${isNearCenter ? 'viewport-center-highlight' : ''}`}
                  style={{
                    transformOrigin: '0px 0px',
                    transition: 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                    transform: isFullyBloomed 
                      ? (botan.type === 'leaf' ? 'scale(0.85)' : 'scale(1.45)') 
                      : 'scale(0)',
                    opacity: isFullyBloomed ? 1 : 0,
                    '--active-theme-color': activeColor
                  } as React.CSSProperties}
                >
                {/* 
                  TYPE 1: Simple Elegant Leaf (Blooming based on Theme colors)
                */}
                {botan.type === 'leaf' && (
                  <>
                    <path 
                      d="M 0,0 C 5,-7 12,-5 16,-1 C 12,5 5,7 0,0" 
                      fill={isFullyBloomed ? activeColor : 'transparent'} 
                      fillOpacity="0.85"
                      stroke="#047857"
                      strokeWidth="0.6"
                      style={{ transition: 'fill 0.5s ease' }}
                    />
                    <path 
                      d="M 0,0 C 4,-2 10,-2 14,-1" 
                      stroke="#ffffff" 
                      strokeWidth="0.4"
                      strokeOpacity="0.35"
                    />
                  </>
                )}

                {/* 
                  TYPE 2: Blooming Daisy or Theme Equivalent (mid-segments)
                */}
                {botan.type === 'daisy' && (
                  <>
                    {/* Tiny connecting stem */}
                    <line x1="0" y1="0" x2={botan.side === 'right' ? -4 : 4} y2="2" stroke="#059669" strokeWidth="0.5" strokeOpacity="0.5" />
                    
                    {theme === 'spring' && (
                      <>
                        {/* Radiant Daisy Petals */}
                        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                          <path 
                            key={deg}
                            d="M 0,0 C -1.2,-4 1.2,-4 0,0" 
                            fill="#ffffff" 
                            fillOpacity="0.95"
                            stroke="#d1d5db"
                            strokeWidth="0.25"
                            transform={`rotate(${deg})`} 
                          />
                        ))}
                        {/* Yellow Center */}
                        <circle cx="0" cy="0" r="1.5" fill="#f59e0b" stroke="#b45309" strokeWidth="0.2" />
                      </>
                    )}

                    {theme === 'summer' && (
                      <>
                        {/* Sunflower Petals */}
                        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                          <path 
                            key={deg}
                            d="M 0,0 C -1.6,-5.5 1.6,-5.5 0,0" 
                            fill="#fbbf24" 
                            fillOpacity="0.95"
                            stroke="#d97706"
                            strokeWidth="0.25"
                            transform={`rotate(${deg})`} 
                          />
                        ))}
                        <circle cx="0" cy="0" r="2.2" fill="#451a03" stroke="#1c0700" strokeWidth="0.3" />
                        <circle cx="0" cy="0" r="1.2" fill="#1c0700" fillOpacity="0.6" />
                      </>
                    )}

                    {theme === 'autumn' && (
                      <>
                        {/* Marigold Petals */}
                        {[0, 24, 48, 72, 96, 120, 144, 168, 192, 216, 240, 264, 288, 312, 336].map((deg, idx) => (
                          <path 
                            key={deg}
                            d="M 0,0 C -1.4,-4.5 1.4,-4.5 0,0" 
                            fill={idx % 2 === 0 ? '#f97316' : '#ea580c'} 
                            fillOpacity="0.95"
                            stroke="#7c2d12"
                            strokeWidth="0.2"
                            transform={`rotate(${deg}) scale(${idx % 2 === 0 ? 1 : 0.82})`} 
                          />
                        ))}
                        <circle cx="0" cy="0" r="1.4" fill="#fbbf24" stroke="#d97706" strokeWidth="0.2" />
                      </>
                    )}

                    {theme === 'winter' && (
                      <>
                        {/* Holly Berries */}
                        <path d="M 0,0 C -2,-4 -5,-2 -4,0 C -3,2 -1,1 0,0" fill="#047857" stroke="#064e3b" strokeWidth="0.2" />
                        <path d="M 0,0 C 2,-4 5,-2 4,0 C 3,2 1,1 0,0" fill="#047857" stroke="#064e3b" strokeWidth="0.2" />
                        <circle cx="-1.5" cy="0.8" r="1.6" fill="#dc2626" stroke="#7f1d1d" strokeWidth="0.2" />
                        <circle cx="-1.9" cy="0.4" r="0.4" fill="#ffffff" fillOpacity="0.8" />
                        <circle cx="1.5" cy="0.8" r="1.6" fill="#dc2626" stroke="#7f1d1d" strokeWidth="0.2" />
                        <circle cx="1.1" cy="0.4" r="0.4" fill="#ffffff" fillOpacity="0.8" />
                        <circle cx="0" cy="-1.4" r="1.8" fill="#ef4444" stroke="#7f1d1d" strokeWidth="0.2" />
                        <circle cx="-0.4" cy="-1.8" r="0.4" fill="#ffffff" fillOpacity="0.8" />
                      </>
                    )}
                  </>
                )}

                {/* 
                  TYPE 3: Blooming Lily or Theme Equivalent (bottom segment)
                */}
                {botan.type === 'lily' && (
                  <>
                    {/* Tiny connecting stem */}
                    <line x1="0" y1="0" x2={botan.side === 'right' ? -4 : 4} y2="-1" stroke="#059669" strokeWidth="0.5" strokeOpacity="0.5" />
                    
                    {theme === 'spring' && (
                      <>
                        {/* Pink Pointy Lily */}
                        {[-40, -15, 15, 40].map((deg) => (
                          <path 
                            key={deg}
                            d="M 0,0 C -2,-8.5 2,-8.5 0,0" 
                            fill="#fdf2ff" 
                            fillOpacity="0.9"
                            stroke="#c084fc"
                            strokeWidth="0.35"
                            transform={`rotate(${deg})`} 
                          />
                        ))}
                        <path d="M 0,0 L -1.2,-5.5" stroke="#fbbf24" strokeWidth="0.4" />
                        <circle cx="-1.2" cy="-5.5" r="0.5" fill="#f59e0b" />
                        <path d="M 0,0 L 1.2,-5.5" stroke="#fbbf24" strokeWidth="0.4" />
                        <circle cx="1.2" cy="-5.5" r="0.5" fill="#f59e0b" />
                        <path d="M 0,0 L 0,-7" stroke="#fbbf24" strokeWidth="0.4" />
                        <circle cx="0" cy="-7" r="0.5" fill="#f59e0b" />
                      </>
                    )}

                    {theme === 'summer' && (
                      <>
                        {/* Hibiscus flower */}
                        {[-45, -15, 15, 45].map((deg) => (
                          <path 
                            key={deg}
                            d="M 0,0 C -3.5,-9.5 3.5,-9.5 0,0" 
                            fill="#f43f5e" 
                            fillOpacity="0.9"
                            stroke="#be123c"
                            strokeWidth="0.35"
                            transform={`rotate(${deg})`} 
                          />
                        ))}
                        <path d="M 0,0 C 0,-4 1,-8 -0.5,-10.5" stroke="#fbbf24" strokeWidth="0.6" strokeLinecap="round" />
                        <circle cx="-0.5" cy="-10.5" r="0.8" fill="#fbbf24" />
                        <circle cx="-1.8" cy="-8.5" r="0.4" fill="#f59e0b" />
                        <circle cx="1.2" cy="-9.0" r="0.4" fill="#f59e0b" />
                      </>
                    )}

                    {theme === 'autumn' && (
                      <>
                        {/* Chrysanthemum flower */}
                        {[-50, -35, -20, -5, 10, 25, 40, 55].map((deg, idx) => (
                          <path 
                            key={deg}
                            d="M 0,0 C -1.5,-8 1.5,-8 0,0" 
                            fill={idx % 2 === 0 ? '#ea580c' : '#b45309'} 
                            fillOpacity="0.9"
                            stroke="#7c2d12"
                            strokeWidth="0.25"
                            transform={`rotate(${deg})`} 
                          />
                        ))}
                        <circle cx="0" cy="-4" r="0.8" fill="#fbbf24" />
                      </>
                    )}

                    {theme === 'winter' && (
                      <>
                        {/* Drooping Snowdrop flower */}
                        <path d="M 0,0 C -2,-3 -2,-5 0,-6" fill="none" stroke="#047857" strokeWidth="0.6" />
                        <g transform="translate(0, -6) rotate(180)">
                          {[-25, 0, 25].map((deg) => (
                            <path 
                              key={deg}
                              d="M 0,0 C -1.8,7.5 1.8,7.5 0,0" 
                              fill="#f8fafc" 
                              fillOpacity="0.95"
                              stroke="#cbd5e1"
                              strokeWidth="0.3"
                              transform={`rotate(${deg})`} 
                            />
                          ))}
                          <path d="M -0.8,3 C -0.4,4 0.4,4 0.8,3" fill="none" stroke="#22c55e" strokeWidth="0.4" />
                        </g>
                      </>
                    )}
                  </>
                )}

                {/* Microsparkle centered on blossom */}
                <circle 
                  cx="0" 
                  cy="0" 
                  r="0.7" 
                  fill="#ffffff" 
                  className="animate-pulse" 
                  style={{ animationDuration: `${2 + botan.id}s` }}
                />
                </g>
              </g>
            );
          })}

          {/* Organic progress tip indicator (beautiful leaf pointing downwards with physical rotation) */}
          <g 
            transform={`translate(16, ${currentY}) rotate(${leafRotation}) scale(1.15)`}
            style={{ 
              filter: `drop-shadow(0px 0px 5px ${activeColor})`,
              transformOrigin: '0px 0px',
              transition: 'transform 0.08s ease-out'
            }}
          >
            {/* Cute leafy tip pointing downwards */}
            <path 
              d="M 0,0 C 4,3 6,9 5,14 C 2,17 -2,17 -5,14 C -6,9 -4,3 0,0" 
              fill={activeColor} 
              stroke="#ffffff" 
              strokeWidth="0.8"
              style={{ transition: 'fill 0.5s ease' }}
            />
            {/* Elegant light midrib */}
            <path 
              d="M 0,0 C 0,4 0,11 0,14" 
              stroke="#ffffff" 
              strokeWidth="0.5" 
              strokeOpacity="0.8"
            />
          </g>
        </svg>
      </div>

      {/* Low-contrast percentage status indicator below */}
      <span className="font-mono text-[8px] tracking-widest mt-2 opacity-0 group-hover:opacity-80 transition-opacity duration-300 font-semibold" style={{ color: activeColor }}>
        {Math.round(scrollProgress * 100)}%
      </span>
    </div>
  );
}
