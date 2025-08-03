'use client'

import { useRef } from 'react';
import { useOnScreen } from '@/hooks/use-on-screen';
import { cn } from '@/lib/utils';
import { AiSummary } from '@/components/ai-summary';

const partners = [
  'CITIC Limited',
  'Sinohydro Group',
  'Beidahuang Group',
  'SANANBIO',
  'COFCO Group',
  'Chaucer Foods',
];

const contentToSummarize = `
To execute a project of this scale, we will leverage world-leading Chinese firms. For land development, CITIC Limited and Sinohydro Group offer unparalleled infrastructure expertise. For agritech, SANANBIO provides cutting-edge vertical farming solutions. For processing and global distribution, COFCO Group and Chaucer Foods offer advanced technology and established market access. These partnerships are critical to de-risking the project and ensuring operational excellence.
`;

export function PartnersSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref);

  return (
    <section ref={ref} className="relative bg-white text-black py-24 md:py-32">
       <AiSummary contentToSummarize={contentToSummarize} className="absolute top-4 right-4 text-black/50 hover:text-black hover:bg-black/10" />
      <div className="container mx-auto px-4 text-center">
        <h2 className="font-headline text-5xl md:text-7xl font-black uppercase tracking-tighter">
          Strategic Partnerships
        </h2>
        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-12 max-w-4xl mx-auto">
          {partners.map((partner, index) => (
            <div
              key={partner}
              className={cn(
                'transition-all duration-500 ease-out',
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              )}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="text-2xl md:text-4xl font-bold font-headline tracking-tight text-black/80">
                {partner}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
