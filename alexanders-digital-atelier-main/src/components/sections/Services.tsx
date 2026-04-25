import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { SERVICES } from "@/data/site";

export default function Services() {
  return (
    <section className="py-24 lg:py-32 bg-surface/50">
      <div className="container-soft">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-block text-xs font-bold tracking-[0.3em] text-primary uppercase mb-4">
            ما نقدّمه
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold">What We <span className="text-gradient">Offer</span></h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {SERVICES.map((s, i) => {
            const Icon = (Icons as any)[s.icon] || Icons.Sparkles;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group relative bg-card border border-border rounded-3xl p-8 hover-lift overflow-hidden"
              >
                <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-gradient-primary opacity-0 group-hover:opacity-10 blur-2xl transition-opacity duration-700" />
                <div className="relative">
                  <div className="inline-grid place-items-center h-14 w-14 rounded-2xl bg-accent/20 text-accent-foreground mb-6 group-hover:bg-accent transition-colors">
                    <Icon className="h-7 w-7 text-primary group-hover:text-accent-foreground transition-colors" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{s.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
