import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import AboutPreview from "@/components/sections/AboutPreview";
import PostsCarousel from "@/components/sections/PostsCarousel";
import Committees from "@/components/sections/Committees";
import Services from "@/components/sections/Services";
import JoinUs from "@/components/sections/JoinUs";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <AboutPreview />
        <PostsCarousel />
        <Committees />
        <Services />
        <JoinUs />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
