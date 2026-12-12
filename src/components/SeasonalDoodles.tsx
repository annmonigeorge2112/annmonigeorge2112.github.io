import React from 'react';
import { BotanicalTheme } from './CreeperScrollIndicator';

interface SeasonalDoodlesProps {
  theme: BotanicalTheme;
}

export function SeasonalDoodles({ theme }: SeasonalDoodlesProps) {
  // Theme styling colors
  const themeColors: Record<BotanicalTheme, string> = {
    spring: '#00df89',
    summer: '#fbbf24',
    autumn: '#f97316',
    winter: '#38bdf8',
  };

  const currentColor = themeColors[theme] || '#00df89';

  // 24 meticulously spaced out positions mimicking the spaced WhatsApp wall layout.
  // We specify varied scale/rotation/animation types for a completely organic bubble-flow feel.
  const doodlePositions = [
    { top: '4%', left: '6%', rot: 12, delay: '0s', scale: 1.0, anim: 'bubble-1', desktopOnly: false },
    { top: '7%', left: '36%', rot: -15, delay: '3.5s', scale: 0.9, anim: 'bubble-2', desktopOnly: true },
    { top: '5%', left: '65%', rot: 25, delay: '1.4s', scale: 1.1, anim: 'bubble-3', desktopOnly: false },
    { top: '4%', left: '88%', rot: -8, delay: '5.2s', scale: 0.95, anim: 'bubble-4', desktopOnly: true },
    
    { top: '18%', left: '16%', rot: -28, delay: '6.1s', scale: 0.95, anim: 'bubble-2', desktopOnly: false },
    { top: '21%', left: '46%', rot: 34, delay: '2.2s', scale: 1.0, anim: 'bubble-3', desktopOnly: true },
    { top: '17%', left: '80%', rot: -12, delay: '8s', scale: 0.9, anim: 'bubble-1', desktopOnly: false },
    
    { top: '32%', left: '8%', rot: 15, delay: '4.4s', scale: 1.1, anim: 'bubble-4', desktopOnly: true },
    { top: '35%', left: '30%', rot: -22, delay: '1.8s', scale: 0.95, anim: 'bubble-2', desktopOnly: false },
    { top: '31%', left: '55%', rot: 42, delay: '3.9s', scale: 1.0, anim: 'bubble-1', desktopOnly: true },
    { top: '35%', left: '92%', rot: -5, delay: '6.5s', scale: 0.9, anim: 'bubble-3', desktopOnly: false },
    
    { top: '48%', left: '18%', rot: 10, delay: '7.2s', scale: 1.0, anim: 'bubble-1', desktopOnly: false },
    { top: '50%', left: '48%', rot: -30, delay: '5.7s', scale: 0.95, anim: 'bubble-4', desktopOnly: true },
    { top: '47%', left: '76%', rot: 18, delay: '2.1s', scale: 0.9, anim: 'bubble-2', desktopOnly: false },
    
    { top: '62%', left: '10%', rot: -18, delay: '5.3s', scale: 0.95, anim: 'bubble-3', desktopOnly: true },
    { top: '65%', left: '38%', rot: 28, delay: '1.5s', scale: 1.0, anim: 'bubble-1', desktopOnly: false },
    { top: '63%', left: '66%', rot: -10, delay: '4.1s', scale: 0.9, anim: 'bubble-4', desktopOnly: true },
    { top: '61%', left: '90%', rot: 32, delay: '3.6s', scale: 1.1, anim: 'bubble-2', desktopOnly: false },
    
    { top: '78%', left: '15%', rot: -24, delay: '5.9s', scale: 0.9, anim: 'bubble-1', desktopOnly: false },
    { top: '76%', left: '50%', rot: 15, delay: '8.5s', scale: 1.0, anim: 'bubble-3', desktopOnly: true },
    { top: '79%', left: '82%', rot: -14, delay: '1.3s', scale: 0.95, anim: 'bubble-2', desktopOnly: false },
    
    { top: '92%', left: '6%', rot: 35, delay: '4s', scale: 0.95, anim: 'bubble-4', desktopOnly: true },
    { top: '94%', left: '32%', rot: -10, delay: '2.4s', scale: 1.0, anim: 'bubble-2', desktopOnly: false },
    { top: '91%', left: '64%', rot: 20, delay: '7.8s', scale: 0.9, anim: 'bubble-1', desktopOnly: true },
    { top: '93%', left: '86%', rot: -32, delay: '1.9s', scale: 1.1, anim: 'bubble-3', desktopOnly: false },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      <style>{`
        /* Four variations of gentle swaying and floating vertical movements like bubbles */
        @keyframes float-bubble-v1 {
          0%, 100% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
          }
          33% {
            transform: translateY(-24px) translateX(8px) rotate(6deg);
          }
          66% {
            transform: translateY(-8px) translateX(-6px) rotate(-4deg);
          }
        }

        @keyframes float-bubble-v2 {
          0%, 100% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-38px) translateX(-14px) rotate(-12deg);
          }
        }

        @keyframes float-bubble-v3 {
          0%, 100% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
          }
          40% {
            transform: translateY(-16px) translateX(14px) rotate(10deg);
          }
          70% {
            transform: translateY(-32px) translateX(-5px) rotate(-6deg);
          }
        }

        @keyframes float-bubble-v4 {
          0%, 100% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
          }
          45% {
            transform: translateY(-28px) translateX(-10px) rotate(8deg);
          }
          80% {
            transform: translateY(-10px) translateX(8px) rotate(-8deg);
          }
        }
        
        .whatsapp-doodle {
          transition: opacity 0.8s cubic-bezier(0.25, 1, 0.5, 1), 
                      transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275), 
                      color 1s ease;
          /* Significantly increased standard base opacity for beautiful visible branding */
          opacity: 0.17;
          filter: drop-shadow(0 0 2px rgba(0, 0, 0, 0.4));
        }

        @media (min-width: 640px) {
          .whatsapp-doodle {
            opacity: 0.22;
          }
        }

        .whatsapp-doodle:hover {
          opacity: 0.75 !important;
          transform: scale(1.35) rotate(12deg) !important;
          filter: drop-shadow(0 0 8px currentColor);
        }

        .anim-bubble-1 {
          animation: float-bubble-v1 15s infinite ease-in-out;
        }
        .anim-bubble-2 {
          animation: float-bubble-v2 18s infinite ease-in-out;
        }
        .anim-bubble-3 {
          animation: float-bubble-v3 16s infinite ease-in-out;
        }
        .anim-bubble-4 {
          animation: float-bubble-v4 17s infinite ease-in-out;
        }
      `}</style>

      {doodlePositions.map((pos, idx) => {
        const type = idx % 5; // Cycle between 5 custom crafted doodle SVGs
        const delayStr = pos.delay;

        return (
          <div
            key={idx}
            className={`absolute whatsapp-doodle anim-${pos.anim} ${pos.desktopOnly ? 'hidden lg:block' : 'block'}`}
            style={{
              top: pos.top,
              left: pos.left,
              color: currentColor,
              width: '36px',
              height: '36px',
              // Base rotation/scale is inherited and transformed by the animation using nested divs or keyframe overrides
              transformOrigin: 'center center',
              animationDelay: delayStr,
              pointerEvents: 'auto', // Allows hover interaction
              cursor: 'default',
            }}
          >
            {/* Nested wrapper to blend custom rotation with floating animation */}
            <div 
              style={{ 
                transform: `rotate(${pos.rot}deg) scale(${pos.scale})`,
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              {/* SPRING DOODLES */}
              {theme === 'spring' && (
                <svg viewBox="0 0 40 40" fill="none" className="w-full h-full stroke-current" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                  {type === 0 && (
                    /* Doodle 0: Sprout (whatsapp double-leaf style) */
                    <>
                      <path d="M20,32 Q20,20 28,14 C24,14 20,20 20,24" />
                      <path d="M20,24 C20,18 16,14 12,14 C16,14 20,18 20,24" />
                      <path d="M20,24 L20,34" />
                    </>
                  )}
                  {type === 1 && (
                    /* Doodle 1: Little Bloom (minimalist outline flower) */
                    <>
                      <circle cx="20" cy="20" r="2.5" />
                      <path d="M20,13 C18,13 18,17.5 20,17.5" />
                      <path d="M20,27 C22,27 22,22.5 20,22.5" />
                      <path d="M13,20 C13,22 17.5,22 17.5,20" />
                      <path d="M27,20 C27,18 22.5,18 22.5,20" />
                      <circle cx="20" cy="8" r="1" className="fill-current" />
                    </>
                  )}
                  {type === 2 && (
                    /* Doodle 2: Whimsical S-curve spiral vine */
                    <path d="M10,25 C10,14 18,10 24,14 C28,17 28,26 22,27 C18,28 15,22 18,19 C20,17 22,19 21,21" />
                  )}
                  {type === 3 && (
                    /* Doodle 3: Floating dandelion seed */
                    <>
                      <line x1="20" y1="28" x2="20" y2="18" />
                      <circle cx="20" cy="28" r="1.2" className="fill-current" />
                      <line x1="20" y1="18" x2="12" y2="12" />
                      <line x1="20" y1="18" x2="20" y2="10" />
                      <line x1="20" y1="18" x2="28" y2="12" />
                      <line x1="20" y1="18" x2="14" y2="20" />
                      <line x1="20" y1="18" x2="26" y2="20" />
                    </>
                  )}
                  {type === 4 && (
                    /* Doodle 4: Elegant little butterfly outline */
                    <>
                      <line x1="20" y1="12" x2="20" y2="28" strokeWidth="1.5" />
                      <path d="M20,15 C14,8 8,14 20,20 C8,26 14,32 20,25" />
                      <path d="M20,15 C26,8 32,14 20,20 C32,26 26,32 20,25" />
                    </>
                  )}
                </svg>
              )}

              {/* SUMMER DOODLES */}
              {theme === 'summer' && (
                <svg viewBox="0 0 40 40" fill="none" className="w-full h-full stroke-current" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                  {type === 0 && (
                    /* Doodle 0: Miniature outline sun burst */
                    <>
                      <circle cx="20" cy="20" r="7" />
                      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                        const rad = (deg * Math.PI) / 180;
                        const x1 = 20 + Math.cos(rad) * 9;
                        const y1 = 20 + Math.sin(rad) * 9;
                        const x2 = 20 + Math.cos(rad) * 14;
                        const y2 = 20 + Math.sin(rad) * 14;
                        return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} />;
                      })}
                    </>
                  )}
                  {type === 1 && (
                    /* Doodle 1: Palm leaf outline */
                    <>
                      <path d="M12,28 Q20,20 30,10" />
                      <path d="M18,22 C14,24 12,20 12,20 C16,20 18,22 18,22 Z" />
                      <path d="M21,19 C17,21 14,16 14,16 C18,17 21,19 21,19 Z" />
                      <path d="M24,16 C20,18 18,12 18,12 C22,14 24,16 24,16 Z" />
                      <path d="M27,13 C23,15 22,9 22,9 C26,11 27,13 27,13 Z" />
                    </>
                  )}
                  {type === 2 && (
                    /* Doodle 2: Symmetrical 4-pointed sparkle */
                    <path d="M20,6 Q20,20 6,20 Q20,20 20,34 Q20,20 34,20 Q20,20 20,6 Z" />
                  )}
                  {type === 3 && (
                    /* Doodle 3: Fine ripple wave */
                    <>
                      <path d="M8,16 C14,12 18,20 24,16 Q28,14 32,16" />
                      <path d="M8,24 C14,20 18,28 24,24 Q28,22 32,24" strokeDasharray="2,2" />
                    </>
                  )}
                  {type === 4 && (
                    /* Doodle 4: Geometric outline shell */
                    <path d="M12,24 C12,16 18,12 24,14 C28,16 28,22 24,25 C20,27 16,25 15,22 C14,19 16,16 19,16 C22,16 23,19 22,21" />
                  )}
                </svg>
              )}

              {/* AUTUMN DOODLES */}
              {theme === 'autumn' && (
                <svg viewBox="0 0 40 40" fill="none" className="w-full h-full stroke-current" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                  {type === 0 && (
                    /* Doodle 0: Symmetrical maple leaf outline */
                    <>
                      <path d="M20,34 L20,28 C18,24 12,22 10,23 C8,21 11,18 14,18 C10,16 11,12 16,13 C15,9 21,9 20,5 C23.5,9 25,9 24,13 C29,12 30,16 26,18 C29,18 32,21 30,23 C28,22 22,24 20,28" />
                      <path d="M20,11 L20,28" strokeWidth="0.8" strokeOpacity="0.7" />
                    </>
                  )}
                  {type === 1 && (
                    /* Doodle 1: Petite acorn outline */
                    <>
                      <path d="M20,12 C14,12 12,18 12,24 C12,30 18,32 20,34 C22,32 28,30 28,24 C28,18 26,12 20,12 Z" />
                      <path d="M11,18 Q20,16 29,18 hover:stroke-white" />
                      <line x1="20" y1="12" x2="20" y2="8" />
                    </>
                  )}
                  {type === 2 && (
                    /* Doodle 2: Whimsical mushroom cap */
                    <>
                      <path d="M10,22 C10,13 30,13 30,22 Z" />
                      <path d="M17,22 L17,31 C17,33 23,33 23,31 L23,22" />
                      <circle cx="16" cy="17" r="1" className="fill-current" />
                      <circle cx="24" cy="16" r="1.2" className="fill-current" />
                    </>
                  )}
                  {type === 3 && (
                    /* Doodle 3: Swirling wind trail carrying leaf */
                    <>
                      <path d="M8,26 C16,26 20,18 24,16 Q28,14 32,18" />
                      <path d="M12,16 C16,14 24,20 28,22" strokeDasharray="1,2" />
                      <g transform="translate(16, 20) scale(0.4) rotate(45)">
                        <path d="M0,0 C5,-5 10,-3 12,5 C7,7 2,5 0,0" />
                      </g>
                    </>
                  )}
                  {type === 4 && (
                    /* Doodle 4: Oak leaf outline */
                    <>
                      <path d="M20,32 C18,28 14,26 15,22 C12,20 13,16 17,17 C16,12 21,11 20,7 C23,11 24,12 23,17 C27,16 28,20 25,22 C26,26 22,28 20,32 Z" />
                      <path d="M20,11 L20,30" strokeWidth="0.8" />
                    </>
                  )}
                </svg>
              )}

              {/* WINTER DOODLES */}
              {theme === 'winter' && (
                <svg viewBox="0 0 40 40" fill="none" className="w-full h-full stroke-current" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                  {type === 0 && (
                    /* Doodle 0: Highly simplified 6-point snowflake */
                    <>
                      <line x1="20" y1="8" x2="20" y2="32" />
                      <line x1="8" y1="20" x2="32" y2="20" />
                      <line x1="11.5" y1="11.5" x2="28.5" y2="28.5" />
                      <line x1="11.5" y1="28.5" x2="28.5" y2="11.5" />
                      <circle cx="20" cy="20" r="3.2" strokeDasharray="1,1" />
                    </>
                  )}
                  {type === 1 && (
                    /* Doodle 1: Symmetrical Star of Bethlehem */
                    <path d="M20,4 L22,16 L34,14 L24,20 L30,32 L20,24 L10,32 L16,20 L6,14 L18,16 Z" />
                  )}
                  {type === 2 && (
                    /* Doodle 2: Ice crystal diamond */
                    <>
                      <polygon points="20,8 28,20 20,32 12,20" />
                      <line x1="20" y1="8" x2="20" y2="32" strokeWidth="0.8" strokeDasharray="2,2" />
                      <line x1="12" y1="20" x2="28" y2="20" strokeWidth="0.8" strokeDasharray="2,2" />
                    </>
                  )}
                  {type === 3 && (
                    /* Doodle 3: Drooping winter snowdrop sprout */
                    <>
                      <path d="M14,30 Q20,14 26,16" />
                      <path d="M26,16 C25,22 21,25 21,25 C21,25 26,24 28,19" />
                      <circle cx="23.5" cy="22" r="1" className="fill-current" />
                    </>
                  )}
                  {type === 4 && (
                    /* Doodle 4: Geometric pine needle outline */
                    <>
                      <line x1="20" y1="32" x2="20" y2="8" />
                      <line x1="20" y1="26" x2="14" y2="22" />
                      <line x1="20" y1="26" x2="26" y2="22" />
                      <line x1="20" y1="20" x2="13" y2="15" />
                      <line x1="20" y1="20" x2="27" y2="15" />
                      <line x1="20" y1="14" x2="15" y2="10" />
                      <line x1="20" y1="14" x2="25" y2="10" />
                    </>
                  )}
                </svg>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
