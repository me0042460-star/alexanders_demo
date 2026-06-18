import { useEffect, useRef } from "react";

export function useInfiniteAutoScroll(speed = 0.06) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const laneRef = useRef<HTMLDivElement>(null);
  const singleWidthRef = useRef(0);
  const pausedRef = useRef(false);

  useEffect(() => {
    const updateWidths = () => {
      if (!laneRef.current || !viewportRef.current) return;
      const nextWidth = laneRef.current.scrollWidth / 2;
      singleWidthRef.current = nextWidth;

      if (nextWidth > 0) {
        const current = viewportRef.current.scrollLeft;
        viewportRef.current.scrollLeft = current % nextWidth;
      }
    };

    updateWidths();
    window.addEventListener("resize", updateWidths);

    const observer = new ResizeObserver(updateWidths);
    if (laneRef.current) observer.observe(laneRef.current);

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (time: number) => {
      const viewport = viewportRef.current;
      const singleWidth = singleWidthRef.current;

      if (viewport && singleWidth > 0 && !pausedRef.current) {
        const delta = time - lastTime;
        viewport.scrollLeft += speed * delta;

        if (viewport.scrollLeft >= singleWidth) {
          viewport.scrollLeft -= singleWidth;
        }
      }

      lastTime = time;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const viewport = viewportRef.current;
    const pause = () => {
      pausedRef.current = true;
    };
    const resume = () => {
      pausedRef.current = false;
      lastTime = performance.now();
    };

    viewport?.addEventListener("mouseenter", pause);
    viewport?.addEventListener("mouseleave", resume);
    viewport?.addEventListener("touchstart", pause, { passive: true });
    viewport?.addEventListener("touchend", resume);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updateWidths);
      observer.disconnect();
      viewport?.removeEventListener("mouseenter", pause);
      viewport?.removeEventListener("mouseleave", resume);
      viewport?.removeEventListener("touchstart", pause);
      viewport?.removeEventListener("touchend", resume);
    };
  }, [speed]);

  return { viewportRef, laneRef };
}
