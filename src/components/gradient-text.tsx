
"use client";

import './gradient-text.css';
import { cn } from '@/lib/utils';

interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  colors?: string[];
  animationSpeed?: number;
}

export function GradientText({ 
  children, 
  className = "",
  colors = ['#FFFFFF', '#6E7C74', '#FFFFFF'],
  animationSpeed = 10,
}: GradientTextProps) {
  const gradientStyle = {
    backgroundImage: `linear-gradient(90deg, ${colors.join(", ")})`,
    animationDuration: `${animationSpeed}s`,
  };

  return (
    <span className={cn("animated-gradient-text", className)} style={gradientStyle}>
      {children}
    </span>
  );
}
