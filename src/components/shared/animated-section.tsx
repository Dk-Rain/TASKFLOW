"use client";

import { useRef, type ReactNode } from "react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { cn } from "@/lib/utils";

type AnimatedSectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
};

export function AnimatedSection({
  children,
  className,
  id,
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(ref, {
    threshold: 0.1,
    freezeOnceVisible: true,
  });

  return (
    <section
      id={id}
      ref={ref}
      className={cn(
        "transform-gpu transition-all duration-700 ease-out",
        "opacity-0 translate-y-8",
        isVisible && "opacity-100 translate-y-0",
        className
      )}
    >
      {children}
    </section>
  );
}
