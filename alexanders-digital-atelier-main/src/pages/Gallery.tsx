import React, { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface GalleryItem {
  id: string;
  name: string;
  title: string;
  image: string;
  category: string;
}

// Sample gallery items - can be updated with real data
const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "1",
    name: "سارة فؤاد",
    title: "تصميم الهوية البصرية",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=500&fit=crop",
    category: "تصميم",
  },
  {
    id: "2",
    name: "كريم عماد",
    title: "فيديو توعوي",
    image: "https://images.unsplash.com/photo-1533928298208-27ff66555d0d?w=500&h=500&fit=crop",
    category: "فيديو",
  },
  {
    id: "3",
    name: "ليلى حسن",
    title: "لوحات فنية",
    image: "https://images.unsplash.com/photo-1549887534-7606dbf30615?w=500&h=500&fit=crop",
    category: "فن",
  },
  {
    id: "4",
    name: "محمود علي",
    title: "تطبيق جوال",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=500&fit=crop",
    category: "تطوير",
  },
  {
    id: "5",
    name: "نور الدين",
    title: "صور الفعاليات",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=500&fit=crop",
    category: "تصوير",
  },
  {
    id: "6",
    name: "زيد محمد",
    title: "مشروع برمجي",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=500&fit=crop",
    category: "تطوير",
  },
  {
    id: "7",
    name: "رنا أحمد",
    title: "تصميم الملصقات",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=500&fit=crop",
    category: "تصميم",
  },
  {
    id: "8",
    name: "عمر حسن",
    title: "محتوى تعليمي",
    image: "https://images.unsplash.com/photo-1533928298208-27ff66555d0d?w=500&h=500&fit=crop",
    category: "فيديو",
  },
];

const CATEGORIES = ["الكل", "تصميم", "تطوير", "فيديو", "تصوير", "فن"];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("الكل");

  const filteredItems =
    selectedCategory === "الكل"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 pb-16">
        {/* Hero Section */}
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

        {/* Category Filter */}
        <section className="container-soft mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-3"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-2 rounded-full font-semibold text-sm transition-all ${
                  selectedCategory === cat
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "bg-card border border-border text-foreground hover:border-primary hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </section>

        {/* Gallery Grid */}
        <section className="container-soft">
          <motion.div
            layout
            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filteredItems.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 8) * 0.05 }}
                layout
                className="group relative bg-card border border-border rounded-3xl overflow-hidden hover-lift"
              >
                {/* Image */}
                <div className="aspect-square overflow-hidden bg-muted">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Content */}
                <div className="p-5">
                  <span className="inline-block text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                  <h3 className="text-lg font-bold mt-3 mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.name}</p>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
              </motion.div>
            ))}
          </motion.div>

          {filteredItems.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-muted-foreground text-lg">
                لا توجد أعمال في هذه الفئة حالياً
              </p>
            </motion.div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
