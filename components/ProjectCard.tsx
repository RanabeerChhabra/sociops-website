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
    <div className="relative flex h-full items-end justify-center overflow-hidden bg-mist px-6 pt-8 @max-[15rem]:px-3 @max-[15rem]:pt-4">
      <div className="w-full max-w-[92%] translate-y-2 rounded-t-xl bg-white shadow-lift transition-transform duration-500 group-hover:translate-y-0">
        <div className="flex items-center gap-1.5 bg-mist px-3 py-2.5 @max-[15rem]:py-1.5">
          <span className="size-2 rounded-full bg-ink/15" />
          <span className="size-2 rounded-full bg-ink/15" />
          <span className="size-2 rounded-full bg-ink/15" />
          <span className="ml-3 truncate rounded-md @max-[15rem]:hidden bg-mist px-2.5 py-0.5 text-[10px] text-ink/50">
            {isSite ? domain : `${name.toLowerCase().replace(/[^a-z]+/g, "")}.com`}
          </span>
        </div>
        <div className="px-5 pb-8 pt-6 @max-[15rem]:px-3 @max-[15rem]:pb-4 @max-[15rem]:pt-3">
          <div className="h-1.5 w-12 rounded-full metal-violet" />
          <div className="mt-4 font-display text-2xl font-semibold leading-none tracking-[-0.04em] text-ink @max-[15rem]:mt-2.5 @max-[15rem]:text-[15px]">{name}</div>
          <div className="mt-3 h-2 w-4/5 rounded-none bg-ink/8" />
          <div className="mt-2 h-2 w-3/5 rounded-none bg-ink/8" />
          <div className="mt-5 h-7 w-24 btn-shape-sm metal-violet opacity-90 @max-[15rem]:mt-3 @max-[15rem]:h-4 @max-[15rem]:w-14" />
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
      className="group @container flex h-full flex-col overflow-hidden rounded-lg bg-white shadow-card transition duration-500 ease-out hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-ink">
        {project.video ? (
          <AutoVideo name={project.video} label={`${project.name} reel`} className="transition-transform duration-700 group-hover:scale-105" />
        ) : (
          <WebsiteMock name={project.name} link={project.link} />
        )}
      </div>

      {/* just who it was for and what changed */}
      <div className="flex items-end justify-between gap-3 p-5 sm:p-6 @max-[15rem]:p-3.5">
        <div>
          <h3 className="text-lg font-bold leading-tight tracking-tight sm:text-xl @max-[15rem]:text-[15px]">{project.name}</h3>
          <p className="mt-1 text-[15px] font-semibold leading-snug @max-[15rem]:text-[13px]"><span className="text-metal">{project.result}</span></p>
        </div>
        {project.link && (
          <ArrowUpRight className="mb-0.5 size-5 @max-[15rem]:hidden shrink-0 text-ink/30 transition duration-500 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:icon-metal" />
        )}
      </div>
    </Wrapper>
  );
}
