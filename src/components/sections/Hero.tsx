import Link from "next/link";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { socialLinks } from "@/lib/constants/navigation";
import { Processor } from "./Processor";

export function Hero() {
    return (
        <section id="home" className="mx-auto grid max-w-6xl items-center px-5 pt-28 pb-10 md:grid-cols-[1.15fr_1fr] md:pt-32 md:pb-16">
            <div>
                <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[.16em] text-primary">
                    <span className="h-px w-8 bg-current" /> Systems programmer
                </p>
                <h1 className="mt-5 text-[clamp(2.7rem,6.5vw,5.6rem)] font-semibold leading-none tracking-[-.065em]">
                    Mohit Mishra<span className="text-primary">.</span>
                </h1>
                <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-muted-foreground md:text-xl">
                    I build developer tools and teach systems programming through hands-on projects, from CPU caches to distributed databases.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-5">
                    <a href="#work" className="flex items-center gap-3 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:brightness-110">
                        Explore work <ArrowDown size={16} />
                    </a>
                    <Link href="/blog" className="flex items-center gap-2 py-3 text-sm font-medium hover:text-primary">
                        Read my writing <ArrowUpRight size={16} />
                    </Link>
                </div>
                <div className="mt-6 flex gap-5 text-muted-foreground">
                    <a aria-label="GitHub" href={socialLinks.github} className="py-2 hover:text-primary"><Github size={20} /></a>
                    <a aria-label="LinkedIn" href={socialLinks.linkedin} className="py-2 hover:text-primary"><Linkedin size={20} /></a>
                    <a aria-label="Email Mohit" href={`mailto:${socialLinks.email}`} className="py-2 hover:text-primary"><Mail size={20} /></a>
                </div>
            </div>
            <div className="mx-auto w-full max-w-80 text-primary md:max-w-none"><Processor /></div>
        </section>
    );
}
