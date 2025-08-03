'use client'

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { AiSummary } from '@/components/ai-summary';

const contentToSummarize = `
The government's strategy is manifested in several ambitious mega-projects that create tangible, large-scale investment opportunities.
The New Delta Project: A flagship initiative aiming to reclaim 2.2 million feddans (9,240 sq km) of desert land.
The Toshka Project: Located in southern Egypt, this project aims to develop up to 1 million feddans, leveraging water from Lake Nasser and the vast Nubian Sandstone Aquifer.
Greenhouse Mega-Project: This initiative, which includes establishing over 10,000 greenhouses on 100,000 hectares, signals a decisive government-led shift towards protected agriculture.
`;

const slides = [
  {
    id: 1,
    title: "The New Delta Project",
    description: "Reclaiming 2.2 million feddans of desert land.",
    imageUrl: "https://placehold.co/1920x1080",
    imageHint: "satellite new delta"
  },
  {
    id: 2,
    title: "The Toshka Project",
    description: "Leveraging the Nile to cultivate 1 million feddans.",
    imageUrl: "https://placehold.co/1920x1080",
    imageHint: "toshka project drone"
  },
  {
    id: 3,
    title: "Greenhouse Mega-Project",
    description: "100,000 hectares dedicated to protected agriculture.",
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

        <AiSummary contentToSummarize={contentToSummarize} className="absolute top-4 right-4 text-white/50 hover:text-white hover:bg-white/10" />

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
                <p className="mt-2 text-lg md:text-xl text-white/80">
                  {slide.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
