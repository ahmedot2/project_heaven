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
  { value: 150, suffix: " Million", text: "Projected Population by 2050" },
  { value: 3.7, prefix: "$", suffix: " Billion", text: "Annual Government Agricultural Investment" },
  { value: 10.6, prefix: "$", suffix: " Billion", text: "Egypt's Annual Agricultural Export Value" },
  { value: 74.2, prefix: "$", suffix: " Billion", text: "Global Market for High-Value Processed Foods" },
];

function Infographic({ value, prefix = '', suffix = '', text }: { value: number; prefix?: string; suffix?: string; text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref, { threshold: 0.5, triggerOnce: false });

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-1000 ease-out h-screen flex flex-col justify-center",
        isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
      )}
    >
      <div className="font-headline text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-black">
        <AnimatedCounter 
          targetValue={value} 
          prefix={prefix} 
          suffix={suffix}
          duration={isVisible ? 2000 : 0}
        />
      </div>
      <p className="mt-2 text-base md:text-lg text-black/60 font-medium">{text}</p>
    </div>
  );
}

export function OpportunitySection() {
  const textRef = useRef<HTMLParagraphElement>(null);
  const isTextVisible = useOnScreen(textRef, { threshold: 0.5 });

  return (
    <section className="relative bg-white text-black py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://placehold.co/1920x1080"
          data-ai-hint="satellite nile delta"
          alt="Satellite view of the Nile Delta"
          fill
          className="object-cover opacity-5"
        />
      </div>

      <div className="relative z-10">
        <KeyTakeaways takeaways={takeaways} className="absolute top-4 right-4 text-black/50 hover:text-black hover:bg-black/10" />
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16">
            <div className="md:col-span-1">
              <div className="sticky top-24">
                <h2 className="font-headline text-4xl md:text-6xl font-black uppercase tracking-tighter">
                  The
                  <br />
                  Opportunity
                </h2>
                <p className="mt-4 text-xl text-accent font-semibold text-balance">
                  A $1 Billion Strategic Investment in Egypt&apos;s Agricultural Future
                </p>
              </div>
            </div>
            <div className="md:col-span-2">
              {infographicsData.map((data, index) => (
                <Infographic key={index} {...data} />
              ))}
              
              <div className="h-screen flex items-center">
                <p
                  ref={textRef}
                  className={cn(
                    "text-2xl md:text-3xl font-medium leading-snug text-black/80 max-w-3xl text-balance transition-opacity duration-1000",
                    isTextVisible ? "opacity-100" : "opacity-0"
                  )}
                >
                  This proposal outlines a vertically integrated $1 Billion USD investment... capitalizing on a unique confluence of domestic need, government commitment, and global market opportunity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
