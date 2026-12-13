import Link from "next/link";
import { ArrowRight, ArrowUpRight, Cpu, Network, PanelsTopLeft } from "lucide-react";
import { PROJECTS } from "@/data/projects";

const selected = [
    { id: "build-distributed-systems", icon: Network, color: "text-primary", label: "Course" },
    { id: "lowlevelcraft", icon: Cpu, color: "text-blue-700 dark:text-blue-300", label: "Practice" },
    { id: "vislab", icon: PanelsTopLeft, color: "text-violet-700 dark:text-violet-300", label: "Open source" },
];

export function Work() {
    return (
        <section id="work" className="mx-auto max-w-6xl px-5 pb-12">
            <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-10 pb-6">
                <h2 className="text-3xl font-semibold tracking-tight">Selected work</h2>
                <Link href="/projects" className="flex items-center gap-2 text-sm text-primary hover:underline">
                    All projects <ArrowRight size={16} />
                </Link>
            </div>
            <ul className="grid gap-4 md:grid-cols-3">
                {selected.map(({ id, icon: Icon, color, label }) => {
                    const project = PROJECTS.find(item => item.id === id);
                    if (!project) return null;
                    return (
                        <li key={id}>
                            <a href={project.link} className="group block h-full rounded-xl border bg-card p-6 transition-colors hover:border-primary/60">
                                <div className="flex items-center gap-3">
                                    <span className={`rounded-lg bg-current/10 p-2.5 ${color}`}><Icon size={23} /></span>
                                    <span className="font-mono text-xs text-muted-foreground">{label}</span>
                                    <ArrowUpRight size={19} className="ml-auto text-muted-foreground group-hover:text-primary" />
                                </div>
                                <h3 className="mt-6 text-xl font-semibold group-hover:text-primary">{project.title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.tagline}</p>
                            </a>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}
