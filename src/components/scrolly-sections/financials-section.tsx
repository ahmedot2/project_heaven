'use client'

import { useRef } from 'react';
import { useOnScreen } from '@/hooks/use-on-screen';
import { FinancialsChart } from '@/components/financials-chart';
import { AnimatedCounter } from '@/components/animated-counter';
import { cn } from '@/lib/utils';
import { AiSummary } from '@/components/ai-summary';

const contentToSummarize = `
The $1 Billion USD investment will be allocated as specified across the three pillars. The integrated nature of the project creates a diversified and resilient revenue model. Revenue streams come from sales of strategic crops, premium fresh produce, and high-margin processed goods for export. We project a full payback period of 7-9 years with an estimated annual ROI of 12-15% once full operational capacity is achieved.
`;

export function FinancialsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref);

  return (
    <section 
      ref={ref} 
      className={cn(
        "relative min-h-screen bg-black text-white flex items-center justify-center py-24 md:py-32 transition-opacity duration-1000",
        isVisible ? "opacity-100" : "opacity-0"
      )}
    >
      <AiSummary contentToSummarize={contentToSummarize} className="absolute top-4 right-4 text-white/50 hover:text-white hover:bg-white/10" />
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="text-center md:text-left">
            <h2 className="font-headline text-5xl md:text-7xl font-black uppercase tracking-tighter">
              Investment &<br />Revenue
            </h2>
            <p className="mt-6 text-xl md:text-2xl text-white/80 max-w-lg mx-auto md:mx-0 text-balance">
              We project a full payback period of{' '}
              <span className="text-accent font-bold">
                <AnimatedCounter targetValue={7} duration={1500} />-
                <AnimatedCounter targetValue={9} duration={1500} />
              </span> years with an annual ROI of{' '}
              <span className="text-accent font-bold">
                <AnimatedCounter targetValue={12} duration={1500} />-
                <AnimatedCounter targetValue={15} duration={1500} />%
              </span>.
            </p>
          </div>
          <div>
            <FinancialsChart />
          </div>
        </div>
      </div>
    </section>
  );
}
