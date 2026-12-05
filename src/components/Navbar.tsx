
import { motion, AnimatePresence } from "motion/react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  const isDark = theme === "dark";

  return (
    <nav className="relative z-50 w-full">
      <div className="max-w-7xl mx-auto px-6 py-7 flex items-center justify-between">

        {/* Billio Logo */}
        <a
          href="#home"
          className="text-2xl font-bold tracking-tight"
          aria-label="Billio home"
        >
          Billio
          <span className="text-blue-400">.</span>
        </a>

        {/* Theme Toggle */}
        <motion.button
          type="button"
          onClick={toggleTheme}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          transition={{ duration: 0.2 }}
          aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
          className="
            relative flex items-center justify-center
            w-11 h-11 rounded-full
            border border-[var(--border)]
            bg-[var(--surface)]
            text-[var(--foreground)]
            hover:bg-[var(--surface-hover)]
            transition-colors duration-300
          "
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={theme}
              initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
              transition={{ duration: 0.2 }}
            >
              {isDark ? (
                <Sun size={19} strokeWidth={1.8} />
              ) : (
                <Moon size={19} strokeWidth={1.8} />
              )}
            </motion.span>
          </AnimatePresence>
        </motion.button>

      </div>
    </nav>
  );
}
