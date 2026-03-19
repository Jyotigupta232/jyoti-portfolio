"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/Button"
import Link from "next/link"
import { Github, Linkedin, Download, ArrowRight, Brain, Code, Database } from "lucide-react"

export function HeroSection() {
    return (
        <section id="hero" className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center relative overflow-hidden py-20">

            {/* Floating Elements Background */}
            <div className="absolute inset-0 pointer-events-none -z-10">
                <motion.div
                    animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-20 left-[15%] text-primary/40"
                >
                    <Code size={64} />
                </motion.div>
                <motion.div
                    animate={{ y: [0, 30, 0], rotate: [0, -15, 0] }}
                    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute bottom-32 right-[20%] text-secondary/40"
                >
                    <Brain size={80} />
                </motion.div>
                <motion.div
                    animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                    className="absolute top-1/3 right-[10%] text-tertiary/40"
                >
                    <Database size={56} />
                </motion.div>
            </div>

            <div className="container px-6 mx-auto text-center max-w-4xl z-10 flex flex-col items-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="mb-8 relative"
                >
                    <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 relative z-10">
                        <span className="block text-foreground">Jyoti Gupta</span>
                        <span className="block text-gradient mt-2">Data Science enthusiast</span>
                    </h1>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-lg md:text-xl text-foreground/80 mb-10 max-w-2xl leading-relaxed"
                >
                    Computer Science student passionate about Machine Learning, Data Science, and building data-driven solutions. I enjoy building intelligent systems and secure applications that solve real-world problems.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="flex flex-wrap items-center justify-center gap-4"
                >
                    <Button variant="glow" size="lg" asChild>
                        <Link href="#projects">
                            View Projects <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                    <Button variant="outline" size="lg" asChild className="glass">
                        <a href="/certificates/jyo cv pic.png" download="Jyoti_Gupta_Resume.png" target="_blank" rel="noopener noreferrer">
                            <Download className="mr-2 h-4 w-4" /> Download Resume
                        </a>
                    </Button>
                    <div className="flex items-center space-x-2 ml-4">
                        <Button variant="ghost" size="icon" asChild className="rounded-full glass">
                            <Link href="https://github.com/Jyotigupta232" target="_blank">
                                <Github className="h-5 w-5" />
                            </Link>
                        </Button>
                        <Button variant="ghost" size="icon" asChild className="rounded-full glass">
                            <Link href="https://www.linkedin.com/in/jyoti-gupta243/" target="_blank">
                                <Linkedin className="h-5 w-5" />
                            </Link>
                        </Button>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
