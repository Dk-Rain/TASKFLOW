"use client";

import { useState, useEffect, type RefObject } from "react";

interface IntersectionObserverOptions extends IntersectionObserverInit {
  freezeOnceVisible?: boolean;
}

export function useIntersectionObserver(
  ref: RefObject<Element>,
  options: IntersectionObserverOptions = {}
): boolean {
  const [isIntersecting, setIntersecting] = useState(false);
  const { threshold = 0.1, root = null, rootMargin = '0%', freezeOnceVisible = true } = options;

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isCurrentlyIntersecting = entry.isIntersecting;
        if (freezeOnceVisible && isCurrentlyIntersecting) {
          setIntersecting(true);
          observer.unobserve(element);
        } else if (!freezeOnceVisible) {
           setIntersecting(isCurrentlyIntersecting);
        }
      },
      { threshold, root, rootMargin }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [ref, threshold, root, rootMargin, freezeOnceVisible]);

  return isIntersecting;
}
