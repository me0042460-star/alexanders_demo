import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { POSTS, LEADERSHIP } from "@/data/site";
import { useInfiniteAutoScroll } from "@/hooks/useInfiniteAutoScroll";

export default function About() {
  const { viewportRef, laneRef } = useInfiniteAutoScroll();
  const tickerLeaders = [...LEADERSHIP, ...LEADERSHIP];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 pb-16">
        <section className="container-soft">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <span className="text-xs font-bold tracking-[0.3em] text-primary uppercase">من نحن</span>
            <h1 className="text-5xl lg:text-7xl font-bold mt-4 mb-6">
              نصنع <span className="text-gradient">المستقبل</span> معًا
            </h1>
            <p className="text-xl text-muted-foreground leading-loose">
              ALEXANDERS مجتمع تقني يجمع المُبدعين، المطوّرين، والمصممين تحت مظلة واحدة. نؤمن
              أن العقول العربية قادرة على صناعة فرق حقيقي، ونعمل كل يوم لنُمكّنها بالأدوات
              والفرص والمعرفة.
            </p>
          </motion.div>
        </section>

        <section className="container-soft mt-20">
          <div className="text-center mb-12">
            <span className="text-xs font-bold tracking-[0.3em] text-primary uppercase">القيادة</span>
            <h2 className="text-4xl lg:text-5xl font-bold mt-3">
              عقول <span className="text-gradient">تقود</span> الرؤية
            </h2>
          </div>

          <div ref={viewportRef} dir="ltr" className="overflow-hidden">
            <div ref={laneRef} className="flex flex-nowrap gap-6 pr-6 w-max">
              {tickerLeaders.map((l, i) => (
                <article
                  key={`${l.name}-${i}`}
                  className="w-[84vw] sm:w-[300px] lg:w-[320px] shrink-0"
                  aria-hidden={i >= LEADERSHIP.length ? "true" : undefined}
                >
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: (i % LEADERSHIP.length) * 0.06 }}
                    className="bg-card border border-border rounded-3xl p-7 text-center hover-lift h-full"
                  >
                    <div className="mx-auto mb-3 inline-flex rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-semibold text-primary">
                      {l.role}
                    </div>
                    <div className="mx-auto mb-5 h-24 w-24 rounded-full border-2 border-border/80 bg-muted/40 grid place-items-center shadow-soft">
                      <span className="text-3xl font-bold text-muted-foreground/80 font-display">{l.initial}</span>
                    </div>
                    <h3 className="font-bold text-lg">{l.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">مكان الصورة سيظهر هنا لاحقًا</p>
                  </motion.div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="container-soft mt-24">
          <div className="text-center mb-10">
            <span className="text-xs font-bold tracking-[0.3em] text-primary uppercase">أنشطتنا</span>
            <h2 className="text-4xl lg:text-5xl font-bold mt-3">
              نبني <span className="text-gradient">المستقبل</span> معًا
            </h2>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {POSTS.map((p, i) => (
              <motion.article
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-card rounded-3xl overflow-hidden shadow-soft border border-border hover-lift"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={p.image} alt={p.title} loading="lazy" className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <span className="text-xs font-bold text-primary">{p.tag}</span>
                  <h3 className="text-xl font-bold mt-2 mb-3">{p.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
