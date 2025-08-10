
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
  typingSpeed = 50, 
  className, 
  showCursor = true,
  cursorCharacter = '|' 
}: TextTypingProps) {
  const [displayedText, setDisplayedText] = useState('');
  const ref = useRef<HTMLSpanElement>(null);
  const isVisible = useOnScreen(ref, { threshold: 0.5, triggerOnce: true });
  const isTypingFinished = useRef(false);
  const currentIndex = useRef(0);

  useEffect(() => {
    if (isVisible && !isTypingFinished.current) {
      const intervalId = setInterval(() => {
        if (currentIndex.current < text.length) {
          setDisplayedText(prev => prev + text.charAt(currentIndex.current));
          currentIndex.current++;
        } else {
          clearInterval(intervalId);
          isTypingFinished.current = true;
        }
      }, typingSpeed);

      return () => clearInterval(intervalId);
    }
  }, [isVisible, text, typingSpeed]);

  return (
    <span ref={ref} className={cn("inline", className)}>
      <span>{displayedText}</span>
      {showCursor && !isTypingFinished.current && (
        <span className="animate-blink">{cursorCharacter}</span>
      )}
    </span>
  );
}
