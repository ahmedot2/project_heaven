import { ProjectCard } from '@/components/project-card';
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
    imageUrl: "/images/new-delta-project.jpg",
    imageHint: "satellite new delta"
  },
  {
    title: "The Toshka Project",
    description: "Leveraging the Nile to cultivate <strong>1 million feddans</strong>.",
    imageUrl: "/images/toshka-project.jpg",
    imageHint: "toshka project drone"
  },
  {
    title: "The Greenhouse Mega-Project",
    description: "<strong>100,000 hectares</strong> dedicated to protected agriculture.",
    imageUrl: "/images/greenhouse-project.jpg",
    imageHint: "greenhouse complex"
  },
];

export function MegaProjectsSection() {
  return (
    <section id="mega-projects-container" className="relative bg-black">
      <KeyTakeaways takeaways={takeaways} className="absolute top-4 right-4 text-white/50 hover:text-white hover:bg-white/10 z-20" />
      {projects.map((project, index) => (
        <ProjectCard 
          key={index}
          title={project.title}
          description={project.description}
          imageUrl={project.imageUrl}
          imageHint={project.imageHint}
        />
      ))}
    </section>
  );
}
