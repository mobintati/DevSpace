
import { Star, GitFork, ExternalLink, Clock } from "lucide-react";
import type { Project } from "../types";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const updatedDate = new Date(project.updated_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0B1120] p-5 transition hover:border-slate-300 dark:hover:border-white/20">

      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">
            {project.name}
          </h3>

          <p className="mt-1 text-xs text-slate-500 dark:text-gray-500">
            GitHub Repository
          </p>
        </div>

        <a
          href={project.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-sm text-slate-500 dark:text-gray-400 transition hover:text-slate-900 dark:hover:text-white"
        >
          <ExternalLink size={15} />
          GitHub
        </a>
      </div>

      {/* Description */}
      <p className="mt-5 min-h-[40px] text-sm leading-5 text-slate-500 dark:text-gray-400">
        {project.description || "No description"}
      </p>

      {/* Bottom */}
      <div className="mt-6 border-t border-slate-200 dark:border-white/10 pt-4">
        <div className="flex items-center justify-between">

          <span className="rounded-md bg-slate-100 dark:bg-white/5 px-2.5 py-1 text-xs text-slate-600 dark:text-gray-300">
            {project.language || "Unknown"}
          </span>

          <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-gray-400">
            <span className="flex items-center gap-1">
              <Star size={14} />
              {project.stargazers_count}
            </span>

            <span className="flex items-center gap-1">
              <GitFork size={14} />
              {project.forks_count}
            </span>
          </div>

        </div>

        {/* Updated */}
        <div className="mt-3 flex items-center gap-1 text-xs text-slate-500 dark:text-gray-500">
          <Clock size={13} />
          Updated {updatedDate}
        </div>
      </div>
    </div>
  );
}
