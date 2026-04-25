import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { COMMITTEES } from "@/data/site";

export default function CommitteeDetail() {
  const { slug } = useParams();
  const committee = COMMITTEES.find(c => c.slug === slug);

  if (!committee) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container-soft pt-40 text-center">
          <h1 className="text-4xl font-bold">اللجنة غير موجودة</h1>
          <Link to="/" className="text-primary mt-4 inline-block">العودة للرئيسية</Link>
        </div>
      </div>
    );
  }

  const Icon = (Icons as any)[committee.icon] || Icons.Sparkles;
  const committeeContent: Record<string, { mission: string; focus: string[]; visuals: string[] }> = {
    "media-comm": {
      mission: "نصنع الحضور الإعلامي للمجتمع عبر تغطيات دقيقة، محتوى مؤثر، ورسائل تعكس هويتنا.",
      focus: ["تغطية الفعاليات", "كتابة المحتوى", "إدارة المنصات", "التوثيق البصري"],
      visuals: ["📰 نشرات إعلامية", "📸 توثيق احترافي", "📢 حملات ترويجية"],
    },
    pr: {
      mission: "نبني علاقات قوية مع الجهات الطلابية والشركاء لدعم أنشطة المجتمع وتوسيع أثره.",
      focus: ["شراكات استراتيجية", "التواصل المؤسسي", "رعاية الفعاليات", "إدارة العلاقات"],
      visuals: ["🤝 اتفاقيات تعاون", "🏛️ تواصل رسمي", "🌐 شبكة شركاء"],
    },
    programming: {
      mission: "نحوّل الأفكار إلى منتجات رقمية عبر فرق تطوير تبني حلولًا عملية للمجتمع.",
      focus: ["تطوير ويب", "بناء أدوات داخلية", "مراجعة أكواد", "اختبار ونشر"],
      visuals: ["💻 تطبيقات عملية", "⚙️ أنظمة تقنية", "🚀 نماذج أولية"],
    },
    "media-prod": {
      mission: "نترجم هوية المجتمع بصريًا من خلال فيديوهات وتصاميم ومحتوى إبداعي متكامل.",
      focus: ["مونتاج الفيديو", "تصميم الهوية", "موشن جرافيك", "إخراج المحتوى"],
      visuals: ["🎬 فيديوهات إبداعية", "🎨 تصاميم بصرية", "✨ محتوى موشن"],
    },
    events: {
      mission: "نخطط وننفذ فعاليات عالية الجودة تصنع تجربة مميزة لكل عضو وزائر.",
      focus: ["تخطيط الفعاليات", "إدارة اللوجستيات", "تنظيم الفرق", "تجربة الحضور"],
      visuals: ["📍 إدارة الحدث", "🎉 تجارب تفاعلية", "🗓️ تنفيذ منظم"],
    },
    hr: {
      mission: "نبني بيئة صحية وداعمة للأعضاء عبر المتابعة، التطوير، ورعاية روح الفريق.",
      focus: ["استقبال الأعضاء", "متابعة الأداء", "حل المشكلات", "تطوير المهارات"],
      visuals: ["👥 متابعة الأفراد", "📈 نمو مهني", "💬 دعم مستمر"],
    },
  };
  const currentContent = committeeContent[committee.slug];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 pb-16">
        <section className="container-soft">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative rounded-[2rem] border border-border bg-card/70 p-8 lg:p-10 lg:pl-[18.5rem] shadow-soft"
          >
            <div className="mb-5 flex items-center gap-5 sm:gap-7 lg:absolute lg:left-8 lg:top-10">
              {[
                { title: "Committee President", profile: committee.president },
                { title: "Vice President", profile: committee.vicePresident },
              ].map(({ title, profile }) => (
                <div key={title} className="text-center">
                  <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border-2 border-primary/40 bg-background/70 shadow-soft">
                    <img src={profile.image} alt={profile.name} className="h-24 w-24 rounded-full object-cover" />
                  </div>
                  <p className="mt-2 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{title}</p>
                  <p className="text-sm font-bold">{profile.name}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-start gap-6">
              <div className="h-20 w-20 rounded-3xl bg-gradient-primary grid place-items-center shadow-glow flex-shrink-0">
                <Icon className="h-10 w-10 text-primary-foreground" />
              </div>
              <div className="flex-1">
                <span className="text-xs font-bold tracking-[0.3em] text-primary uppercase">لجنة</span>
                <h1 className="text-4xl lg:text-6xl font-bold mt-2">{committee.name}</h1>
                <p className="text-lg text-muted-foreground mt-3 max-w-3xl leading-relaxed">{committee.desc}</p>
                <p className="text-base text-foreground/80 mt-4 leading-loose">{currentContent?.mission}</p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mt-8">
              {currentContent?.visuals.map((item) => (
                <div key={item} className="rounded-2xl border border-border/70 bg-background/40 px-5 py-4 font-semibold">
                  {item}
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-6 mt-10">
            <div className="bg-card border border-border rounded-3xl p-8 shadow-soft">
              <h2 className="text-2xl font-bold mb-5 flex items-center gap-3">
                <Icons.Target className="h-6 w-6 text-primary" /> نطاق العمل
              </h2>
              <ul className="space-y-3">
                {currentContent?.focus.map((item) => (
                  <li key={item} className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted transition-colors">
                    <div className="h-2 w-2 rounded-full bg-gradient-primary" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-card border border-border rounded-3xl p-8 shadow-soft">
              <h2 className="text-2xl font-bold mb-5 flex items-center gap-3">
                <Icons.Image className="h-6 w-6 text-primary" /> الهوية البصرية للجنة
              </h2>
              <div className="rounded-2xl p-6" style={{ background: `linear-gradient(135deg, ${committee.color}22, transparent)` }}>
                <div className="flex items-center gap-3 mb-4">
                  <Icon className="h-6 w-6" style={{ color: committee.color }} />
                  <p className="font-bold">{committee.name}</p>
                </div>
                <p className="text-muted-foreground leading-loose">
                  تصميم الصفحة يعكس شخصية اللجنة من خلال أيقونة واضحة، وصف مركز، وعناصر مرئية مرتبطة بدورها داخل المجتمع.
                </p>
              </div>
            </div>
          </div>

          <Link to="/#committees" className="mt-10 inline-flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all">
            <Icons.ArrowLeft className="h-4 w-4" /> العودة لكل اللجان
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
