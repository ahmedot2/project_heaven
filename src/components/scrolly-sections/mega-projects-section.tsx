import Image from 'next/image';
import { KeyTakeaways } from '@/components/key-takeaways';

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
    imageUrl: "https://placehold.co/1920x1080",
    imageHint: "satellite new delta"
  },
  {
    title: "The Toshka Project",
    description: "Leveraging the Nile to cultivate <strong>1 million feddans</strong>.",
    imageUrl: "https://placehold.co/1920x1080",
    imageHint: "toshka project drone"
  },
  {
    title: "The Greenhouse Mega-Project",
    description: "<strong>100,000 hectares</strong> dedicated to protected agriculture.",
    imageUrl: "https://placehold.co/1920x1080",
    imageHint: "greenhouse complex"
  },
];

export function MegaProjectsSection() {
  return (
    <section className="relative w-full bg-black text-white py-24 md:py-32">
      <KeyTakeaways takeaways={takeaways} className="absolute top-4 right-4 text-white/50 hover:text-white hover:bg-white/10 z-20" />
      <div className="container mx-auto px-4 text-center">
        <h2 className="font-headline text-5xl md:text-7xl font-black uppercase tracking-tighter">
          EGYPT'S AGRICULTURAL<br />MEGA-PROJECTS
        </h2>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-white/60">
          These government-led initiatives form the backbone of our investment, creating unprecedented opportunities for large-scale, technologically advanced agricultural development.
        </p>
      </div>
    </section>
  );
}