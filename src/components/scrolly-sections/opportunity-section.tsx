'use client'

import { useRef } from 'react';
import Image from 'next/image';
import { useOnScreen } from '@/hooks/use-on-screen';
import { AnimatedCounter } from '@/components/animated-counter';
import { cn } from '@/lib/utils';
import { KeyTakeaways } from '@/components/key-takeaways';

const takeaways = [
  "This is a vertically integrated $1B USD investment in Egypt's agriculture.",
  "Egypt's population is projected to exceed 150 million by 2050, signaling massive domestic demand.",
  "Unprecedented government commitment de-risks the investment.",
  "Egypt is a proven agricultural exporter, and this project targets a lucrative >$74B global market.",
];

const infographicsData = [
  { value: 150, suffix: " Million", text: "Projected Population by 2050", imageUrl: "https://placehold.co/600x600", imageHint: "crowd egypt" },
  { value: 3.7, prefix: "$", suffix: " Billion", text: "Annual Government Agricultural Investment", imageUrl: "https://placehold.co/600x600", imageHint: "egyptian flag" },
  { value: 10.6, prefix: "$", suffix: " Billion", text: "Egypt's Annual Agricultural Export Value", imageUrl: "https://placehold.co/600x600", imageHint: "container ship" },
  { value: 74.2, prefix: "$", suffix: " Billion", text: "Global Market for High-Value Processed Foods", imageUrl: "https://placehold.co/600x600", imageHint: "supermarket produce" },
];

function InfographicCard({ value, prefix = '', suffix = '', text, imageUrl, imageHint }: (typeof infographicsData)[0]) {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref, { threshold: 0.2, triggerOnce: true });

  return (
    <div
      ref={ref}
      className={cn(
        "relative aspect-square w-full overflow-hidden transition-all duration-1000 ease-out",
        isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
      )}
    >
      <Image 
        src={imageUrl} 
        alt={text}
        data-ai-hint={imageHint}
        fill
        className="object-cover transition-transform duration-1000 ease-out"
        style={{ transform: isVisible ? 'scale(1.05)' : 'scale(1.2)' }}
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 flex h-full flex-col justify-end p-6 md:p-8 text-white">
        <div className="font-headline text-5xl md:text-6xl font-black tracking-tighter text-white">
          <AnimatedCounter 
            targetValue={value} 
            prefix={prefix} 
            suffix={suffix}
            duration={isVisible ? 2000 : 0}
          />
        </div>
        <p className="mt-1 text-base md:text-lg text-white/80 font-medium">{text}</p>
      </div>
    </div>
  );
}

export function OpportunitySection() {
  const textRef = useRef<HTMLParagraphElement>(null);
  const isTextVisible = useOnScreen(textRef, { threshold: 0.5 });

  return (
    <section className="relative bg-white text-black">
      <KeyTakeaways takeaways={takeaways} className="absolute top-4 right-4 text-black/50 hover:text-black hover:bg-black/10 z-20 animate-pulse-glow" />
      
      {/* Constrained Title Section */}
      <div className="container mx-auto px-4 py-24 md:py-32">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-5xl md:text-7xl font-black uppercase tracking-tighter">
            The Opportunity
          </h2>
          <p className="mt-4 text-xl md:text-2xl text-accent font-semibold text-balance">
            A $1 Billion Strategic Investment in Egypt&apos;s Agricultural Future
          </p>
        </div>
      </div>

      {/* Full-bleed Infographics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2">
        {infographicsData.map((data, index) => (
          <InfographicCard key={index} {...data} />
        ))}
      </div>
      
      {/* Constrained Concluding Text */}
      <div className="container mx-auto px-4 py-24 md:py-32">
        <div className="flex justify-center">
          <p
            ref={textRef}
            className={cn(
              "text-2xl md:text-3xl font-medium leading-snug text-black/80 max-w-3xl text-balance text-center transition-opacity duration-1000",
              isTextVisible ? "opacity-100" : "opacity-0"
            )}
          >
            This proposal outlines a vertically integrated $1 Billion USD investment... capitalizing on a unique confluence of domestic need, government commitment, and global market opportunity.
          </p>
        </div>
      </div>
    </section>
  );
}
