
import { motion } from "motion/react";
import { ArrowUpRight, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* Closing Section */}
      <section className="
        relative overflow-hidden
        border-t border-[var(--border)]
        px-6 py-28
        text-center
      ">

        {/* Background Glow */}
        <div className="
          absolute inset-0
          bg-gradient-to-t
          from-blue-900/10
          to-transparent
          pointer-events-none
        " />

        <motion.div
          animate={{
            opacity: [0.2, 0.4, 0.2],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute w-[400px] h-[300px]
            bg-purple-600/15
            blur-[120px] rounded-full
            left-1/2 -translate-x-1/2
            top-1/2 -translate-y-1/2
            pointer-events-none
          "
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-4xl mx-auto"
        >

          <p className="
            text-blue-400
            text-sm uppercase
            tracking-[0.25em]
            mb-6
          ">
            One team. One vision.
          </p>

          <h2 className="
            text-4xl sm:text-5xl md:text-6xl
            font-semibold tracking-tight
            leading-tight
          ">
            Built together.
            <br />
            <span className="text-[var(--muted-foreground)]">
              Powered by innovation.
            </span>
          </h2>

          <p className="
            text-[var(--muted)]
            mt-8 max-w-lg mx-auto
            leading-relaxed
          ">
            Thank you for getting to know the people
            behind Billio. We're proud of what we've
            built together.
          </p>

          <motion.button
            type="button"
            onClick={scrollToTop}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.95 }}
            className="
              inline-flex items-center gap-2
              mt-10
              text-sm font-medium
              text-[var(--foreground)]
              hover:text-blue-400
              transition-colors duration-300
              cursor-pointer
            "
          >
            Back to top
            <ArrowUpRight size={17} />
          </motion.button>

        </motion.div>
      </section>

      {/* Footer Bar */}
      <footer className="
        border-t border-[var(--border)]
        px-6 py-8
      ">
        <div className="
          max-w-7xl mx-auto
          flex flex-col sm:flex-row
          items-center justify-between
          gap-4
        ">

          {/* Branding */}
          <a
            href="#home"
            className="
              text-xl font-bold
              tracking-tight
              text-[var(--foreground)]
            "
          >
            Billio<span className="text-blue-400">.</span>
          </a>

          {/* Copyright */}
          <p className="
            text-sm
            text-[var(--muted-foreground)]
            text-center
          ">
            © {new Date().getFullYear()} Billio.
            Built with purpose.
          </p>

          {/* Back to Top Icon */}
          <motion.button
            type="button"
            onClick={scrollToTop}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Back to top"
            className="
              w-10 h-10
              rounded-full
              border border-[var(--border)]
              flex items-center justify-center
              text-[var(--muted)]
              hover:text-[var(--foreground)]
              hover:bg-[var(--surface-hover)]
              transition-colors duration-300
              cursor-pointer
            "
          >
            <ArrowUp size={17} />
          </motion.button>

        </div>
      </footer>
    </>
  );
}
