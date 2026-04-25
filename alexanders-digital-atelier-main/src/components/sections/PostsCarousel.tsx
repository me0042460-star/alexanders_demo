import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { POSTS } from "@/data/site";

export default function PostsCarousel() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const laneRef = useRef<HTMLDivElement>(null);
  const singleWidthRef = useRef(0);
  const pausedRef = useRef(false);

  const tickerPosts = [...POSTS, ...POSTS];

  useEffect(() => {
    const updateWidths = () => {
      if (!laneRef.current || !viewportRef.current) return;
      const nextWidth = laneRef.current.scrollWidth / 2;
      singleWidthRef.current = nextWidth;

      // Keep scroll position in the first half to preserve a seamless loop.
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
        const speed = 0.06; // px per ms
        viewport.scrollLeft += speed * delta;

        if (viewport.scrollLeft >= singleWidth) {
          viewport.scrollLeft -= singleWidth;
        }
      }

      lastTime = time;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updateWidths);
      observer.disconnect();
    };
  }, []);

  return (
    <section className="py-24 lg:py-32 bg-surface/50 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-sun rounded-full blur-3xl opacity-30" />

      <div className="container-soft relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-xs font-bold tracking-[0.3em] text-primary uppercase mb-4">
            آخر المستجدات
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold">أحدث <span className="text-gradient">الفعاليات</span> والإعلانات</h2>
        </motion.div>

        <div
          ref={viewportRef}
          dir="ltr"
          className="overflow-hidden"
        >
          <div ref={laneRef} className="flex flex-nowrap gap-6 pr-6 w-max">
            {tickerPosts.map((p, i) => (
              <article
                key={`${p.title}-${i}`}
                className="w-[84vw] sm:w-[520px] lg:w-[560px] xl:w-[620px] shrink-0"
                aria-hidden={i >= POSTS.length ? "true" : undefined}
              >
                <div className="group bg-card rounded-3xl overflow-hidden border border-border shadow-[0_8px_24px_-16px_hsl(var(--foreground)/0.22)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_28px_-18px_hsl(var(--foreground)/0.18)]">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={p.image}
                      alt={i >= POSTS.length ? "" : p.title}
                      width={1200}
                      height={800}
                      className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      onError={(e) => {
                        e.currentTarget.src = "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    <span className="absolute top-4 right-4 rounded-full bg-accent text-accent-foreground px-3 py-1 text-xs font-bold">
                      {p.tag}
                    </span>
                  </div>
                  <div className="p-7">
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
