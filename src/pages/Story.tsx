import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { POSTS } from "@/data/site";
import str1 from "@/assets/STR1.png";
import str2 from "@/assets/STR2.png";
import str3 from "@/assets/STR3.png";
import str4 from "@/assets/STR4.png";
import str5 from "@/assets/STR5.jpg";

const STORY_CARDS = [
  {
    image: str1,
    name: "البداية",
    description: "انطلاقة صغيرة بفكرة كبيرة: نجمع الشغوفين في مساحة واحدة يتعلمون فيها ويكبرون معًا.",
  },
  {
    image: str3,
    name: "أول لقاء",
    description: "من أول تجمع بدأنا بناء روح الفريق، وحولنا الحماس إلى خطوات منظمة على أرض الواقع.",
  },
  {
    image: str4,
    name: "مرحلة النمو",
    description: "توسعت الأنشطة وتنوعت المسارات، وأصبح لكل عضو مساحة واضحة للتأثير والمساهمة.",
  },
  {
    image: POSTS[4]?.image,
    name: "اليوم والرؤية",
    description: "نستمر اليوم بثقة أكبر لنصنع مجتمعًا ملهمًا يخرج نماذج تقود مستقبلًا أفضل.",
  },
  {
    image: str5,
    name: "إنجازات على الأرض",
    description: "حولنا الأفكار إلى مبادرات حقيقية أثرت في الطلاب والمجتمع عبر أنشطة متنوعة ومستدامة.",
  },
  {
    image: POSTS[3]?.image,
    name: "أثر ممتد",
    description: "كل فعالية كانت خطوة جديدة لبناء أثر أعمق، يخلق فرصًا للتعلم والتطوع والقيادة.",
  },
  {
    image: str2,
    name: "المستقبل يبدأ الآن",
    description: "رحلتنا القادمة تركز على توسيع المجتمع، دعم المواهب، وصناعة تجارب أقوى لكل عضو جديد.",
  },
];

export default function Story() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 pb-16">
        <section className="container-soft text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="mx-auto max-w-5xl">
              <span className="text-xs font-bold tracking-[0.3em] text-primary uppercase">قصتنا</span>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mt-4 mb-6">
                قصة <span className="text-gradient">اليكساندرز</span>
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground leading-loose mx-auto max-w-3xl">
                من فكرة في عقل، إلى مجتمع يُغيّر مسار الجيل القادم. هذه رحلتنا.
              </p>
            </div>
          </motion.div>
        </section>

        <section className="container-soft mt-20 lg:mt-24">
          <div className="mx-auto max-w-7xl relative">
            <div className="absolute top-0 bottom-0 right-6 w-px bg-gradient-to-b from-primary via-primary/40 to-transparent lg:right-1/2 lg:translate-x-1/2" />

            <div className="space-y-10 lg:space-y-14">
              {STORY_CARDS.map((card, index) => (
                <motion.article
                  key={card.name}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.55, delay: index * 0.08 }}
                  className="relative pr-16 lg:pr-0 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-10"
                >
                  <div
                    className={`hidden lg:block lg:max-w-md ${
                      index % 2 === 0 ? "lg:order-3 lg:pr-4" : "lg:order-1 lg:pl-4 lg:text-left"
                    }`}
                  >
                    <div className="rounded-2xl border border-border/70 bg-card/60 p-5 backdrop-blur-sm">
                      <p className="text-sm leading-7 text-muted-foreground">{card.description}</p>
                    </div>
                  </div>

                  <div className="absolute right-0 top-8 h-4 w-4 rounded-full bg-primary shadow-glow lg:static lg:order-2 lg:h-5 lg:w-5" />

                  <div
                    className={`group overflow-hidden rounded-3xl border border-border bg-card shadow-soft lg:max-w-2xl ${
                      index % 2 === 0 ? "lg:order-1 lg:ml-auto" : "lg:order-3"
                    }`}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      {card.image ? (
                        <img
                          src={card.image}
                          alt={card.name}
                          width={900}
                          height={1100}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className="h-full w-full bg-muted" />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
                      <h3 className="absolute bottom-5 right-5 left-5 text-2xl font-bold text-white">
                        {card.name}
                      </h3>
                      <p className="absolute inset-x-5 bottom-16 text-sm leading-7 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 lg:hidden">
                        {card.description}
                      </p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
