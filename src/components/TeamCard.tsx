
import { motion } from "motion/react";
import type { TeamMember } from "../data/team";

interface TeamCardProps {
  member: TeamMember;
}

export default function TeamCard({ member }: TeamCardProps) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="
        group rounded-2xl
        border border-[var(--border)]
        bg-[var(--surface)]
        p-3
        shadow-[var(--card-shadow)]
        hover:border-blue-400/40
        transition-colors duration-500
      "
    >
      {/* Profile Image */}
      <div
        className="
          relative aspect-square
          overflow-hidden rounded-xl
          bg-gradient-to-br from-blue-900 to-slate-950
        "
      >
        <img
          src={member.image}
          alt={`${member.name} portrait`}
          loading="lazy"
          className="
            w-full h-full object-cover
            transition-transform duration-700
            group-hover:scale-105
          "
        />

        {/* Image Overlay */}
        <div
          className="
            absolute inset-0
            bg-gradient-to-t
            from-black/60 via-transparent to-transparent
            pointer-events-none
          "
        />

        {/* Member Number */}
        <span
          className="
            absolute top-4 left-4
            text-xs tracking-widest
            text-white/70
          "
        >
          {String(member.id).padStart(2, "0")} / 06
        </span>

        {/* LinkedIn Button */}
        <motion.a
          href={member.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${member.name}'s LinkedIn profile`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="
            absolute bottom-4 right-4
            flex items-center justify-center
            w-11 h-11 rounded-full
            bg-white/15 backdrop-blur-md
            border border-white/20
            text-white
            hover:bg-blue-600
            transition-colors duration-300
          "
        >
          <span className="font-bold text-lg">in</span>
        </motion.a>
      </div>

      {/* Member Information */}
      <div className="px-3 py-5">
        <h3
          className="
            text-xl font-semibold
            tracking-tight
            text-[var(--foreground)]
          "
        >
          {member.name}
        </h3>

        <p
          className="
            text-sm mt-1
            text-[var(--muted-foreground)]
          "
        >
          {member.role}
        </p>
      </div>
    </motion.article>
  );
}
