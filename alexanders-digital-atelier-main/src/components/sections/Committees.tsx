import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { Link } from "react-router-dom";
import * as Icons from "lucide-react";
import { useState, useRef, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { COMMITTEES } from "@/data/site";

/* ─── 3D Tilt Card ─── */
function CommitteeCard({
  committee,
  index,
}: {
  committee: (typeof COMMITTEES)[0];
  index: number;
}) {
  const Icon = (Icons as any)[committee.icon] || Icons.Sparkles;
  const cardRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 300, damping: 30 });
  const glareX = useTransform(x, [-0.5, 0.5], [0, 100]);
  const glareY = useTransform(y, [-0.5, 0.5], [0, 100]);

  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(relX);
    y.set(relY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="committees-card-wrapper"
      style={{ perspective: 800 }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="committees-card"
      >
        <Link to={`/committees/${committee.slug}`} className="committees-card-inner">
          {/* Animated glare overlay */}
          <motion.div
            className="committees-card-glare"
            style={{
              background: useTransform(
                [glareX, glareY],
                ([gx, gy]) =>
                  `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.15) 0%, transparent 60%)`
              ),
              opacity: isHovered ? 1 : 0,
            }}
          />

          {/* Background glow blob */}
          <div
            className="committees-card-blob"
            style={{ backgroundColor: committee.color + "18" }}
          />

          {/* Colored accent line at top */}
          <div
            className="committees-card-accent"
            style={{ background: `linear-gradient(90deg, ${committee.color}, ${committee.color}88)` }}
          />

          {/* Content */}
          <div className="committees-card-content">
            {/* Icon container */}
            <div className="committees-icon-wrap">
              <div
                className="committees-icon-bg"
                style={{ background: `linear-gradient(135deg, ${committee.color}, ${committee.color}CC)` }}
              >
                <Icon className="committees-icon" />
              </div>
              {/* Floating ring */}
              <div
                className="committees-icon-ring"
                style={{ borderColor: committee.color + "40" }}
              />
            </div>

            {/* Number badge */}
            <span className="committees-number" style={{ color: committee.color + "25" }}>
              {String(index + 1).padStart(2, "0")}
            </span>

            {/* Text */}
            <h3 className="committees-name">{committee.name}</h3>
            <p className="committees-desc">{committee.desc}</p>

            {/* CTA */}
            <div className="committees-cta" style={{ color: committee.color }}>
              <span>اعرف المزيد</span>
              <Icons.ArrowLeft className="committees-cta-arrow" />
            </div>
          </div>
        </Link>
      </motion.div>
    </motion.div>
  );
}

/* ─── Main Section ─── */
export default function Committees() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollStart, setScrollStart] = useState(0);

  const updateScroll = useCallback(() => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 5);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 5);
    setScrollProgress(scrollLeft / (scrollWidth - clientWidth));
  }, []);

  useEffect(() => {
    updateScroll();
    const el = scrollRef.current;
    el?.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    return () => {
      el?.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, [updateScroll]);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -360 : 360,
      behavior: "smooth",
    });
  };

  /* Drag to scroll */
  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    setStartX(e.clientX);
    setScrollStart(scrollRef.current?.scrollLeft ?? 0);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !scrollRef.current) return;
    const diff = e.clientX - startX;
    scrollRef.current.scrollLeft = scrollStart - diff;
  };

  const handlePointerUp = () => setIsDragging(false);

  return (
    <section id="committees" className="committees-section">
      {/* Background decorations */}
      <div className="committees-bg-decor">
        <div className="committees-bg-circle committees-bg-circle--1" />
        <div className="committees-bg-circle committees-bg-circle--2" />
        <div className="committees-bg-grid" />
      </div>

      <div className="container-soft" style={{ position: "relative", zIndex: 1 }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="committees-header"
        >
          <div className="committees-badge">
            <Icons.Layers className="committees-badge-icon" />
            <span>اللجان</span>
          </div>
          <h2 className="committees-title">
            ست <span className="text-gradient">لجان</span>، عائلة واحدة
          </h2>
          <p className="committees-subtitle">
            كل لجنة فيها ناس بتحب اللي بتعمله — اختار اللجنة اللي تناسب شغفك وانضم لفريق يحتضنك.
          </p>
        </motion.div>

        {/* Scroll Controls */}
        <div className="committees-controls">
          <div className="committees-progress-track">
            <motion.div
              className="committees-progress-fill"
              style={{ width: `${Math.max(20, scrollProgress * 100)}%` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          </div>
          <div className="committees-nav-buttons">
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className="committees-nav-btn"
              aria-label="scroll right"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className="committees-nav-btn"
              aria-label="scroll left"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Cards carousel */}
        <div className="committees-carousel-area">
          {/* Fade edges */}
          {canScrollLeft && <div className="committees-fade committees-fade--right" />}
          {canScrollRight && <div className="committees-fade committees-fade--left" />}

          <div
            ref={scrollRef}
            className={`committees-scroll ${isDragging ? "committees-scroll--dragging" : ""}`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            {COMMITTEES.map((c, i) => (
              <CommitteeCard key={c.slug} committee={c} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
