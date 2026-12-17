import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ExternalLinkIcon } from "@/components/colorful-icons";
import { Project } from "../types/project";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface ProjectCardProps {
  project: Project;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  const visibleTech = project.technologies.slice(0, 4);
  const remainingTechCount = project.technologies.length - visibleTech.length;

  return (
    <div className="flex flex-col h-full">
      <div className="rounded-xl overflow-hidden aspect-video bg-surface-container-high border border-white/10 relative">
        <Image
          alt={project.title}
          src={project.image}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      <div className="space-y-3.5 flex-1 flex flex-col pt-5">
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-on-surface leading-snug">
              {project.title}
            </h3>
            {project.scope && (
              <p className="text-xs text-primary font-medium">{project.scope}</p>
            )}
          </div>
          <Badge
            variant="outline"
            className="shrink-0 border-white/15 bg-white/[0.04] text-on-surface-variant font-normal"
          >
            {project.category === "mobile" ? "Mobile" : "Web App"}
          </Badge>
        </div>

        <p className="text-sm text-on-surface-variant leading-relaxed line-clamp-3">
          {project.shortDescription}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {visibleTech.map((tech) => (
            <Badge
              key={tech}
              variant="outline"
              className="px-2.5 py-0.5 text-[11px] bg-white/[0.03] border-white/10 text-outline font-normal"
            >
              {tech}
            </Badge>
          ))}
          {remainingTechCount > 0 && (
            <Badge
              variant="outline"
              className="px-2.5 py-0.5 text-[11px] bg-primary/10 border-primary/25 text-primary font-normal"
            >
              +{remainingTechCount}
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-3 mt-auto pt-4 border-t border-white/10">
          <Button
            asChild
            variant="outline"
            className="flex-1 h-10 rounded-xl border-primary/35 bg-primary/15 text-primary-fixed hover:bg-primary/25 hover:border-primary/60 hover:text-white text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2"
          >
            <Link href={`/projects/${project.slug}`}>
              <span>View Details</span>
              <ArrowRight className="size-4 text-primary shrink-0 group-hover:translate-x-1 transition-transform duration-200" aria-hidden="true" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="icon"
            className="h-10 w-10 rounded-xl border-white/15 bg-white/[0.04] text-on-surface-variant hover:text-primary hover:border-primary/40 hover:bg-primary/10 shrink-0"
          >
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open live demo for ${project.title}`}
            >
              <ExternalLinkIcon className="w-4 h-4" />
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
