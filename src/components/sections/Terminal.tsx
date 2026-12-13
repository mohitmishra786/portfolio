"use client";

import { useState, useRef, useEffect, JSX } from "react";
import { motion, AnimatePresence } from "framer-motion";

const mohit = {
    code: ["C", "Python", "JavaScript", "C++", "TypeScript", "Java", "R", "React.js", "Next.js"],
    technologies: {
        frontend: ["HTML", "CSS", "JavaScript", "React.js", "Next.js", "Tailwind CSS", "Bootstrap", "Redux", "Material-UI"],
        backend: ["Flask", "Node.js", "Express.js", "TypeScript", "MongoDB", "MySQL", "PostgreSQL", "GraphQL"],
        devops: ["AWS", "Docker", "Kubernetes", "Jenkins", "Git", "CI/CD"],
        machineLearning: ["TensorFlow", "Keras", "PyTorch", "Scikit-learn", "Pandas", "NumPy"]
    }
};

export function Terminal() {
    const [history, setHistory] = useState<(string | JSX.Element)[]>([
        <div key="welcome" className="mb-4">
            <div className="text-primary font-bold mb-2">Welcome to Mohit Mishra&apos;s Interactive Terminal!</div>
            <div className="text-sm text-muted-foreground">Explore my portfolio using simple commands.</div>
        </div>,
        "Type 'help' to see available commands."
    ]);
    const [input, setInput] = useState("");
    const terminalRef = useRef<HTMLDivElement>(null);

    const formatBulletList = (items: string[], title: string) => (
        <div className="mb-4">
            <div className="text-primary font-bold mb-1">{title}:</div>
            <div className="space-y-1 ml-2">
                {items.map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                        <span className="text-primary">→</span>
                        <span>{item}</span>
                    </div>
                ))}
            </div>
        </div>
    );

    const formatLinkList = (items: { label: string; url: string; desc?: string }[], title: string) => (
        <div className="mb-4">
            <div className="text-primary font-bold mb-1">{title}:</div>
            <div className="space-y-2 ml-2">
                {items.map((item, i) => (
                    <div key={i} className="flex flex-col">
                        <div className="flex items-center gap-2">
                            <span className="text-primary">→</span>
                            <a
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary hover:text-foreground underline underline-offset-4"
                            >
                                {item.label}
                            </a>
                        </div>
                        {item.desc && <div className="text-xs text-muted-foreground ml-6">{item.desc}</div>}
                    </div>
                ))}
            </div>
        </div>
    );

    const handleCommand = (e: React.FormEvent) => {
        e.preventDefault();
        const fullInput = input.trim();
        if (!fullInput) return;

        const cmd = fullInput.toLowerCase();
        const newHistory = [...history, <div key={Date.now()} className="flex gap-2">
            <span className="text-primary font-bold">mohit@ubuntu:~$</span>
            <span className="text-foreground">{fullInput}</span>
        </div>];

        switch (cmd) {
            case "help":
                newHistory.push(
                    <div key="help-output" className="grid grid-cols-2 gap-2 mt-2 text-muted-foreground">
                        <div><span className="text-primary font-bold">projects</span> - View my key projects</div>
                        <div><span className="text-primary font-bold">blog</span> - See my technical articles</div>
                        <div><span className="text-primary font-bold">skills</span> - List my technical expertise</div>
                        <div><span className="text-primary font-bold">about</span> - Brief bio</div>
                        <div><span className="text-primary font-bold">clear</span> - Reset terminal history</div>
                    </div>
                );
                break;
            case "projects":
                newHistory.push(formatLinkList([
                    { label: "ai-video-clipper", url: "https://github.com/mohitmishra786/ai-video-clipper", desc: "AI-powered tool for automatically clipping segments from videos." },
                    { label: "linux-distro-setup-in-mac", url: "https://github.com/mohitmishra786/linux-distro-setup-in-mac", desc: "Setting up Linux distributions on macOS (Apple Silicon/Intel)." },
                    { label: "CodeDocGen", url: "https://github.com/mohitmishra786/CodeDocGen", desc: "Automated documentation generator for codebase exploration." },
                    { label: "prompt-craft", url: "https://github.com/mohitmishra786/prompt-craft", desc: "Advanced prompt engineering toolkit for LLM optimization." },
                    { label: "amILearningEnough", url: "https://github.com/mohitmishra786/amILearningEnough", desc: "Low-Level Programming Roadmap and Resources (C/Assembly)." },
                    { label: "resource-grep", url: "https://github.com/mohitmishra786/resource-grep", desc: "Fast utility for finding patterns across complex codebases." },
                    { label: "merkle-db-sync", url: "https://github.com/mohitmishra786/merkle-db-sync", desc: "Merkle Tree visualizer for efficient database replication sync." },
                    { label: "conf-finder", url: "https://github.com/mohitmishra786/conf-finder", desc: "Utility for discovering and managing system configuration files." },
                    { label: "reversingBits", url: "https://github.com/mohitmishra786/reversingBits", desc: "Cheatsheets for reverse engineering and binary analysis." },
                    { label: "low-level-quest", url: "https://github.com/mohitmishra786/low-level-quest", desc: "Educational roadmap for mastering systems programming." },
                    { label: "lsm-tree-generator", url: "https://github.com/mohitmishra786/lsm-tree-generator", desc: "Python implementation of an LSM Tree for key-value storage." },
                    { label: "kaggle-c-lib", url: "https://github.com/mohitmishra786/kaggle-c-lib", desc: "Optimized C library for handling large datasets." },
                    { label: "asm-mnist", url: "https://github.com/mohitmishra786/asm-mnist", desc: "MNIST digit recognition implemented in x86-64 assembly." },
                    { label: "b-plus-tree-generator", url: "https://github.com/mohitmishra786/b-plus-tree-generator", desc: "Visualization of high-performance B+ Tree data structures." },
                    { label: "minimalist-md-site-generator", url: "https://github.com/mohitmishra786/minimalist-md-site-generator", desc: "Ultra-fast static site generator for Markdown." },
                    { label: "miniPerceptron", url: "https://github.com/mohitmishra786/miniPerceptron", desc: "Minimalist perceptron-based neural network from scratch." }
                ], "Curated Best Projects"));
                break;
            case "blog":
                newHistory.push(formatLinkList([
                    { label: "TheCoreDump", url: "https://mohitmishra786.github.io/TheCoreDump/", desc: "Deep dives into system internals." },
                    { label: "Medium", url: "https://medium.com/@mohitmishra786687", desc: "Software engineering and AI topics." },
                    { label: "Substack", url: "https://chessman7.substack.com/", desc: "Regular newsletters and thoughts." }
                ], "Technical Publications"));
                break;
            case "skills":
                newHistory.push(
                    <div key="skills-output">
                        {formatBulletList(mohit.code, "Languages")}
                        {formatBulletList([...mohit.technologies.backend, ...mohit.technologies.devops], "Systems & Backend")}
                    </div>
                );
                break;
            case "about":
                newHistory.push(
                    <div key="about-output" className="mb-4 leading-relaxed opacity-90">
                        I&apos;m Mohit Mishra, a systems programming specialist. I build things from scratch, from operating system kernels to learning platforms.
                    </div>
                );
                break;
            case "clear":
                setHistory([]);
                setInput("");
                return;
            default:
                newHistory.push(<div key="error" className="text-red-700 dark:text-red-300 italic">Command not found: {cmd}. Type &apos;help&apos; for a list of commands.</div>);
        }

        setHistory(newHistory);
        setInput("");
    };

    useEffect(() => {
        if (terminalRef.current) {
            terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
        }
    }, [history]);

    return (
        <section id="terminal" className="py-24 bg-background">
            <div className="container px-4 mx-auto max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="relative bg-card rounded-xl overflow-hidden border border-border shadow-2xl h-[550px] flex flex-col font-mono"
                >
                    {/* Ubuntu Header */}
                    <div className="bg-muted px-4 py-2 flex items-center justify-between border-b border-border">
                        <div className="flex gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500/80" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                            <div className="w-3 h-3 rounded-full bg-green-500/80" />
                        </div>
                        <div className="text-muted-foreground text-xs font-medium">mohit@ubuntu: ~</div>
                        <div className="w-12" />
                    </div>

                    {/* Content */}
                    <div
                        ref={terminalRef}
                        className="flex-1 p-6 text-foreground text-sm overflow-y-auto break-words"
                    >
                        <AnimatePresence mode="popLayout">
                            {history.map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="mb-2"
                                >
                                    {item}
                                </motion.div>
                            ))}
                        </AnimatePresence>

                        <form onSubmit={handleCommand} className="flex items-center gap-2 mt-4">
                            <span className="text-primary font-bold whitespace-nowrap">mohit@ubuntu:~$</span>
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                className="flex-1 bg-transparent border-none outline-none text-foreground w-full caret-primary placeholder:text-muted-foreground min-w-0"
                                aria-label="Terminal command"
                                placeholder="explore..."
                            />
                        </form>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
