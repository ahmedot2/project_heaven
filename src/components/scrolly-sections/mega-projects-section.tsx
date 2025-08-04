'use client'

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { KeyTakeaways } from '@/components/key-takeaways';

const takeaways = [
  "Government mega-projects create large-scale investment opportunities.",
  "The New Delta Project aims to reclaim 2.2 million feddans.",
  "The Toshka Project will develop up to 1 million feddans.",
  "A major initiative focuses on building over 10,000 greenhouses.",
];

const slides = [
  {
    id: 1,
    title: "The New Delta Project",
    description: "Reclaiming <strong>2.2 million feddans</strong> of desert land.",
    imageUrl: "https://placehold.co/1920x1080",
    imageHint: "satellite new delta"
  },
  {
    id: 2,
    title: "The Toshka Project",
    description: "Leveraging the Nile to cultivate <strong>1 million feddans</strong>.",
    imageUrl: "https://placehold.co/1920x1080",
    imageHint: "toshka project drone"
  },
  {
    id: 3,
    title: "Greenhouse Mega-Project",
    description: "<strong>100,000 hectares</strong> dedicated to protected agriculture.",
    imageUrl: "https://placehold.co/1920x1080",
    imageHint: "greenhouse complex"
  },
];

export function MegaProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const { top, height } = section.getBoundingClientRect();
      const scrollableHeight = height - window.innerHeight;
      
      if (top > 0 || top < -scrollableHeight) return;

      const progress = -top / scrollableHeight;
      const newIndex = Math.min(slides.length - 1, Math.floor(progress * slides.length));
      setActiveIndex(newIndex);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-black h-[300vh] text-white">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        {slides.map((slide, index) => (
          <Image
            key={slide.id}
            src={slide.imageUrl}
            data-ai-hint={slide.imageHint}
            alt={slide.title}
            fill
            priority={index === 0}
            className={cn(
              "absolute inset-0 object-cover transition-opacity duration-1000 ease-in-out",
              index === activeIndex ? 'opacity-100' : 'opacity-0'
            )}
          />
        ))}
        <div className="absolute inset-0 bg-black/60" />

        <KeyTakeaways takeaways={takeaways} className="absolute top-4 right-4 text-white/50 hover:text-white hover:bg-white/10 animate-pulse-glow" />

        <div className="relative z-10 text-center p-8 max-w-3xl">
          <div className="relative h-24">
            {slides.map((slide, index) => (
              <div
                key={slide.id}
                className={cn(
                  'absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-700 ease-in-out',
                  {
                    'opacity-100': index === activeIndex,
                    'opacity-0': index !== activeIndex,
                  }
                )}
              >
                <h2 className="font-headline text-4xl md:text-6xl font-black uppercase tracking-tighter text-balance">
                  {slide.title}
                </h2>
                <p 
                  className="mt-2 text-lg md:text-xl text-white/80"
                  dangerouslySetInnerHTML={{ __html: slide.description }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
