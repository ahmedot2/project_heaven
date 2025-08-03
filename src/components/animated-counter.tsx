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
  const [count, setCount] = useState(targetValue); // Start with target to avoid flicker
  const ref = useRef<HTMLSpanElement>(null);
  const isVisible = useOnScreen(ref, { threshold: 0.5, triggerOnce: false }); 

  useEffect(() => {
    if (isVisible) {
      let start = 0;
      // If there's no duration, just set to target and don't animate.
      if (duration === 0) {
        setCount(targetValue);
        return;
      }
      
      const end = targetValue;
      if (start === end) {
        setCount(end);
        return;
      };

      const totalFrames = Math.round(duration / (1000 / 60));
      const increment = (end - start) / totalFrames;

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
      // When not visible, reset to 0 to prepare for next animation
      setCount(0);
    }
  }, [isVisible, targetValue, duration]);
  
  // Format with commas if it's a whole number
  const formattedCount = Number.isInteger(count) ? count.toLocaleString() : count.toFixed(1);

  return (
    <span ref={ref} className={className}>
      {prefix}{formattedCount}{suffix}
    </span>
  );
}
