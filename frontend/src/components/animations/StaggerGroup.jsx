import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function StaggerGroup({
  children,
  staggerDelay = 0.08,
  duration = 0.6,
  y = 28,
  triggerOffset = 'top 90%',
  className = '',
  style = {},
  itemSelector = '.stagger-item'
}) {
  const containerRef = useRef(null);
  const animatedRef = useRef(new WeakSet());

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const allItems = itemSelector
      ? Array.from(container.querySelectorAll(itemSelector))
      : Array.from(container.children);

    // Only animate items that have never been revealed before so hovers/re-renders never flicker or hide cards
    const freshItems = allItems.filter((el) => !animatedRef.current.has(el));
    if (freshItems.length === 0) return;

    freshItems.forEach((el) => animatedRef.current.add(el));

    gsap.set(freshItems, { y, opacity: 0 });
    gsap.to(freshItems, {
      y: 0,
      opacity: 1,
      duration,
      stagger: staggerDelay,
      ease: 'power3.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: container,
        start: triggerOffset,
        once: true
      }
    });
  }, [staggerDelay, duration, y, triggerOffset, itemSelector]);

  return (
    <div ref={containerRef} className={`stagger-group-anim ${className}`} style={style}>
      {children}
    </div>
  );
}
