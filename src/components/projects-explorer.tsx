"use client";

import { useMemo, useState } from "react";
import {
    PROJECT_CATEGORIES,
    type Project,
    type ProjectCategory,
} from "@/data/projects";
import { ProjectCard } from "@/components/ui/project-card";
import { cn } from "@/lib/utils";

type FilterId = ProjectCategory | "all";

export function ProjectsExplorer({ projects }: { projects: Project[] }) {
    const [filter, setFilter] = useState<FilterId>("all");

    const ordered = useMemo(
        () => [...projects].sort((a, b) =>
            Number(Boolean(b.featured)) - Number(Boolean(a.featured)) ||
            (b.order ?? 0) - (a.order ?? 0)
        ),
        [projects],
    );
    const visible = filter === "all" ? ordered : ordered.filter(p => p.category === filter);

    const totalStars = useMemo(
        () => projects.reduce((sum, p) => sum + (p.stars ?? 0), 0),
        [projects],
    );
    const totalForks = useMemo(
        () => projects.reduce((sum, p) => sum + (p.forks ?? 0), 0),
        [projects],
    );

    return (
        <>
            <div className="mb-7 max-w-3xl">
                <h1 className="text-4xl font-medium tracking-tight md:text-6xl">
                    Projects
                </h1>
                <p className="mt-4 max-w-[58ch] text-lg text-muted-foreground">
                    Explore hands-on courses, developer tools and systems projects.
                </p>
                <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                    <li>
                        <span className="font-medium tabular-nums text-foreground">{projects.length}</span>{" "}
                        projects
                    </li>
                    <li>
                        <span className="font-medium tabular-nums text-foreground">
                            {totalStars.toLocaleString("en-US")}
                        </span>{" "}
                        GitHub stars on public repos
                    </li>
                    <li>
                        <span className="font-medium tabular-nums text-foreground">
                            {totalForks.toLocaleString("en-US")}
                        </span>{" "}
                        forks
                    </li>
                </ul>
            </div>

            {/* Category filters */}
            <div role="group" aria-label="Filter projects by category" className="mb-6 flex flex-wrap gap-2">
                {PROJECT_CATEGORIES.map((cat) => (
                    <button
                        key={cat.id}
                        type="button"
                        aria-pressed={filter === cat.id}
                        aria-controls="project-results"
                        onClick={() => setFilter(cat.id)}
                        className={cn(
                            "rounded-md border px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98]",
                            filter === cat.id
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border text-muted-foreground hover:text-foreground",
                        )}
                    >
                        {cat.label}
                    </button>
                ))}
            </div>

            <p role="status" className="sr-only">
                Showing {visible.length} of {projects.length} projects
            </p>
            <div id="project-results" className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {visible.map(project => <ProjectCard key={project.id} project={project} />)}
            </div>
            {visible.length === 0 && (
                <p className="py-12 text-center text-muted-foreground">No projects in this category yet.</p>
            )}
        </>
    );
}
