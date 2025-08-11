
'use client';

import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { GradientText } from '@/components/gradient-text';

export function HeroSection() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > window.innerHeight) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <>
      <section className="h-screen min-h-[600px] w-full bg-black text-white flex flex-col relative overflow-hidden">
        {/* Video Background Layer */}
        <div className="absolute top-0 left-0 w-full h-full z-0">
          <video
            src="/videos/hero-background-video.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent z-10" />
        </div>
        
        {/* UI and Text Content Layer */}
        <div className="relative z-20 flex flex-col h-full">
          <div className="font-code text-sm absolute top-4 left-4 md:top-8 md:left-8 uppercase tracking-widest text-white/70">
            THE ARK / 2025
          </div>

          <div className="flex flex-col items-center justify-center flex-grow text-center px-4">
            <h1 className="flex items-center justify-center gap-x-1 md:gap-x-2">
              <span className="font-body text-lg md:text-2xl text-white/60 uppercase tracking-widest relative -top-2 md:-top-4">Project</span>
              <GradientText className="font-headline text-6xl md:text-9xl lg:text-[10rem] font-black uppercase tracking-tighter">
                HEAVEN
              </GradientText>
            </h1>
          </div>

        </div>
      </section>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={cn(
          'fixed bottom-8 right-8 z-50 p-3 rounded-full bg-accent text-accent-foreground backdrop-blur-sm transition-all duration-300 hover:opacity-80',
          showScrollTop ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
        aria-label="Scroll to top"
      >
        <ArrowUp className="h-6 w-6" />
      </button>
    </>
  );
}
