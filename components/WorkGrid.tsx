"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects, type WorkType } from "@/lib/content";
import ProjectCard from "@/components/ProjectCard";

const filters: ("All" | WorkType)[] = ["All", "Social media", "Website", "Lead generation"];

export default function WorkGrid() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const [all, setAll] = useState(false);
  const base = projects;
  const matching = active === "All" ? base : base.filter((p) => p.types.includes(active));
  // keep the page short: the first six, then the rest on request
  const list = all ? matching : matching.slice(0, 6);

  return (
    <div>
      <div className="no-scrollbar -mx-5 flex gap-1.5 overflow-x-auto px-5 sm:mx-0 sm:px-0" role="tablist" aria-label="Filter projects">
        {filters.map((f) => {
          const count = f === "All" ? base.length : base.filter((p) => p.types.includes(f)).length;
          const on = active === f;
          return (
            <button
              key={f}
              role="tab"
              aria-selected={on}
              onClick={() => { setActive(f); setAll(false); }}
              className={`btn-shape-sm shrink-0 px-5 py-2.5 text-sm font-semibold transition ${
                on ? "bg-ink text-white" : "bg-mist text-ink/70 hover:bg-ink/10"
              }`}
            >
              {f} <span className={on ? "text-white/50" : "text-ink/35"}>{count}</span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="mt-6 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-6 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.div
              key={p.name}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {matching.length > list.length && (
        <div className="mt-8 text-center sm:mt-10">
          <button onClick={() => setAll(true)} className="btn-shape bg-white px-7 py-4 text-[15px] font-medium text-ink shadow-card transition hover:-translate-y-0.5">
            Show all {matching.length} projects
          </button>
        </div>
      )}
    </div>
  );
}
