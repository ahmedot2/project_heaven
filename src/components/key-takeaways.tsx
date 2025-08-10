"use client";

import { Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

interface KeyTakeawaysProps {
  takeaways: string[];
  className?: string;
}

export function KeyTakeaways({ takeaways, className }: KeyTakeawaysProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button 
          variant="ghost" 
          className={cn(
            "rounded-full flex items-center gap-2 px-4 py-2 font-code uppercase tracking-wider text-sm",
            className
          )}
          aria-label="Show Key Takeaways"
        >
          <Lightbulb className="h-5 w-5 text-yellow-400 animate-pulse-glow" />
          <span>Read More</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg bg-background border-foreground/20 text-foreground">
        <DialogHeader>
          <DialogTitle className="text-accent font-headline uppercase tracking-tight flex items-center gap-2">
            <Lightbulb className="h-5 w-5" />
            Key Takeaways
          </DialogTitle>
        </DialogHeader>
        <div className="py-4 text-left">
          <ul className="list-disc list-inside space-y-2 text-lg text-foreground/90">
            {takeaways.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </div>
      </DialogContent>
    </Dialog>
  );
}
