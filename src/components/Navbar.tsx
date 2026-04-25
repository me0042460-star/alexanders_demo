import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import ThemeToggle from "@/components/ThemeToggle";
import logoImg from "@/assets/logo.png";

const NAV = [
  { to: "/", label: "الرئيسية" },
  { to: "/about", label: "من نحن" },
  { to: "/story", label: "قصتنا" },
  { to: "/gallery", label: "المعرض" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled ? "py-3" : "py-5"
      )}
    >
      <div className="container-soft">
        <nav
          className={cn(
            "flex items-center justify-between rounded-2xl px-5 py-3 transition-all duration-500",
            scrolled ? "glass shadow-soft" : "bg-transparent"
          )}
        >
          <Link to="/" className="flex items-center shrink-0 rounded-xl outline-none ring-offset-background transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
            <img
              src={logoImg}
              alt="ALEXANDERS"
              className="h-20 md:h-24 w-auto max-h-24 max-w-[min(100%,360px)] object-contain scale-110 origin-center"
            />
          </Link>

          <ul className="hidden md:flex items-center gap-1">
            {NAV.map(item => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-semibold transition-all relative",
                    pathname === item.to
                      ? "text-primary"
                      : "text-foreground/70 hover:text-foreground"
                  )}
                >
                  {item.label}
                  {pathname === item.to && (
                    <span className="absolute inset-x-3 -bottom-0.5 h-0.5 bg-gradient-primary rounded-full" />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button
              size="icon"
              variant="ghost"
              className="md:hidden rounded-full"
              onClick={() => setOpen(o => !o)}
              aria-label="القائمة"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </nav>

        {open && (
          <div className="md:hidden mt-2 glass rounded-2xl p-3 shadow-soft animate-fade-in">
            {NAV.map(item => (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "block px-4 py-3 rounded-xl text-sm font-semibold transition-colors",
                  pathname === item.to ? "bg-primary/10 text-primary" : "hover:bg-muted"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
