import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 pb-16">
        <section className="container-soft max-w-4xl">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            Terms <span className="text-gradient">&amp;</span> Conditions
          </h1>
          <div className="space-y-5 text-muted-foreground leading-loose text-lg">
            <p>
              Copying, stealing, or reusing any part of this website&apos;s design system, layout, or
              branding is strictly prohibited.
            </p>
            <p>
              No one may use this website&apos;s content, including text, images, media, or ideas,
              without prior written permission.
            </p>
            <p>
              Reproducing or imitating this website&apos;s visual identity in full or in part is not
              permitted under any circumstances.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
