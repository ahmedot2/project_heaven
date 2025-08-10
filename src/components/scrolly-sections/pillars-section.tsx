import Image from 'next/image';
import { KeyTakeaways } from '@/components/key-takeaways';
import ScrollReveal from '@/components/scroll-reveal';

const pillarContent = [
  {
    id: '01',
    title: 'Land & Farming',
    investment: '$400M',
    description: 'Securing the raw material supply chain by acquiring and developing significant land parcels within Egypt’s mega-projects for strategic and high-value crops.',
    outcome: 'Target: Cultivation of 500,000+ strategic acres.',
    image: '/images/pillar-land-farming.jpg?v=2',
    imageHint: 'modern irrigation system',
    takeaways: ["Focuses on large-scale land acquisition with a $400M investment.", "Develops land within Egypt's mega-projects.", "Cultivates strategic crops for domestic needs and high-value crops for export.", "Utilizes advanced water management technologies."]
  },
  {
    id: '02',
    title: 'Agritech & Vertical Farming',
    investment: '$300M',
    description: 'Pioneering a state-of-the-art agritech ecosystem to address water and land scarcity, ensuring year-round production and national food security.',
    outcome: 'Impact: 98% reduction in water consumption vs. traditional farming.',
    image: '/images/pillar-agritech.jpg?v=2',
    imageHint: 'vertical farm interior',
    takeaways: ["Dedicates $300M to Agritech and Vertical Farming.", "Overcomes water and land constraints with new technologies.", "Employs hydroponics and aeroponics.", "Ensures continuous, climate-independent food production."]
  },
  {
    id: '03',
    title: 'Processing & Export',
    investment: '$300M',
    description: 'Transforming raw output into high-value products (concentrates, IQF, freeze-dried) for lucrative global export markets.',
    outcome: 'Focus: Accessing a >$70 Billion global freeze-dried product market.',
    image: '/images/pillar-processing-export.jpg?v=2',
    imageHint: 'freeze-dried fruit macro',
    takeaways: ["Allocates $300M for advanced processing.", "Builds a world-class facility to create high-value goods.", "Targets over 80% of products for export markets.", "Aims to capture high margins with value-added products."]
  },
];

function PillarCard({ id, title, investment, description, outcome, image, imageHint, takeaways, isLast = false }: typeof pillarContent[0] & { isLast?: boolean }) {
  return (
    <div className="sticky top-0 h-screen w-full bg-white text-black flex flex-col overflow-hidden">
      <div className="container mx-auto px-4 flex-grow flex flex-col md:flex-row items-center gap-8 md:gap-16 py-16">
        <div className="w-full md:w-1/2 flex flex-col justify-center order-2 md:order-1">
          <div className="font-code text-sm text-accent font-bold tracking-widest">{id} / PILLAR</div>
          <h2 className="font-headline text-4xl md:text-6xl font-black uppercase tracking-tighter mt-2">{title}</h2>
          <div className="mt-6 border-t border-black/10 pt-6">
            <ScrollReveal textClassName="text-lg text-black/70 max-w-md text-balance">
              {description}
            </ScrollReveal>
            <div className="mt-6 space-y-2">
              <p className="font-semibold text-md text-black">Investment: <span className="font-bold">{investment}</span></p>
              <p className="font-semibold text-md text-accent">{outcome}</p>
            </div>
          </div>
        </div>
        <div className="w-full md:w-1/2 h-64 md:h-full relative order-1 md:order-2">
          <Image src={image} data-ai-hint={imageHint} alt={title} fill className="object-cover rounded-lg shadow-2xl" />
        </div>
      </div>
      <KeyTakeaways takeaways={takeaways} className="absolute top-4 right-4 text-black/50 hover:text-black hover:bg-black/10" />
    </div>
  )
}

export function PillarsSection() {
  return (
    <section className="relative h-[300vh] bg-white">
      {pillarContent.map((pillar, index) => (
        <PillarCard key={pillar.id} {...pillar} isLast={index === pillarContent.length - 1} />
      ))}
    </section>
  );
}
