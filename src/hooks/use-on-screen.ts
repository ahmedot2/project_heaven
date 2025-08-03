"use client";

import { useEffect, useState, type RefObject } from 'react';

// Redefined options to make triggerOnce optional and default to false if not provided
export function useOnScreen(
  ref: RefObject<Element>,
  options: IntersectionObserverInit & { triggerOnce?: boolean } = { threshold: 0.1 }
): boolean {
  const [isIntersecting, setIntersecting] = useState(false);
  const triggerOnce = options.triggerOnce ?? true; // Default triggerOnce to true if not specified

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      // Set intersecting state based on whether the element is on screen
      setIntersecting(entry.isIntersecting);
      
      // If the element is intersecting and we should only trigger once, unobserve
      if (entry.isIntersecting && triggerOnce) {
        observer.unobserve(entry.target);
      }
    }, options);

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [ref, options, triggerOnce]); // Add triggerOnce to dependency array

  return isIntersecting;
}
