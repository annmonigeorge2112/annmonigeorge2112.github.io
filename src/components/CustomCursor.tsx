import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [cursorText, setCursorText] = useState('');

  useEffect(() => {
    let mouseX = typeof window !== 'undefined' ? window.innerWidth / 2 : 0;
    let mouseY = typeof window !== 'undefined' ? window.innerHeight / 2 : 0;
    let followerX = mouseX;
    let followerY = mouseY;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const link = target?.closest('a, button, [role="button"], input, textarea');
      const textNode = target?.closest('[data-cursor-text]');

      if (link) {
        setIsHovering(true);
        if (textNode && !link.contains(textNode)) {
             setCursorText(textNode.getAttribute('data-cursor-text') || '');
        } else {
             setCursorText(link.getAttribute('data-cursor-text') || '');
        }
      } else if (textNode) {
        setIsHovering(true);
        setCursorText(textNode.getAttribute('data-cursor-text') || '');
      } else {
        setIsHovering(false);
        setCursorText('');
      }
    };

    const animate = () => {
      followerX += (mouseX - followerX) * 0.2;
      followerY += (mouseY - followerY) * 0.2;

      if (followerRef.current) {
        followerRef.current.style.transform = `translate3d(${followerX}px, ${followerY}px, 0)`;
      }

      requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove);
    const animationId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <>
      <div className="cursor-wrapper">
        {/* Follower */}
        <div 
          ref={followerRef}
          className="fixed top-0 left-0 pointer-events-none z-[99998]"
        >
          <div className={`relative w-5 h-5 -ml-[10px] -mt-[10px] transition-all duration-300 ease-out ${isHovering ? 'scale-[1.2] rotate-90 opacity-100' : 'scale-100 rotate-0 opacity-50'}`}>
            <div className={`absolute inset-0 border border-brand-green/80 transition-all duration-500 shadow-[0_0_10px_rgba(0,223,137,0.2)] ${isHovering ? 'rounded-full' : 'rounded-sm transform rotate-45'}`}></div>
            <div className={`absolute top-1/2 left-0 w-1.5 h-[1px] bg-brand-green -translate-y-1/2 transition-all duration-300 ${isHovering ? '-ml-2' : '-ml-1'}`}></div>
            <div className={`absolute top-1/2 right-0 w-1.5 h-[1px] bg-brand-green -translate-y-1/2 transition-all duration-300 ${isHovering ? '-mr-2' : '-mr-1'}`}></div>
            <div className={`absolute left-1/2 top-0 w-[1px] h-1.5 bg-brand-green -translate-x-1/2 transition-all duration-300 ${isHovering ? '-mt-2' : '-mt-1'}`}></div>
            <div className={`absolute left-1/2 bottom-0 w-[1px] h-1.5 bg-brand-green -translate-x-1/2 transition-all duration-300 ${isHovering ? '-mb-2' : '-mb-1'}`}></div>
          </div>
          {cursorText && (
            <div className="absolute top-6 left-6 whitespace-nowrap bg-brand-bg/90 backdrop-blur-md border border-brand-green/50 text-brand-green font-mono text-[10px] px-2 py-1 tracking-widest uppercase shadow-[0_0_10px_rgba(0,223,137,0.2)] z-[99999]">
              {cursorText}
            </div>
          )}
        </div>

        {/* Main Cursor Dot */}
        <div 
          ref={cursorRef}
          className="fixed top-0 left-0 pointer-events-none z-[99999]"
        >
          <div className={`transition-all duration-300 ease-out rounded-full ${
            isHovering 
              ? 'w-4 h-4 -ml-[8px] -mt-[8px] border border-brand-green bg-transparent shadow-[0_0_12px_rgba(0,223,137,0.5)]' 
              : 'w-1.5 h-1.5 -ml-[3px] -mt-[3px] bg-brand-green shadow-[0_0_8px_rgba(0,223,137,0.8)]'
          }`} />
        </div>
      </div>

      <style>{`
        * {
          cursor: none !important;
        }
      `}</style>
    </>
  );
}
