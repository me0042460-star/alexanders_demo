import { motion } from "framer-motion";
import { Github, Instagram, Linkedin, Mail, Youtube } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import minaImg from "@/assets/MINA.png";

const SKILLS = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "TypeScript",
  "Python",
  "SQL",
  "Data Analysis",
  "Data Processing",
];

const EMAIL = "mina.emad.20x@gmail.com";
const WHATSAPP = "+201277298422";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 pb-16">
        <section className="container-soft">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="rounded-[2rem] border border-border/70 bg-card/70 p-6 shadow-soft backdrop-blur-sm lg:p-8"
          >
            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.9fr] lg:items-center">
              <div>
                <span className="inline-flex rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-xs font-bold tracking-[0.22em] text-primary uppercase">
                  المصمم
                </span>
                <h1 className="mt-5 text-5xl font-bold lg:text-7xl">
                  Mina <span className="text-gradient">Emad</span>
                </h1>
                <p className="mt-3 text-xl font-display text-muted-foreground">
                  Data Engineer & Front-End Developer
                </p>
                <p className="mt-5 max-w-2xl text-lg leading-loose text-muted-foreground">
                  مصمم ومطوّر واجهات شغوف بصناعة تجارب رقمية أنيقة وعميقة الأثر.
                  أُؤمن أن التفاصيل تصنع الفرق، وأن الكود الجميل يبدأ من فكرة جميلة.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  {[
                    { Icon: Mail, href: `mailto:${EMAIL}`, label: EMAIL },
                    { Icon: Github, href: "https://github.com/mina-ui1", label: "GitHub" },
                    { Icon: Linkedin, href: "https://www.linkedin.com/in/mina-emad-021079251", label: "LinkedIn" },
                    { Icon: Instagram, href: "https://www.instagram.com/mina._emad1/", label: "Instagram" },
,
                  ].map(({ Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      className="group inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-3 text-sm font-semibold hover:border-primary hover:bg-primary/5 transition-all"
                    >
                      <Icon className="h-4 w-4 text-primary shrink-0" />
                      <span>{label}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="mx-auto w-full max-w-[22rem] lg:max-w-[24rem]">
                <div className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-background p-3 shadow-elegant">
                  <img
                    src={minaImg}
                    alt="Mina Emad"
                    className="h-[22rem] w-full rounded-[1.4rem] object-cover object-top lg:h-[24rem]"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          <div className="mt-10 grid gap-6 lg:mt-12 lg:grid-cols-2 lg:items-stretch">
            <motion.a
              href="https://www.youtube.com/@mina_emad5244"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -5, scale: 1.01 }}
              transition={{ duration: 0.25 }}
              className="group block overflow-hidden rounded-[1.7rem] border border-red-300/40 bg-[#d91010] p-0 text-white shadow-elegant"
            >
              <div className="border-b border-white/20 bg-gradient-to-r from-black/20 to-transparent px-6 py-5">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/80">Official Channel</p>
                <h3 className="mt-2 text-2xl font-black">تابع قناة Mina Emad</h3>
              </div>
              <div className="flex items-center justify-between gap-4 px-6 py-6">
                <div>
                  <p className="text-sm text-white/85">شروحات عملية في البرمجة، تطوير الواجهات، وهندسة البيانات.</p>
                  <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-[#d91010] transition-transform group-hover:translate-y-[-1px]">
                    <Youtube className="h-4 w-4" /> Subscribe Now
                  </span>
                </div>
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/20 backdrop-blur">
                  <Youtube className="h-8 w-8" />
                </span>
              </div>
            </motion.a>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl border border-border bg-card p-6 lg:p-8"
            >
              <h2 className="text-3xl font-bold mb-8">المهارات</h2>
              <div className="flex flex-wrap gap-3">
                {SKILLS.map(s => (
                  <span
                    key={s}
                    className="rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold hover:border-primary hover:text-primary transition-colors hover-lift"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-14 bg-gradient-primary rounded-[2rem] p-10 lg:p-14 text-center shadow-elegant relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-20" style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "32px 32px"
            }} />
            <div className="relative">
              <h2 className="text-3xl lg:text-4xl font-bold text-primary-foreground mb-4">
                لديك مشروع في بالك؟
              </h2>
              <p className="text-primary-foreground/80 mb-6">دعنا نتحدث ونصنع شيئًا استثنائيًا معًا.</p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex items-center gap-2 rounded-full bg-card text-foreground font-bold px-8 py-4 hover:scale-105 transition-transform"
                >
                  <Mail className="h-4 w-4" /> Email
                </a>
                <a
                  href={`https://wa.me/${WHATSAPP.replace("+", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-card text-foreground font-bold px-8 py-4 hover:scale-105 transition-transform"
                >
                  <SiWhatsapp className="h-4 w-4" /> WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
