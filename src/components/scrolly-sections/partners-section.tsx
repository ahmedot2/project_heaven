'use client'

import { useRef } from 'react';
import { useOnScreen } from '@/hooks/use-on-screen';
import { cn } from '@/lib/utils';
import { KeyTakeaways } from '@/components/key-takeaways';

const partners = [
  'CITIC Limited',
  'Sinohydro Group',
  'Beidahuang Group',
  'SANANBIO',
  'COFCO Group',
  'Chaucer Foods',
];

const takeaways = [
    "World-leading Chinese firms will be leveraged for execution.",
    "CITIC and Sinohydro offer infrastructure expertise for land development.",
    "SANANBIO provides cutting-edge vertical farming and agritech solutions.",
    "COFCO Group and Chaucer Foods ensure advanced processing and global distribution.",
    "These partnerships de-risk the project and ensure operational excellence."
];

export function PartnersSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref);

  return (
    <section ref={ref} className="relative bg-white text-black py-24 md:py-32">
       <KeyTakeaways takeaways={takeaways} className="absolute top-4 right-4 text-black/50 hover:text-black hover:bg-black/10" />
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
