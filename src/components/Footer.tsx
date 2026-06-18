import { Link } from "react-router-dom";
import { Facebook, Youtube, Linkedin, ArrowUpLeft } from "lucide-react";
import { SiTiktok } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="relative mt-8 border-t border-border bg-surface/50">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-primary" />
      <div className="container-soft py-12">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-11 w-11 rounded-xl bg-gradient-primary grid place-items-center shadow-glow">
                <img src="/favicon.webp" alt="Alexanders icon" className="h-8 w-8 rounded-md object-cover" />
              </div>
              <span className="font-display text-2xl font-bold">ALEXANDERS</span>
            </div>
            <p className="text-muted-foreground max-w-md leading-relaxed">
              مجتمع تقني يجمع بين روح الفن الكلاسيكي والإبداع التكنولوجي. نُلهم، نُعلِّم، ونبني الجيل القادم من المبدعين.
            </p>

            <div className="flex gap-3 mt-6">
              {[
                { Icon: Youtube, href: "https://www.youtube.com/@alexandersgroup" },
                { Icon: Linkedin, href: "https://www.linkedin.com/company/alexanders-group/posts/" },
                { Icon: Facebook, href: "https://www.facebook.com/profile.php?id=61573564592001"},
                { Icon: SiTiktok, href: "https://www.tiktok.com/@alexanders.groupp?fbclid=IwY2xjawSgtaBleHRuA2FlbQIxMABicmlkETFjb0xUMXBQSlRCeEIxa3M0c3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHlFwx1VfM1-hDY4_EKarQdm0BDsJQrLIZ-cGxa8SIw-c9BeFLiUp76xsjCSg_aem_-LWwF0TzdxIsf2p-BBVxaA" },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="h-10 w-10 grid place-items-center rounded-full border border-border bg-card hover:bg-primary hover:text-primary-foreground hover:border-primary hover:-translate-y-1 transition-all duration-300"
                  aria-label="social"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-sm uppercase tracking-wider text-muted-foreground">روابط</h4>
            <ul className="space-y-2.5">
              {[
                { to: "/about", label: "من نحن" },
                { to: "/story", label: "قصة اليكساندرز" },
                { to: "/gallery", label: "المعرض" },
                { to: "/#committees", label: "اللجان" },
                { to: "/recruitment", label: "انضم إلينا" },
              ].map(l => (
                <li key={l.to}>
                  <Link to={l.to} className="text-foreground/70 hover:text-primary transition-colors text-sm">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-sm uppercase tracking-wider text-muted-foreground">قانوني</h4>
            <ul className="space-y-2.5">
              <li>
                <Link to="/privacy-policy" className="text-foreground/70 hover:text-primary transition-colors text-sm">
                  سياسة الخصوصية
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="text-foreground/70 hover:text-primary transition-colors text-sm">
                  الشروط والأحكام
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">© 2026 All Rights Reserved by Alexanders</p>
          <Link
            to="/portfolio"
            className="group inline-flex items-center gap-3 font-bold text-base md:text-lg rounded-full border-2 border-primary bg-primary/10 px-6 py-3 hover:border-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-glow"
          >
            <span className="text-primary group-hover:text-primary-foreground">Designed by</span>
            <span className="text-gradient group-hover:text-primary-foreground font-bold">Mina Emad</span>
            <ArrowUpLeft className="h-5 w-5 text-primary group-hover:text-primary-foreground group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

    </footer>
  );
}
