import { KeyTakeaways } from '@/components/key-takeaways';
import Image from 'next/image';

const takeaways = [
  "Government mega-projects create large-scale investment opportunities.",
  "The New Delta Project aims to reclaim 2.2 million feddans.",
  "The Toshka Project will develop up to 1 million feddans.",
  "A major initiative focuses on building over 10,000 greenhouses.",
];

const projects = [
  {
    title: "The New Delta Project",
    description: "Reclaiming <strong>2.2 million feddans</strong> of desert land.",
    imageUrl: "/images/mega-project-delta.jpg",
    imageHint: "satellite new delta",
  },
  {
    title: "The Toshka Project",
    description: "Leveraging the Nile to cultivate <strong>1 million feddans</strong>.",
    imageUrl: "/images/mega-project-toshka.jpg",
    imageHint: "toshka project aerial",
  },
  {
    title: "The Greenhouse Mega-Project",
    description: "<strong>100,000 hectares</strong> dedicated to protected agriculture.",
    imageUrl: "/images/mega-project-greenhouse.jpg",
    imageHint: "vast greenhouses",
  },
];

function ProjectHighlight({ title, description, imageUrl, imageHint }: (typeof projects)[0]) {
  return (
    <div className="sticky top-0 h-screen w-full bg-black text-white flex flex-col items-center justify-center text-center p-8 overflow-hidden">
        <Image
          src={imageUrl}
          alt={title}
          data-ai-hint={imageHint}
          fill
          className="object-cover z-0"
        />
        <div className="absolute inset-0 bg-black/60 z-10" />
      <div className="relative z-20">
        <h2 
          className="font-headline text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter text-balance"
          dangerouslySetInnerHTML={{ __html: title }}
        />
        <p 
          className="mt-6 max-w-2xl text-xl md:text-2xl text-white/80 text-balance"
          dangerouslySetInnerHTML={{ __html: description }}
        />
      </div>
    </div>
  );
}

export function MegaProjectsSection() {
  return (
    <section className="relative bg-black" style={{ height: `${projects.length * 100}vh` }}>
      <KeyTakeaways takeaways={takeaways} className="sticky top-4 right-4 text-white/50 hover:text-white hover:bg-white/10 z-30" />
      {projects.map((project, index) => (
        <ProjectHighlight key={index} {...project} />
      ))}
    </section>
  );
}
