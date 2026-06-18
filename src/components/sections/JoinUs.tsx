import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Sparkles } from "lucide-react";

export default function JoinUs() {
  return (
    <section id="join" className="scroll-mt-28 pt-20 pb-10 lg:pt-24 lg:pb-8">
      <div className="container-soft">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[2.5rem] bg-gradient-primary p-10 sm:p-16 lg:p-20 text-center shadow-elegant"
        >
          {/* decorations */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-accent/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "40px 40px"
          }} />

          <div className="relative">
            <Sparkles className="h-10 w-10 text-accent mx-auto mb-6" />
            <h2 className="text-4xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
              يلا انضم لـ <span className="text-accent">العيلة</span>
            </h2>
            <p className="text-lg text-primary-foreground/80 max-w-xl mx-auto mb-10">
              لو بتحب التطوع، الفعاليات، والذكريات الحلوة — مكانك معانا. سجّل دلوقتي وابدأ رحلتك.
            </p>
            <Button
              asChild
              size="lg"
              className="rounded-full bg-card text-foreground hover:bg-card/90 shadow-elegant h-14 px-10 text-base font-bold"
            >
              <Link to="/recruitment">
                انضم إلينا الآن
                <ArrowLeft className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
