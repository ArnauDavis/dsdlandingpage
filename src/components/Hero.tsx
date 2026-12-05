
import { motion } from "motion/react";
import { ArrowDown, ArrowDownRight } from "lucide-react";

export default function Hero() {
  const scrollToTeam = () => {
    document.getElementById("team")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section
      id="home"
      className="
        relative min-h-[85vh]
        flex flex-col items-center justify-center
        px-6 text-center overflow-hidden
      "
    >
      {/* Background Glow Effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">

        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute w-[500px] h-[500px]
            rounded-full blur-[120px]
            bg-blue-600/20
            top-[-100px] left-[10%]
          "
        />

        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute w-[500px] h-[500px]
            rounded-full blur-[130px]
            bg-purple-600/20
            bottom-[-100px] right-[10%]
          "
        />

      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto">

        {/* Intro Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="
            inline-flex items-center gap-2
            px-4 py-2 mb-8
            rounded-full
            border border-blue-400/20
            bg-blue-400/5
            text-blue-400
            text-xs font-medium
            tracking-[0.2em] uppercase
          "
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-50 animate-ping" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-400" />
          </span>

          The people behind Billio
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.9,
            delay: 0.15,
            ease: "easeOut",
          }}
          className="
            text-5xl sm:text-6xl md:text-7xl lg:text-8xl
            font-semibold
            tracking-tight
            leading-[1.08]
          "
        >
          Meet the minds
          <br />
          behind{" "}
          <span className="gradient-text">
            Billio.
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.35,
          }}
          className="
            mt-8 mx-auto max-w-xl
            text-base sm:text-lg
            leading-relaxed
            text-[var(--muted)]
          "
        >
          Six developers. One vision. A shared passion
          for building something meaningful.
        </motion.p>

        {/* CTA Button */}
        <motion.button
          type="button"
          onClick={scrollToTeam}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.5,
          }}
          whileHover={{
            scale: 1.05,
            y: -3,
          }}
          whileTap={{ scale: 0.96 }}
          className="
            inline-flex items-center gap-3
            mt-10 px-7 py-4
            rounded-full
            bg-white text-black
            font-medium text-sm
            hover:bg-blue-100
            transition-colors duration-300
            cursor-pointer
          "
        >
          Meet the team
          <ArrowDownRight size={18} />
        </motion.button>

      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="
          absolute bottom-8
          flex flex-col items-center gap-3
          text-[var(--muted-foreground)]
          text-xs tracking-[0.2em] uppercase
        "
      >
        <span>Scroll to explore</span>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <ArrowDown size={17} />
        </motion.div>
      </motion.div>

    </section>
  );
}
