'use client'

import { useRef } from 'react';
import Image from 'next/image';
import { useOnScreen } from '@/hooks/use-on-screen';
import { cn } from '@/lib/utils';
import { KeyTakeaways } from '@/components/key-takeaways';

const partners = [
  { name: 'CITIC Limited', logoUrl: 'https://placehold.co/200x100/ffffff/000000?text=CITIC', hint: 'CITIC logo' },
  { name: 'Sinohydro Group', logoUrl: 'https://placehold.co/200x100/ffffff/000000?text=Sinohydro', hint: 'Sinohydro logo' },
  { name: 'Beidahuang Group', logoUrl: 'https://placehold.co/200x100/ffffff/000000?text=Beidahuang', hint: 'Beidahuang Group logo' },
  { name: 'SANANBIO', logoUrl: 'https://placehold.co/200x100/ffffff/000000?text=SANANBIO', hint: 'SANANBIO logo' },
  { name: 'COFCO Group', logoUrl: 'https://placehold.co/200x100/ffffff/000000?text=COFCO', hint: 'COFCO Group logo' },
  { name: 'Chaucer Foods', logoUrl: 'https://placehold.co/200x100/ffffff/000000?text=Chaucer', hint: 'Chaucer Foods logo' },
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
       <KeyTakeaways takeaways={takeaways} className="absolute top-4 right-4 text-black/50 hover:text-black hover:bg-black/10 animate-pulse-glow" />
      <div className="container mx-auto px-4 text-center">
        <h2 className="font-headline text-5xl md:text-7xl font-black uppercase tracking-tighter">
          Strategic Partnerships
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-black/60">
          World-leading firms selected for their proven expertise in large-scale infrastructure, agritech, and global supply chain management.
        </p>
        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-12 max-w-4xl mx-auto items-center">
          {partners.map((partner, index) => (
            <div
              key={partner.name}
              className={cn(
                'transition-all duration-500 ease-out',
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              )}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="relative h-16 w-full grayscale opacity-80 hover:opacity-100 hover:grayscale-0 transition-all duration-300">
                <Image 
                  src={partner.logoUrl}
                  data-ai-hint={partner.hint}
                  alt={`${partner.name} logo`}
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
