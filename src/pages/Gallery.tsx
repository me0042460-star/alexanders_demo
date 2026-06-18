import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Gallery() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 pb-16">
        <section className="container-soft mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <span className="text-xs font-bold tracking-[0.3em] text-primary uppercase">معرض</span>
            <h1 className="text-5xl lg:text-7xl font-bold mt-4 mb-6">
              أعمال <span className="text-gradient">مبدعينا</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-loose">
              استكشف مجموعة متنوعة من الأعمال الإبداعية لأعضاء مجتمع ALEXANDERS — من التصاميم الفنية إلى المشاريع
              البرمجية والفيديوهات الملهمة.
            </p>
          </motion.div>
        </section>

        <section className="container-soft flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-lg"
          >
            <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-soft hover-lift">
              <div className="aspect-[4/3] bg-muted/40 grid place-items-center p-10">
                <p className="text-center text-xl lg:text-2xl font-bold text-muted-foreground leading-relaxed">
                  سيظهر هنا ما يقدمه فنانو ألكساندرز قريبًا
                </p>
              </div>
            </div>
          </motion.div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
