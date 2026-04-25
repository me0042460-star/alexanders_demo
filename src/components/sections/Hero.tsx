import { motion } from "framer-motion";
import { ArrowLeft, Sparkles, HeartHandshake } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-statue.webp";
import pop1Img from "@/assets/pop1.jpg";
import pop2Img from "@/assets/pop 2.jpg";

const FLOATERS = ["🎉", "✨", "🎨", "💙", "🌟", "🎈"];

/** Same outer frame for both logo bubbles (image scales inside) */
const HERO_LOGO_FRAME = { w: 200, h: 80 } as const;

/** Shared metrics so outline + gradient buttons align (border-2 on both) */
const heroCtaShell =
  "h-14 min-h-14 min-w-[13.5rem] justify-center rounded-full border-2 px-10 text-lg font-semibold leading-snug";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden bg-gradient-hero">
      {/* Sun glow */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-gradient-sun rounded-full blur-3xl opacity-60 animate-float" />
      <div className="absolute bottom-10 right-10 w-72 h-72 rounded-full blur-3xl opacity-40"
        style={{ background: "radial-gradient(circle, hsl(var(--primary-glow)/0.5), transparent 70%)" }} />

      {/* Floating festive emojis */}
      {FLOATERS.map((e, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="absolute text-2xl sm:text-3xl select-none pointer-events-none opacity-70"
          style={{
            top: `${10 + (i * 13) % 75}%`,
            left: `${(i * 17 + 5) % 92}%`,
          }}
          animate={{ y: [0, -18, 0], rotate: [0, 8, -8, 0] }}
          transition={{ duration: 6 + i, repeat: Infinity, delay: i * 0.4, ease: "easeInOut" }}
        >
          {e}
        </motion.span>
      ))}

      <div className="container-soft relative grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-right order-2 lg:order-1"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 backdrop-blur px-4 py-1.5 text-xs font-semibold mb-6 shadow-soft">
            <HeartHandshake className="h-3.5 w-3.5 text-accent" />
            <span>كوميونيتي طلابي تطوعي • Est. 2024</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-[1.1] mb-6">
            مرحباً بكم في{" "}
            <span className="text-gradient">ALEXANDERS</span>
          </h1>

          {/* Bubble images */}
          <div className="flex w-full flex-wrap gap-4 pt-4 mb-8 justify-start">
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                className="shrink-0 flex items-center justify-center rounded-2xl overflow-hidden backdrop-blur-sm bg-white/10 border border-white/20 shadow-soft p-2"
                style={{ width: HERO_LOGO_FRAME.w, height: HERO_LOGO_FRAME.h }}
              >
                <img
                  src={pop1Img}
                  alt="جامعة الإسكندرية"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.7, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                className="shrink-0 flex items-center justify-center rounded-2xl overflow-hidden backdrop-blur-sm bg-white/10 border border-white/20 shadow-soft p-2"
                style={{ width: HERO_LOGO_FRAME.w, height: HERO_LOGO_FRAME.h }}
              >
                <img
                  src={pop2Img}
                  alt="إدارة الأسر الجامعية"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </motion.div>
          </div>

          <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed mb-10">
            كوميونيتي طلابي مليء بالطاقة والبهجة، نُنظّم أنشطة تطوعية، فعاليات،
            ورحلات تجمعنا وتترك أثرًا جميلًا في كل من حولنا. مكانك معنا 💙
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-4">
            <Button
              asChild
              size="lg"
              className={`${heroCtaShell} border-transparent bg-gradient-primary text-primary-foreground shadow-elegant hover:opacity-90 [&_svg]:size-5`}
            >
              <Link to="/about">
                تعرّف علينا
                <ArrowLeft className="size-5 shrink-0" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className={`${heroCtaShell} border-input bg-card/95 text-foreground backdrop-blur-sm hover:bg-accent/90`}
            >
              <a href="#join">انضم إلينا</a>
            </Button>
          </div>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-1 lg:order-2"
        >
          <div className="relative aspect-[3/4] max-w-lg mx-auto lg:ml-auto lg:mr-30">
            <div className="relative h-full w-full">
              <img
                src={heroImg}
                alt="ALEXANDERS - تمثال كلاسيكي يحمل روح التكنولوجيا"
                className="h-full w-full object-contain drop-shadow-2xl"
                width={1080}
                height={1700}
              />
            </div>

            {/* floating chips */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="absolute -bottom-4 -left-4 glass rounded-2xl p-4 shadow-soft hidden sm:block"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-accent grid place-items-center">
                  <Sparkles className="h-5 w-5 text-accent-foreground" />
                </div>
                <div>
                  <div className="text-sm font-bold">إبداع بلا حدود</div>
                  <div className="text-xs text-muted-foreground">فن × تكنولوجيا</div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
