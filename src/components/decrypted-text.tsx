
"use client";

import { useState, useEffect, useRef } from 'react';
import { useOnScreen } from '@/hooks/use-on-screen';
import { cn } from '@/lib/utils';

const defaultCharacters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

interface DecryptedTextProps {
  text: string;
  className?: string;
  speed?: number;
}

export function DecryptedText({ text, className, speed = 60 }: DecryptedTextProps) {
  const [displayedText, setDisplayedText] = useState('');
  const ref = useRef<HTMLSpanElement>(null);
  const isVisible = useOnScreen(ref, { threshold: 0.5, triggerOnce: true });
  const animationFrameId = useRef<number | null>(null);
  const lastUpdateTime = useRef<number>(0);
  const isAnimating = useRef(false);

  useEffect(() => {
    if (isVisible && !isAnimating.current) {
      isAnimating.current = true;
      let currentIndex = 0;
      let scrambleIterations = 0;

      const animate = (timestamp: number) => {
        if (!lastUpdateTime.current) {
          lastUpdateTime.current = timestamp;
        }

        const deltaTime = timestamp - lastUpdateTime.current;

        if (deltaTime > speed) {
          lastUpdateTime.current = timestamp;

          let newText = '';
          let allRevealed = true;

          for (let i = 0; i < text.length; i++) {
            if (i <= currentIndex) {
              newText += text[i];
            } else {
              newText += defaultCharacters[Math.floor(Math.random() * defaultCharacters.length)];
              allRevealed = false;
            }
          }
          
          setDisplayedText(newText);

          if (scrambleIterations < 0) { // Changed from 2 to 0
             scrambleIterations++;
          } else {
            currentIndex++;
            scrambleIterations = 0;
          }

          if (allRevealed) {
             setDisplayedText(text);
             if(animationFrameId.current) {
                cancelAnimationFrame(animationFrameId.current);
             }
             isAnimating.current = false;
             return;
          }
        }
        
        animationFrameId.current = requestAnimationFrame(animate);
      };

      animationFrameId.current = requestAnimationFrame(animate);
    }

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
      isAnimating.current = false;
    };
  }, [isVisible, text, speed]);

  return (
    <span ref={ref} className={cn(className)}>
      {displayedText || ''}
    </span>
  );
}
