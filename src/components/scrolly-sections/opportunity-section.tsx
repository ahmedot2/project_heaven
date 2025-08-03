'use client'

import { useRef } from 'react';
import { useOnScreen } from '@/hooks/use-on-screen';
import { AnimatedCounter } from '@/components/animated-counter';
import { cn } from '@/lib/utils';
import { AiSummary } from '@/components/ai-summary';

const contentToSummarize = `
This proposal outlines a vertically integrated $1 Billion USD investment in Egypt's burgeoning agricultural sector, capitalizing on a unique confluence of demographic need and unprecedented government commitment. Egypt's rapidly growing population, projected to exceed 150 million by 2050, combined with the government's unprecedented commitment to agricultural modernization through its "Vision 2030" and land reclamation mega-projects, presents a compelling and de-risked investment landscape.
`;

function Infographic({ value, prefix = '', text }: { value: number; prefix?: string; text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref);

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-1000 ease-out",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      )}
    >
      <div className="font-headline text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-black">
        <AnimatedCounter targetValue={value} prefix={prefix} />
      </div>
      <p className="mt-2 text-base md:text-lg text-black/60 font-medium">{text}</p>
    </div>
  );
}

export function OpportunitySection() {
  const textRef = useRef<HTMLParagraphElement>(null);
  const isTextVisible = useOnScreen(textRef);

  return (
    <section className="relative bg-white text-black py-24 md:py-32">
      <AiSummary contentToSummarize={contentToSummarize} className="absolute top-4 right-4 text-black/50 hover:text-black hover:bg-black/10" />
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16">
          <div className="md:col-span-1">
            <h2 className="sticky top-24 font-headline text-4xl md:text-6xl font-black uppercase tracking-tighter">
              The
              <br />
              Opportunity
            </h2>
          </div>
          <div className="md:col-span-2 space-y-24">
            <Infographic value={150000000} text="Projected Population by 2050" />
            <Infographic value={3700000000} prefix="$" text="Government Investment in Agriculture (FY 2023/24)" />
            
            <p
              ref={textRef}
              className={cn(
                "text-2xl md:text-3xl font-medium leading-snug text-black/80 max-w-3xl text-balance transition-opacity duration-1000",
                isTextVisible ? "opacity-100" : "opacity-0"
              )}
            >
              This proposal outlines a vertically integrated $1 Billion USD investment... capitalizing on a unique confluence of demographic need and unprecedented government commitment.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
