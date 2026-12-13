"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Code2, Network, Cpu, Globe, Database } from "lucide-react";

const skillGroups = [
    {
        title: "Languages",
        icon: Code2,
        items: ["C", "C++", "Rust", "Go", "Python", "Java", "TypeScript", "x86/ARM assembly"],
    },
    {
        title: "Systems",
        icon: Cpu,
        items: ["Linux", "eBPF", "ELF", "LLVM/Clang", "GDB", "CMake", "Profiling"],
    },
    {
        title: "Distributed systems",
        icon: Network,
        items: ["Raft", "Replication", "Sharding", "Kafka", "gRPC", "TCP/IP"],
    },
    {
        title: "Infrastructure & data",
        icon: Database,
        items: ["Docker", "Kubernetes", "AWS", "Terraform", "PostgreSQL", "Redis", "Elasticsearch"],
    },
];

export default function AboutPage() {
    return (
        <div className="pt-24 pb-20">
            <div className="container px-4 mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-6xl mx-auto"
                >
                    <div className="text-center mb-16">
                        <h1 className="text-4xl md:text-6xl font-black mb-4">
                            About Mohit Mishra
                        </h1>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            I build payment systems at Outpayce from Amadeus in Bengaluru.
                            Outside work, I write about Linux executables and contribute to
                            LLVM/Clang, the EDG C++ front end, systemd and Linux sched_ext.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
                        {skillGroups.map((group, i) => (
                            <motion.div
                                key={group.title}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Card className="glass border-none h-full hover:bg-muted transition-colors">
                                    <CardHeader className="pb-3 text-center">
                                        <div className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
                                            <group.icon className="size-6 text-primary" />
                                        </div>
                                        <CardTitle className="text-lg font-bold">{group.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent className="flex flex-wrap gap-2 justify-center">
                                        {group.items.map(skill => (
                                            <Badge key={skill} variant="secondary" className="bg-muted border-none hover:bg-primary/20 transition-colors">
                                                {skill}
                                            </Badge>
                                        ))}
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>

                    <div className="border-t border-border pt-20">
                        <h2 className="text-3xl font-semibold mb-10">Experience</h2>
                        <div className="relative border-l border-border ml-3 md:ml-6 space-y-16">
                            {[
                                {
                                    company: "Outpayce from Amadeus",
                                    role: "Software Engineer 2",
                                    period: "Jan 2026 - Present",
                                    location: "Bengaluru, Karnataka, India",
                                    mode: "On-site",
                                    desc: [
                                        "Redesigned how we integrate payment partners, reducing the engineering effort per partner from 250 to 50 person-days.",
                                        "Built a system of AI agents that connects service owners, dependencies and runbooks to help engineers respond to incidents."
                                    ]
                                },
                                {
                                    company: "Outpayce from Amadeus",
                                    role: "Software Development Engineer",
                                    period: "Jul 2023 – Dec 2025",
                                    location: "Bengaluru, Karnataka, India",
                                    mode: "Hybrid",
                                    desc: [
                                        "Profiled and redesigned backend and database operations, cutting a job that took 2.5–3 hours to under 10 seconds.",
                                        "Reduced daily logging and telemetry volume by 1.1 TB.",
                                        "Built a log analysis tool that reduced incident analysis time from 45 minutes to 5–8 minutes."
                                    ],
                                    skills: ["C++", "SQL", "Agile Methodologies", "Data Structures", "Algorithms", "Microservices", "DBMS"]
                                },
                                {
                                    company: "Outpayce from Amadeus",
                                    role: "Software Developer Intern",
                                    period: "Feb 2023 - Jul 2023",
                                    location: "Bengaluru, Karnataka, India",
                                    mode: "Hybrid",
                                    desc: [
                                        "Worked on frontend development, API integration, unit testing, and microservices.",
                                        "Improved the credit card tokenization system with AngularJS and REST APIs.",
                                        "Added Jasmine and Karma checks, and contributed Quarkus microservices."
                                    ],
                                    skills: ["REST APIs", "AngularJS", "Docker", "Kubernetes", "Microservices", "Quarkus", "Kafka", "Java"]
                                },
                                {
                                    company: "Omdena",
                                    role: "Machine Learning Engineer (Intern)",
                                    period: "Sep 2021 - Jul 2022",
                                    location: "Remote",
                                    desc: [
                                        "Managed and guided a team of four engineers in successfully developing an ML prediction model for eviction/homelessness checks.",
                                        "Improved a career recommendation model’s accuracy from 82% to 91%.",
                                        "Led the development of an image augmentation pipeline for school image datasets.",
                                        "Collaborated with professionals to deploy and manage ML models using edge computing and cloud technologies."
                                    ],
                                    skills: ["Python", "Deep Learning", "Flask", "Computer Vision", "NLP", "Machine Learning", "CI/CD"]
                                },
                                {
                                    company: "JGEC Winter of Code",
                                    role: "Collaborator",
                                    period: "Feb 2023 - Mar 2023",
                                    location: "Remote",
                                    desc: ["Contributed to open source projects and collaborated with the developer community."]
                                },
                                {
                                    company: "Kharagpur Open Source Society",
                                    role: "Collaborator",
                                    period: "Nov 2021 - Feb 2022",
                                    desc: ["Participated in open source initiatives and community building."]
                                },
                                {
                                    company: "GirlScript Winter of Contributing",
                                    role: "Open Source Contributor",
                                    period: "Aug 2021 - Dec 2021",
                                    location: "India",
                                    desc: ["Active contributor to open source repositories and documentation."]
                                },
                                {
                                    company: "iNeuron.ai",
                                    role: "Project Intern",
                                    period: "Jul 2021 - Sep 2021",
                                    desc: ["Worked on data science and machine learning projects."]
                                }
                            ].map((item, i) => (
                                <div key={i} className="relative pl-8 md:pl-12 group">
                                    {/* Dot */}
                                    <div className="absolute -left-[5px] md:-left-[5px] top-2 w-3 h-3 rounded-full border-2 border-primary group-hover:scale-125 transition-transform bg-background" />

                                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2">
                                        <h3 className="text-xl md:text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                                            {item.role}
                                        </h3>
                                        <div className="font-mono text-sm text-muted-foreground whitespace-nowrap">
                                            {item.period}
                                        </div>
                                    </div>

                                    <div className="text-lg font-medium text-foreground/80 mb-1">{item.company}</div>

                                    {(item.location || item.mode) && (
                                        <div className="mb-4 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                                            {item.location && <span className="flex items-center gap-1"><Globe className="w-3 h-3" /> {item.location}</span>}
                                            {item.mode && <span>{item.mode}</span>}
                                        </div>
                                    )}

                                    <ul className="space-y-2 mb-4 text-muted-foreground list-disc ml-4">
                                        {item.desc.map((d, k) => (
                                            <li key={k} className="text-sm md:text-base leading-relaxed pl-1">{d}</li>
                                        ))}
                                    </ul>

                                    {item.skills && (
                                        <div className="flex flex-wrap gap-2 mt-4">
                                            {item.skills.map(skill => (
                                                <Badge key={skill} variant="outline" className="text-xs border-border text-muted-foreground hover:text-primary hover:border-primary">
                                                    {skill}
                                                </Badge>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    <section className="mt-16 border-t pt-12">
                        <h2 className="mb-6 text-3xl font-semibold">Education</h2>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="text-xl font-medium">B.Tech in Computer Science Engineering</h3>
                            <p className="font-mono text-sm text-muted-foreground">Jul 2019 – Jun 2023</p>
                        </div>
                        <p className="mt-2 text-muted-foreground">Lovely Professional University, Punjab, India</p>
                    </section>

                    <div className="mt-16 border-t pt-12">
                        <h2 className="text-3xl font-semibold mb-10">Publications</h2>
                        <div className="grid gap-8">
                            {[
                                {
                                    title: "Executable Files for Linux: Under the Hood of ELFs for Flexible and Secure Low-Level Coding",
                                    publisher: "Apress",
                                    date: "April 2026",
                                    link: "https://www.amazon.com/Executable-Files-Linux-Flexible-Low-Level/dp/B0FQTTBB79",
                                    desc: "A deep dive into the Executable and Linkable Format (ELF). Explore how code is compiled, linked, and loaded in memory. Covers binary analysis, dynamic linking, symbol resolution, and kernel-level execution processes for systems programmers and security researchers.",
                                    author: "Mohit Mishra",
                                    type: "Book"
                                },
                                {
                                    title: "Global Perspectives on Climate Change, Inequality, and Multinational Corporations",
                                    publisher: "Springer",
                                    date: "April 2025",
                                    link: "https://link.springer.com/book/10.1007/978-3-031-80797-8",
                                    desc: "Investigates the intersection of climate change mitigation, global inequality, and the role of multinational corporations in modern environmental challenges.",
                                    type: "Book"
                                }
                            ].map((pub, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <Card className="glass border-none hover:bg-muted transition-colors overflow-hidden">
                                        <CardContent className="p-8">
                                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                                                <div className="space-y-4 flex-1">
                                                    <div className="flex items-center gap-3">
                                                        <Badge variant="outline" className="text-primary border-primary/30 uppercase tracking-wider text-[10px]">
                                                            {pub.type}
                                                        </Badge>
                                                        <span className="text-sm text-muted-foreground font-mono">{pub.date}</span>
                                                    </div>
                                                    <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                                                        {pub.title}
                                                    </h3>
                                                    <p className="text-muted-foreground leading-relaxed">
                                                        {pub.desc}
                                                    </p>
                                                    <div className="flex items-center gap-4 pt-2">
                                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                            <span className="font-semibold">{pub.publisher}</span>
                                                        </div>
                                                        {pub.author && (
                                                            <div className="text-sm text-muted-foreground">
                                                                Author: <span className="text-muted-foreground">{pub.author}</span>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                                {pub.link && (
                                                    <a
                                                        href={pub.link}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="px-6 py-3 rounded-xl bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all font-bold text-sm whitespace-nowrap"
                                                    >
                                                        View Publication
                                                    </a>
                                                )}
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
