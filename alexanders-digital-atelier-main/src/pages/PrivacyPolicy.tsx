import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 pb-16">
        <section className="container-soft max-w-4xl">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-gradient">Privacy</span> Policy
          </h1>
          <div className="space-y-5 text-muted-foreground leading-loose text-lg">
            <p>
              This website and all of its design elements are protected. Copying or stealing any part
              of the website design is strictly prohibited.
            </p>
            <p>
              Using any content from this website, including images, text, concepts, or ideas, without
              explicit permission is not allowed.
            </p>
            <p>
              Reproducing, cloning, or imitating this website&apos;s visual identity, structure, or
              styling is forbidden.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
