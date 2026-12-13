import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function About() {
    return (
        <section id="about" className="mx-auto grid max-w-6xl gap-5 px-5 py-12 md:grid-cols-3">
            <h2 className="text-3xl font-semibold">Open source</h2>
            <div className="md:col-span-2">
                <p className="text-lg leading-relaxed text-muted-foreground">
                    I contribute fixes to the EDG C/C++ compiler front end and Linux schedulers in sched_ext.
                    I also maintain <a className="text-foreground underline underline-offset-4" href="https://github.com/mohitmishra786/mdmend">mdmend</a>,
                    a Markdown linter that can fix 40 of the 57 issues it checks for.
                </p>
                <Link className="mt-5 inline-flex items-center gap-2 text-sm text-primary hover:underline" href="/open-source-activity">
                    View contributions <ArrowRight size={16} />
                </Link>
            </div>
        </section>
    );
}
