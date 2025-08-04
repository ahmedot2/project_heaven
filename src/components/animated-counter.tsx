"use client";

import { useEffect, useState, useRef } from 'react';

interface AnimatedCounterProps {
  targetValue: number;
  duration?: number;
  className?: string;
  prefix?: string;
  suffix?: string;
}

export function AnimatedCounter({ 
  targetValue, 
  duration = 2000, 
  className, 
  prefix = '', 
  suffix = '' 
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0); 

  useEffect(() => {
    // If there's no duration, just set to target and don't animate.
    if (duration === 0) {
      setCount(targetValue > 0 ? targetValue : 0);
      return;
    }
    
    let start = 0;
    const end = targetValue;
    if (start === end) {
      setCount(end);
      return;
    };

    const totalFrames = Math.round(duration / (1000 / 60));
    const increment = (end - start) / totalFrames;
    let currentFrame = 0;

    const timer = setInterval(() => {
      start += increment;
      currentFrame++;
      if (currentFrame >= totalFrames) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.ceil(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [targetValue, duration]);
  
  // Format with commas if it's a whole number
  const formattedCount = Number.isInteger(count) ? count.toLocaleString() : count.toFixed(1);

  return (
    <span className={className}>
      {prefix}{formattedCount}{suffix}
    </span>
  );
}