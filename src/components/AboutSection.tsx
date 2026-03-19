"use client"

import { motion } from "framer-motion"
import { GlassCard } from "@/components/ui/GlassCard"
import Image from "next/image"

export function AboutSection() {
    return (
        <section id="about" className="py-24 relative z-10">
            <div className="container mx-auto px-6 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center text-gradient">
                        About Me
                    </h2>

                    <GlassCard className="flex flex-col md:flex-row items-center gap-10 p-8 md:p-12">
                        <div className="w-48 h-48 md:w-64 md:h-64 shrink-0 relative rounded-full overflow-hidden border-4 border-primary/20 shadow-2xl shadow-primary/20 group">
                            <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 to-secondary/40 animate-gradient hover:opacity-0 transition-opacity duration-500 z-10" />
                            <Image 
                                src="/certificates/Jyoti pic.jpeg" 
                                alt="Jyoti Gupta" 
                                fill 
                                className="object-cover object-top group-hover:scale-110 transition-transform duration-500 relative z-20"
                            />
                        </div>

                        <div className="flex-1 space-y-6">
                            <h3 className="text-2xl font-semibold text-foreground">
                                Hello, I&apos;m Jyoti!
                            </h3>
                            <p className="text-lg text-foreground/80 leading-relaxed">
                                I am a Computer Science undergraduate at Lovely Professional University with a strong foundation in programming, data structures, and core CS concepts. I have hands-on experience in building projects using machine learning and blockchain, and I enjoy solving real-world problems through technology.
                            </p>
                            <p className="text-lg text-foreground/80 leading-relaxed">
                                Proficient in C++, Python, and Java, I am a quick learner and an active problem solver who has solved 200+ coding problems. I am eager to contribute to innovative projects and grow as a software developer in a dynamic environment.
                            </p>
                        </div>
                    </GlassCard>
                </motion.div>
            </div>
        </section>
    )
}
