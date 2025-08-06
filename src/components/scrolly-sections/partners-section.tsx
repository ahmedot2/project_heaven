'use client'

import { useRef } from 'react';
import Image from 'next/image';
import { useOnScreen } from '@/hooks/use-on-screen';
import { cn } from '@/lib/utils';
import { KeyTakeaways } from '@/components/key-takeaways';

const partners = [
  { name: 'CITIC Construction', imageUrl: '/images/partner-1.jpg', hint: 'CITIC office building' },
  { name: 'Sinohydro', imageUrl: '/images/partner-2.jpg', hint: 'hydroelectric dam' },
  { name: 'Beidahuang Group', imageUrl: '/images/partner-3.jpg', hint: 'large-scale farming equipment' },
  { name: 'SANANBIO', imageUrl: '/images/partner-4.jpg', hint: 'modern indoor farm' },
  { name: 'COFCO', imageUrl: '/images/partner-5.jpg', hint: 'food processing facility' },
  { name: 'Chaucer Foods', imageUrl: '/images/partner-6.jpg', hint: 'freeze-dried fruit' },
];

const takeaways = [
    "World-leading Chinese firms will be leveraged for execution.",
    "CITIC and Sinohydro offer infrastructure expertise for land development.",
    "SANANBIO provides cutting-edge vertical farming and agritech solutions.",
    "COFCO Group and Chaucer Foods ensure advanced processing and global distribution.",
    "These partnerships de-risk the project and ensure operational excellence."
];

function PartnerCard({ name, imageUrl, hint }: { name: string; imageUrl: string; hint: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref, { threshold: 0.3 });

  return (
    <div
      ref={ref}
      className={cn(
        'h-screen w-full relative flex items-center justify-center text-white transition-opacity duration-1000 ease-out',
        isVisible ? 'opacity-100' : 'opacity-40'
      )}
    >
      <Image
        src={imageUrl}
        alt={name}
        data-ai-hint={hint}
        fill
        className="object-cover z-0"
      />
      <div className="absolute inset-0 bg-black/30 z-10" />
      <div className="relative z-20 text-center">
        <h3 className="font-headline text-5xl md:text-7xl font-bold uppercase tracking-tight">{name}</h3>
      </div>
    </div>
  );
}


export function PartnersSection() {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <section ref={ref} className="relative bg-white text-black">
       <KeyTakeaways takeaways={takeaways} className="sticky top-4 right-4 text-white/50 hover:text-white hover:bg-white/10 z-30" />
       
       <div className="container mx-auto px-4 py-24 md:py-32 text-left">
        <p className="max-w-3xl text-xl md:text-2xl font-code text-accent text-balance">
          World-leading firms selected for their proven expertise in large-scale infrastructure, agritech, and global supply chain management to de-risk execution and ensure operational excellence.
        </p>
      </div>

      <div className="bg-black">
        {partners.map((partner) => (
            <PartnerCard key={partner.name} {...partner} />
        ))}
      </div>
    </section>
  );
}
