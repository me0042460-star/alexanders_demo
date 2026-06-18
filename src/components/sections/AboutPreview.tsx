import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, Users, Calendar, Heart, Star } from "lucide-react";
import { useRef, useEffect, useState } from "react";
import mainImg from "@/assets/MAIN.jpg";

/* ─── Animated counter ─── */
function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const step = Math.max(1, Math.ceil(target / 60));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 25);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return <span ref={ref}>{isInView ? `${count}${suffix}` : `0${suffix}`}</span>;
}

/* ─── Stats data ─── */
const STATS = [
  { icon: Users, value: 500, suffix: "+", label: "عضو متطوع" },
  { icon: Calendar, value: 30, suffix: "+", label: "نشاط وفعالية" },
  { icon: Heart, value: 7, suffix: "", label: "لجان طلابية" },
  { icon: Star, value: 3, suffix: "+", label: "سنوات من العطاء" },
];

/* ─── Stagger helpers ─── */
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function AboutPreview() {
  return (
    <section
      id="about"
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ background: "var(--gradient-hero)" }}
    >
      {/* ─── Decorative blurs ─── */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[120px] opacity-30"
        style={{ background: "hsl(var(--primary) / 0.35)" }} />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full blur-[100px] opacity-25"
        style={{ background: "hsl(var(--accent) / 0.4)" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full blur-[140px] opacity-10"
        style={{ background: "hsl(var(--primary-glow) / 0.3)" }} />

      <div className="container-soft relative">
        {/* ─── Main grid: image + content ─── */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ── Image Side ── */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative">
              {/* Main image */}
              <div className="relative rounded-3xl overflow-hidden shadow-elegant group">
                <img
                  src={mainImg}
                  alt="عائلة ALEXANDERS الطلابية"
                  className="w-full h-[350px] sm:h-[420px] lg:h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              </div>

              {/* Floating card - bottom right */}
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="absolute -bottom-6 -right-4 sm:right-4 glass rounded-2xl px-6 py-4 shadow-elegant"
              >
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-xl bg-gradient-primary grid place-items-center shadow-soft">
                    <Heart className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold">بنبني ذكريات</div>
                    <div className="text-xs text-muted-foreground">صداقات × أثر إيجابي</div>
                  </div>
                </div>
              </motion.div>

              {/* Floating card - top left */}
              <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="absolute -top-4 -left-4 sm:left-4 glass rounded-2xl px-5 py-3 shadow-elegant hidden sm:block"
              >
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-lg bg-primary/10 grid place-items-center">
                    <Heart className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <div className="text-xs font-bold">Est. 2024</div>
                    <div className="text-[10px] text-muted-foreground">كوميونيتي تطوعي</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* ── Text Content Side ── */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="order-1 lg:order-2 text-right"
          >
            <motion.span
              variants={itemVariants}
              className="inline-block text-xs font-bold tracking-[0.3em] text-primary uppercase mb-4"
            >
              من نحن
            </motion.span>

            <motion.h2
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
            >
              عائلة <span className="text-gradient">طلابية</span>
              <br />
              بقلب واحد
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-lg lg:text-xl text-muted-foreground leading-loose mb-8 max-w-xl mr-0 ml-auto lg:ml-0"
            >
              ALEXANDERS كوميونيتي طلابي تطوعي بنبني فيه ذكريات، صداقات، وأثر إيجابي.
              بنشتغل سوا في حملات إنسانية، فعاليات، ورحلات بنطلع منها أحلى ناس وأقوى فريق.
              مكانك معانا، وصوتك بيفرق
            </motion.p>

            {/* ── Stats Grid ── */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10"
            >
              {STATS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="group relative bg-card/60 backdrop-blur-sm border border-border/50 rounded-2xl p-4 text-center hover:border-primary/30 hover:shadow-soft transition-all duration-400"
                  >
                    <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-[0.04] rounded-2xl transition-opacity duration-500" />
                    <Icon className="h-5 w-5 text-primary mx-auto mb-2 group-hover:scale-110 transition-transform" />
                    <div className="text-2xl sm:text-3xl font-bold text-gradient mb-1">
                      <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-[11px] sm:text-xs text-muted-foreground font-medium">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </motion.div>

            {/* ── CTA ── */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4">
              <Link
                to="/about"
                className="group inline-flex items-center gap-3 h-14 px-8 rounded-full bg-gradient-primary text-primary-foreground font-bold text-lg shadow-elegant hover:opacity-90 transition-all"
              >
                اكتشف رحلتنا الكاملة
                <ArrowLeft className="h-5 w-5 transition-transform group-hover:translate-x-[-4px]" />
              </Link>

              <Link
                to="/story"
                className="group inline-flex items-center gap-2 h-14 px-8 rounded-full border-2 border-border bg-card/80 backdrop-blur-sm font-bold text-base hover:border-primary/40 hover:shadow-soft transition-all"
              >
                قصتنا
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:translate-x-[-4px]" />
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* ── Bottom wave divider ── */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 wave-divider mx-auto w-40"
        />
      </div>
    </section>
  );
}
