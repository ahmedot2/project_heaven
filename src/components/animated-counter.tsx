"use client";

import { useEffect, useState, useRef } from 'react';
import { useOnScreen } from '@/hooks/use-on-screen';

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
  const ref = useRef<HTMLSpanElement>(null);
  // We want the animation to re-trigger every time it comes on screen
  const isVisible = useOnScreen(ref, { threshold: 0.5, triggerOnce: false }); 

  useEffect(() => {
    if (isVisible) {
      let start = 0;
      const end = targetValue;
      if (start === end) {
        setCount(end);
        return;
      };

      const totalFrames = Math.round(duration / (1000 / 60));
      // Ensure increment is at least 1 to prevent infinite loops on small numbers
      const increment = Math.max((end - start) / totalFrames, 1);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.ceil(start));
        }
      }, 16);

      return () => clearInterval(timer);
    } else {
      // Reset count when not visible
      setCount(0);
    }
  }, [isVisible, targetValue, duration]);
  
  return (
    <span ref={ref} className={className}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
}
