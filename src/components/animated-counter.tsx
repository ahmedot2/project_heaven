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
  const isVisible = useOnScreen(ref);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isVisible && !hasAnimated) {
      setHasAnimated(true);
      let start = 0;
      const end = targetValue;
      if (start === end) return;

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
    }
  }, [isVisible, hasAnimated, targetValue, duration]);
  
  const displayValue = isVisible ? count : 0;

  return (
    <span ref={ref} className={className}>
      {prefix}{displayValue.toLocaleString()}{suffix}
    </span>
  );
}
