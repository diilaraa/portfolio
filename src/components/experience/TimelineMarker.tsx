"use client";

import { useEffect, useRef } from "react";

/**
 * The filled pink dot on the experience timeline. As the page scrolls it moves from dot to dot
 * and rests on the role being read: the last card whose dot has passed the reading line.
 * Positions are measured from the hollow dots ([data-timeline-dot]) in the same list.
 */
export function TimelineMarker() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const marker = ref.current;
    const list = marker?.parentElement;
    if (!marker || !list) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const dots = [...list.querySelectorAll<HTMLElement>("[data-timeline-dot]")];
      if (dots.length === 0) return;
      const box = list.getBoundingClientRect();
      const centers = dots.map((dot) => {
        const r = dot.getBoundingClientRect();
        return { x: r.left - box.left, y: r.top - box.top + r.height / 2 };
      });
      // The reading line sits 40% down the viewport; the active role is the last dot above it.
      const line = window.innerHeight * 0.4 - box.top;
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const active = atBottom ? centers.length - 1 : centers.reduce((found, c, i) => (c.y <= line ? i : found), 0);
      const y = centers[active].y;
      marker.style.transform = `translate3d(${centers[0].x}px, ${y}px, 0) translateY(-50%)`;
      // Stay hidden until the first card has faded in, so the dot never floats on an empty band.
      const first = dots[0].closest("[data-reveal]");
      marker.style.opacity = !first || first.hasAttribute("data-visible") ? "1" : "0";
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    // Cards fade in and images load after first paint, which can move the dots.
    const observer = new ResizeObserver(schedule);
    observer.observe(list);
    list.addEventListener("transitionend", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      list.removeEventListener("transitionend", schedule);
      observer.disconnect();
    };
  }, []);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 z-10 size-3 rounded-full bg-pink opacity-0 shadow-[0_0_0_4px_rgb(194_24_91/0.15)] transition-[opacity,transform] duration-500 ease-soft"
    />
  );
}
