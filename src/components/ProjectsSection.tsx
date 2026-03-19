"use client"

import { motion } from "framer-motion"
import { GlassCard } from "@/components/ui/GlassCard"
import { Button } from "@/components/ui/Button"
import { Github, ExternalLink } from "lucide-react"
import Image from "next/image"

const projects = [
    {
        title: "Smartphone Addiction Analysis",
        description: "ML project analyzing smartphone usage patterns and predicting addiction levels using classification models and data analysis.",
        tech: ["Python", "Scikit-learn", "Seaborn", "Matplotlib", "NumPy"],
        github: "https://github.com/Jyotigupta232/Smartphone-Addiction-Analysis-Using-Machine-Learning",
        live: "#",
        color: "from-blue-500/20 to-purple-500/20",
        image: "/certificates/smartphone.png",
    },
    {
        title: "Blockchain Voting System",
        description: "Decentralized voting system using blockchain with cryptographic hashing and secure vote recording for unchangeable results.",
        tech: ["Python", "Flask", "HTML", "CSS", "Blockchain"],
        github: "https://github.com/Jyotigupta232/Voting_System_Blockchain",
        live: "#",
        color: "from-purple-500/20 to-pink-500/20",
        image: "/certificates/Blockchain.png",
    },
]

export function ProjectsSection() {
    return (
        <section id="projects" className="py-24 relative z-10">
            <div className="container mx-auto px-6 max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center text-gradient pb-2">
                        Projects
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {projects.map((project, index) => (
                            <motion.div
                                key={project.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: index * 0.2 }}
                            >
                                <GlassCard className="h-full flex flex-col group overflow-hidden border-t-2 border-t-white/10 hover:border-t-primary/50 transition-all duration-500 p-0">
                                    {/* Project Image Area */}
                                    <div className={`h-48 sm:h-56 w-full ${!project.image ? `bg-gradient-to-br ${project.color}` : 'bg-black/30'} relative overflow-hidden flex items-center justify-center shrink-0`}>
                                        {project.image ? (
                                            <Image 
                                                src={project.image} 
                                                alt={project.title} 
                                                fill 
                                                className="object-cover object-top group-hover:scale-105 transition-transform duration-500" 
                                            />
                                        ) : (
                                            <>
                                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                                                <span className="text-2xl font-bold text-white/50 group-hover:text-white/80 transition-colors group-hover:scale-110 duration-500">View Project</span>
                                            </>
                                        )}
                                    </div>

                                    <div className="p-8 flex-1 flex flex-col">
                                        <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                                            {project.title}
                                        </h3>

                                        <p className="text-foreground/70 mb-6 flex-1">
                                            {project.description}
                                        </p>

                                        <div className="flex flex-wrap gap-2 mb-8">
                                            {project.tech.map((t) => (
                                                <span key={t} className="text-xs font-semibold px-2.5 py-1 rounded-md bg-secondary/10 text-secondary border border-secondary/20">
                                                    {t}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="flex gap-4 mt-auto">
                                            <Button variant="outline" size="sm" asChild className="glass flex-1">
                                                <a href={project.github} target="_blank" rel="noopener noreferrer">
                                                    <Github className="mr-2 h-4 w-4" /> Source Code
                                                </a>
                                            </Button>
                                            <Button variant="default" size="sm" asChild className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25">
                                                <a href={project.live} target="_blank" rel="noopener noreferrer">
                                                    <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                                                </a>
                                            </Button>
                                        </div>
                                    </div>
                                </GlassCard>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
