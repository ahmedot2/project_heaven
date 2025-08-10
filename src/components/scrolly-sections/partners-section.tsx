
'use client'

import { useRef } from 'react';
import Image from 'next/image';
import { useOnScreen } from '@/hooks/use-on-screen';
import { cn } from '@/lib/utils';
import { KeyTakeaways } from '@/components/key-takeaways';
import { Marquee } from '@/components/marquee';
import { TextTyping } from '@/components/text-typing';

const partners = [
  { name: 'End-to-end', imageUrl: '/images/partner-1.jpg', hint: 'CITIC office building' },
  { name: 'mastery', imageUrl: '/images/partner-2.jpg', hint: 'hydroelectric dam' },
  { name: 'of', imageUrl: '/images/partner-3.jpg', hint: 'large-scale farming equipment' },
  { name: 'the', imageUrl: '/images/partner-4.jpg', hint: 'modern indoor farm' },
  { name: 'value', imageUrl: '/images/partner-5.jpg', hint: 'food processing facility' },
  { name: 'chain.', imageUrl: '/images/partner-6.jpg', hint: 'freeze-dried fruit' },
];

const firmNames = ["CITIC Construction", "Sinohydro", "SANANBIO", "COFCO Group", "Chaucer Foods"];

const takeaways = [
    "World-leading Chinese firms will be leveraged for execution.",
    "CITIC and Sinohydro offer infrastructure expertise for land development.",
    "SANANBIO provides cutting-edge vertical farming and agritech solutions.",
    "COFCO Group and Chaucer Foods ensure advanced processing and global distribution.",
    "These partnerships de-risk the project and ensure operational excellence."
];

function PartnerCard({ name, imageUrl, hint }: { name: string; imageUrl: string; hint: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref, { threshold: 0.1, triggerOnce: true });

  return (
    <div
      ref={ref}
      className={cn(
        'relative aspect-square w-full overflow-hidden transition-opacity duration-1000 ease-out',
        isVisible ? 'opacity-100' : 'opacity-0'
      )}
    >
      <Image
        src={imageUrl}
        alt={name}
        data-ai-hint={hint}
        fill
        className="object-cover z-0 transition-transform duration-1000 ease-out"
        style={{ transform: isVisible ? 'scale(1.05)' : 'scale(1.2)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent z-10" />
      <div className="relative z-20 flex h-full flex-col justify-end p-6 text-white">
        <h3 className="font-headline text-3xl font-bold uppercase tracking-tight">{name}</h3>
      </div>
    </div>
  );
}

export function PartnersSection() {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <section ref={ref} className="relative bg-white text-black pt-24 md:pt-32">
       <KeyTakeaways takeaways={takeaways} className="absolute top-4 right-4 text-black/50 hover:text-black hover:bg-black/10 z-30" />
       
       <div className="container mx-auto px-4 text-left mb-16">
        <p className="max-w-3xl text-xl md:text-2xl font-code text-accent text-balance min-h-[5em]">
          <TextTyping 
            text="World-leading firms selected for their proven expertise in large-scale infrastructure, agritech, and global supply chain management to de-risk execution and ensure operational excellence."
            typingSpeed={20}
          />
        </p>
      </div>

      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {partners.map((partner) => (
            <PartnerCard key={partner.name} {...partner} />
        ))}
      </div>
      
      <Marquee items={firmNames} />
    </section>
  );
}
