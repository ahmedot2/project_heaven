import { KeyTakeaways } from '@/components/key-takeaways';
import Image from 'next/image';
import { cn } from '@/lib/utils';

const takeaways = [
  "Government mega-projects create large-scale investment opportunities.",
  "The New Delta Project aims to reclaim 2.2 million feddans.",
  "The Toshka Project will develop up to 1 million feddans.",
  "A major initiative focuses on building over 10,000 greenhouses.",
];

const projects = [
  {
    title: "The New Delta Project",
    scale: "2.2 million feddans",
    focus: "Strategic crop cultivation",
    imageUrl: "/images/mega-project-delta.jpg?v=3",
    imageHint: "satellite new delta",
    position: "left" as const,
  },
  {
    title: "The Toshka Project",
    scale: "1 million feddans",
    focus: "Leveraging the nile",
    imageUrl: "/images/mega-project-toshka.jpg?v=3",
    imageHint: "toshka project aerial",
    position: "left" as const,
  },
  {
    title: "The Greenhouse Mega-Project",
    scale: "100,000 hectares",
    focus: "Protected agriculture",
    imageUrl: "/images/mega-project-greenhouse.jpg?v=3",
    imageHint: "vast greenhouses",
    position: "left" as const,
  },
];

function ProjectHighlight({ title, scale, focus, imageUrl, imageHint, position }: (typeof projects)[0]) {
  const isLeft = position === 'left';
  return (
    <div className="sticky top-0 h-screen w-full bg-black text-white flex flex-col overflow-hidden">
        <Image
          src={imageUrl}
          alt={title}
          data-ai-hint={imageHint}
          fill
          className="object-cover z-0 animate-ken-burns"
        />
        <div 
          className={cn(
            "absolute inset-0 z-10",
            isLeft 
              ? "bg-gradient-to-r from-black/70 via-black/50 to-transparent" 
              : "bg-gradient-to-l from-black/70 via-black/50 to-transparent"
          )}
        />
      <div className={cn(
        "relative z-20 container mx-auto px-4 h-full flex flex-col",
        isLeft ? "items-start text-left" : "items-end text-right"
      )}>
        <div className={cn(
          "max-w-xl h-full flex flex-col justify-center",
          isLeft ? "text-left" : "text-right"
        )}>
          <h2 className="font-headline text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter text-balance">
            {title}
          </h2>
          <div className="mt-8 border-t border-white/20 pt-6 space-y-4">
            <div>
              <p className="font-code text-base uppercase tracking-widest text-accent">Scale:</p>
              <p className="text-lg md:text-xl text-white/80 font-semibold">{scale}</p>
            </div>
            <div>
              <p className="font-code text-base uppercase tracking-widest text-accent">Focus:</p>
              <p className="text-lg md:text-xl text-white/80 font-semibold">{focus}</p>
            </div>
          </div>
        </div>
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
