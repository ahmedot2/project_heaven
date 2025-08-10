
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

export function DecryptedText({ text, className, speed = 20 }: DecryptedTextProps) {
  const [displayedText, setDisplayedText] = useState('');
  const ref = useRef<HTMLSpanElement>(null);
  const isVisible = useOnScreen(ref, { threshold: 0.5, triggerOnce: true });
  const animationFrameId = useRef<number | null>(null);
  const lastUpdateTime = useRef<number>(0);
  const isAnimating = useRef(false);

  useEffect(() => {
    if (isVisible && !isAnimating.current && text) {
      isAnimating.current = true;
      let currentIndex = 0;
      // Start with a fully scrambled string
      setDisplayedText(
        Array(text.length)
          .fill(0)
          .map(() => defaultCharacters[Math.floor(Math.random() * defaultCharacters.length)])
          .join('')
      );

      const animate = (timestamp: number) => {
        if (!lastUpdateTime.current) {
          lastUpdateTime.current = timestamp;
        }

        const deltaTime = timestamp - lastUpdateTime.current;

        if (deltaTime > speed) {
          lastUpdateTime.current = timestamp;

          if (currentIndex >= text.length) {
            setDisplayedText(text);
            if (animationFrameId.current) {
              cancelAnimationFrame(animationFrameId.current);
            }
            isAnimating.current = false;
            return;
          }
          
          setDisplayedText(currentDisplayedText => {
            return text.substring(0, currentIndex + 1) + 
                   currentDisplayedText.substring(currentIndex + 1)
                     .split('')
                     .map(() => defaultCharacters[Math.floor(Math.random() * defaultCharacters.length)])
                     .join('');
          });

          currentIndex++;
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

  // Set initial state to empty string to avoid rendering anything on the server.
  // The animation will fill it on the client.
  return (
    <span ref={ref} className={cn(className)}>
      {displayedText}
    </span>
  );
}
