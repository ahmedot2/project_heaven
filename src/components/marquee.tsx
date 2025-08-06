import { cn } from '@/lib/utils';
import { Star } from 'lucide-react';

interface MarqueeProps {
  items: string[];
  className?: string;
}

export function Marquee({ items, className }: MarqueeProps) {
  const duplicatedItems = [...items, ...items]; // Duplicate for seamless looping

  return (
    <div className={cn("relative flex w-full overflow-hidden py-12 md:py-16", className)}>
      <div className="flex animate-marquee whitespace-nowrap">
        {duplicatedItems.map((item, index) => (
          <div key={index} className="flex items-center">
            <span className="mx-8 font-code text-2xl md:text-3xl tracking-wider text-accent">
              {item}
            </span>
            <Star className="h-4 w-4 text-accent/50" />
          </div>
        ))}
      </div>
    </div>
  );
}
