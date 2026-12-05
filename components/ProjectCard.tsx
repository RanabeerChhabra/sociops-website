import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/content";
import AutoVideo from "@/components/AutoVideo";

function domainOf(url?: string) {
  if (!url) return null;
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

/** A clean, designed browser frame for website projects (swap in real screenshots later). */
function WebsiteMock({ name, link }: { name: string; link?: string }) {
  const domain = domainOf(link);
  const isSite = domain && !domain.includes("instagram");
  return (
    <div className="ink-glow relative flex h-full items-end justify-center overflow-hidden px-6 pt-8">
      <div className="w-full max-w-[92%] translate-y-2 rounded-t-xl bg-white shadow-2xl shadow-black/40 transition-transform duration-500 group-hover:translate-y-0">
        <div className="flex items-center gap-1.5 border-b border-ink/8 px-3 py-2.5">
          <span className="size-2 rounded-full bg-ink/15" />
          <span className="size-2 rounded-full bg-ink/15" />
          <span className="size-2 rounded-full bg-ink/15" />
          <span className="ml-3 truncate rounded-md bg-mist px-2.5 py-0.5 text-[10px] text-ink/50">
            {isSite ? domain : `${name.toLowerCase().replace(/[^a-z]+/g, "")}.com`}
          </span>
        </div>
        <div className="px-5 pb-8 pt-6">
          <div className="h-1.5 w-12 rounded-full brand-gradient" />
          <div className="mt-4 font-display text-2xl font-extrabold leading-none tracking-tight text-ink">{name}</div>
          <div className="mt-3 h-2 w-4/5 rounded-full bg-ink/8" />
          <div className="mt-2 h-2 w-3/5 rounded-full bg-ink/8" />
          <div className="mt-5 h-7 w-24 rounded-full brand-gradient opacity-90" />
        </div>
      </div>
    </div>
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  const Wrapper = project.link ? "a" : "div";
  return (
    <Wrapper
      {...(project.link ? { href: project.link, target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-ink/8 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-violet/10"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-ink">
        {project.video ? (
          <AutoVideo name={project.video} label={`${project.name} reel`} className="transition-transform duration-700 group-hover:scale-105" />
        ) : (
          <WebsiteMock name={project.name} link={project.link} />
        )}
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-ink shadow">
          {project.result}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap gap-1.5">
          {project.types.map((t) => (
            <span key={t} className="rounded-full bg-violet/8 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-violet">
              {t}
            </span>
          ))}
        </div>
        <h3 className="mt-4 flex items-start justify-between gap-3 text-xl font-bold tracking-tight">
          {project.name}
          {project.link && (
            <ArrowUpRight className="size-5 shrink-0 text-ink/30 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-rose" />
          )}
        </h3>
        <p className="mt-1 text-sm font-medium text-ink/45">{project.industry} · {project.services}</p>
        <p className="mt-3 text-[15px] leading-relaxed text-ink/65">{project.desc}</p>
      </div>
    </Wrapper>
  );
}
