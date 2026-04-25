import { useTheme } from "@/hooks/use-theme";
import { motion, AnimatePresence } from "framer-motion";

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      onClick={toggle}
      aria-label="تبديل الوضع"
      className="relative h-10 w-[68px] rounded-full p-1 overflow-hidden transition-colors duration-500 border border-border shadow-soft"
      style={{
        background: isDark
          ? "linear-gradient(135deg, hsl(222 47% 14%), hsl(217 33% 22%))"
          : "linear-gradient(135deg, hsl(199 90% 75%), hsl(41 100% 78%))",
      }}
    >
      {/* Stars (dark) */}
      <AnimatePresence>
        {isDark && (
          <>
            {[
              { top: "20%", left: "18%", size: 2, delay: 0 },
              { top: "55%", left: "30%", size: 1.5, delay: 0.1 },
              { top: "30%", left: "42%", size: 1, delay: 0.2 },
              { top: "70%", left: "20%", size: 1, delay: 0.15 },
            ].map((s, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: [0.4, 1, 0.4], scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ duration: 1.8, delay: s.delay, repeat: Infinity }}
                className="absolute rounded-full bg-white"
                style={{ top: s.top, left: s.left, width: s.size * 2, height: s.size * 2 }}
              />
            ))}
          </>
        )}
      </AnimatePresence>

      {/* Clouds (light) */}
      <AnimatePresence>
        {!isDark && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.5 }}
            className="absolute bottom-1 left-2 h-2 w-6 rounded-full bg-white/70 blur-[1px]"
          />
        )}
      </AnimatePresence>

      {/* Sun / Moon thumb */}
      <motion.div
        layout
        animate={{ x: isDark ? 0 : 28 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="relative h-8 w-8 rounded-full grid place-items-center shadow-elegant"
        style={{
          background: isDark
            ? "radial-gradient(circle at 30% 30%, hsl(0 0% 96%), hsl(0 0% 78%))"
            : "radial-gradient(circle at 30% 30%, hsl(48 100% 75%), hsl(38 100% 58%))",
        }}
      >
        <AnimatePresence mode="wait">
          {isDark ? (
            <motion.div
              key="moon"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="relative h-5 w-5"
            >
              {/* Moon craters */}
              <span className="absolute top-1 left-1 h-1 w-1 rounded-full bg-foreground/20" />
              <span className="absolute bottom-1 right-1 h-1.5 w-1.5 rounded-full bg-foreground/15" />
              <span className="absolute top-2.5 right-1 h-0.5 w-0.5 rounded-full bg-foreground/20" />
            </motion.div>
          ) : (
            <motion.div
              key="sun"
              initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.4 }}
              className="relative h-5 w-5"
            >
              {/* Sun rays */}
              {[0, 45, 90, 135].map(deg => (
                <span
                  key={deg}
                  className="absolute top-1/2 left-1/2 h-0.5 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full"
                  style={{ transform: `translate(-50%,-50%) rotate(${deg}deg)`, background: "hsl(30 80% 35% / 0.5)" }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </button>
  );
}
