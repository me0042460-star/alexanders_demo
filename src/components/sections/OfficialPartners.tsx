import { motion } from "framer-motion";
import alexandriaUniversityLogo from "@/assets/pop1.jpg";
import studentFamiliesLogo from "@/assets/pop 2.jpg";

const PARTNERS = [
  {
    src: alexandriaUniversityLogo,
    alt: "Alexandria University Logo",
    name: "Alexandria University",
  },
  {
    src: studentFamiliesLogo,
    alt: "Student Families Administration Logo",
    name: "Student Families Administration",
  },
] as const;

export default function OfficialPartners() {
  return (
    <>
      <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0 overflow-hidden">
        <defs>
          <filter
            id="partner-logo-knockout"
            x="-15%"
            y="-15%"
            width="130%"
            height="130%"
            colorInterpolationFilters="sRGB"
          >
            {/* Convert near-white pixels to transparent while preserving logo colors */}
            <feColorMatrix
              type="matrix"
              values="
                1 0 0 0 0
                0 1 0 0 0
                0 0 1 0 0
                -1.05 -1.05 -1.05 3 0
              "
            />
          </filter>
        </defs>
      </svg>

      <div className="official-partners mb-8" aria-label="Official Partners">
        <p className="official-partners-label mb-5 text-[10px] font-bold uppercase tracking-[0.32em] text-muted-foreground/90 sm:text-xs">
          Official Partners
        </p>

        <div className="official-partners-logos flex flex-wrap items-center justify-start gap-8 sm:gap-10 lg:gap-14">
          {PARTNERS.map((partner, index) => (
            <motion.img
              key={partner.name}
              src={partner.src}
              alt={partner.alt}
              title={partner.name}
              width={280}
              height={112}
              loading="eager"
              decoding="async"
              draggable={false}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 + index * 0.15, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="official-logo"
            />
          ))}
        </div>
      </div>
    </>
  );
}
