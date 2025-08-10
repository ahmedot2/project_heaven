
"use client";

import { useState, useEffect, useRef } from 'react';
import { useOnScreen } from '@/hooks/use-on-screen';
import { cn } from '@/lib/utils';

interface TextTypingProps {
  text: string;
  typingSpeed?: number;
  className?: string;
  showCursor?: boolean;
  cursorCharacter?: string;
}

export function TextTyping({ 
  text, 
  typingSpeed = 20, 
  className, 
  showCursor = true,
  cursorCharacter = '|' 
}: TextTypingProps) {
  const [displayedText, setDisplayedText] = useState('');
  const ref = useRef<HTMLSpanElement>(null);
  const isVisible = useOnScreen(ref, { threshold: 0.5, triggerOnce: true });

  const animationFrameId = useRef<number | null>(null);
  const lastUpdateTime = useRef(0);
  const currentIndex = useRef(0);
  const isAnimating = useRef(false);

  useEffect(() => {
    if (isVisible && !isAnimating.current && text) {
      isAnimating.current = true;
      const animate = (timestamp: number) => {
        if (!lastUpdateTime.current) {
          lastUpdateTime.current = timestamp;
        }

        const deltaTime = timestamp - lastUpdateTime.current;

        if (deltaTime > typingSpeed) {
          lastUpdateTime.current = timestamp;

          if (currentIndex.current >= text.length) {
            setDisplayedText(text);
            if (animationFrameId.current) {
              cancelAnimationFrame(animationFrameId.current);
            }
            isAnimating.current = false; // Mark as finished but allow re-trigger if props change
            return;
          }

          setDisplayedText(text.substring(0, currentIndex.current + 1));
          currentIndex.current++;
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
      currentIndex.current = 0;
      lastUpdateTime.current = 0;
    };
  }, [isVisible, text, typingSpeed]);
  
  const isTypingFinished = displayedText.length === text.length;

  return (
    <span ref={ref} className={cn("inline", className)}>
      <span>{displayedText}</span>
      {showCursor && !isTypingFinished && (
        <span className="animate-blink">{cursorCharacter}</span>
      )}
    </span>
  );
}
