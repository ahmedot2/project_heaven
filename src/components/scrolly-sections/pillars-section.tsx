import Image from 'next/image';
import { AiSummary } from '@/components/ai-summary';

const pillarContent = [
  {
    id: '01',
    title: 'Land & Farming',
    investment: '$400M',
    description: 'Securing the raw material supply chain by acquiring and developing significant land parcels within Egypt’s mega-projects for strategic and high-value crops.',
    image: 'https://placehold.co/1200x800',
    imageHint: 'modern irrigation system',
    summary: "Pillar 1 focuses on Large-Scale Land Acquisition and Modern Farming with a $400M investment. The goal is to acquire and develop land within Egypt's mega-projects to cultivate strategic crops for domestic needs and high-value crops for export, utilizing advanced water management technologies."
  },
  {
    id: '02',
    title: 'Agritech & Vertical Farming',
    investment: '$300M',
    description: 'Pioneering a state-of-the-art agritech ecosystem to address water and land scarcity, ensuring year-round production and national food security.',
    image: 'https://placehold.co/1200x800',
    imageHint: 'vertical farm interior',
    summary: "Pillar 2 dedicates $300M to Agritech and Vertical Farming. It aims to establish an innovative ecosystem to overcome water and land constraints through technologies like hydroponics and aeroponics, ensuring continuous, climate-independent food production."
  },
  {
    id: '03',
    title: 'Processing & Export',
    investment: '$300M',
    description: 'Transforming raw output into high-value products (concentrates, IQF, freeze-dried) for lucrative global export markets.',
    image: 'https://placehold.co/1200x800',
    imageHint: 'freeze-dried fruit macro',
    summary: "Pillar 3 allocates $300M for Advanced Agri-Production and Industrial Processing. This involves building a world-class facility to convert raw produce into high-value goods like concentrates and freeze-dried products, targeting over 80% for export to capture high margins."
  },
];

function PillarCard({ id, title, investment, description, image, imageHint, summary, isLast = false }: typeof pillarContent[0] & { isLast?: boolean }) {
  return (
    <div className="sticky top-0 h-screen w-full bg-white text-black flex flex-col overflow-hidden">
      <div className="container mx-auto px-4 flex-grow flex flex-col md:flex-row items-center gap-8 md:gap-16 py-16">
        <div className="w-full md:w-1/2 flex flex-col justify-center order-2 md:order-1">
          <div className="font-code text-sm text-accent font-bold tracking-widest">{id} / PILLAR</div>
          <h2 className="font-headline text-5xl md:text-7xl font-black uppercase tracking-tighter mt-2">{title}</h2>
          <div className="mt-6 border-t border-black/10 pt-6">
            <p className="text-lg md:text-xl text-black/70 max-w-md text-balance">{description}</p>
            <p className="mt-4 font-bold text-lg text-black">Investment: {investment}</p>
          </div>
        </div>
        <div className="w-full md:w-1/2 h-64 md:h-full relative order-1 md:order-2">
          <Image src={image} data-ai-hint={imageHint} alt={title} fill className="object-cover rounded-lg shadow-2xl" />
        </div>
      </div>
      <AiSummary contentToSummarize={summary} className="absolute top-4 right-4 text-black/50 hover:text-black hover:bg-black/10" />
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
