
import { motion } from "motion/react";
import { teamMembers } from "../data/team";
import TeamCard from "./TeamCard";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

export default function TeamSection() {
  return (
    <section
      id="team"
      className="max-w-7xl mx-auto px-6 py-28"
    >
      {/* Section Heading */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">

        <div>
          <p className="
            text-blue-400 text-sm
            uppercase tracking-[0.25em]
            mb-4
          ">
            Our people
          </p>

          <h2 className="
            text-4xl sm:text-5xl
            font-semibold tracking-tight
            text-[var(--foreground)]
          ">
            Meet the team.
          </h2>

          <p className="
            text-[var(--muted)]
            mt-4 max-w-lg
            leading-relaxed
          ">
            The people turning ideas into reality.
            Six developers working together to bring Billio to life.
          </p>
        </div>

        <div className="
          text-[var(--muted-foreground)]
          text-sm tracking-wider
        ">
          01 — 06 / Developers
        </div>

      </div>

      {/* Team Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="
          grid grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          gap-6
        "
      >
        {teamMembers.map((member) => (
          <motion.div
            key={member.id}
            variants={cardVariants}
          >
            <TeamCard member={member} />
          </motion.div>
        ))}
      </motion.div>

    </section>
  );
}
