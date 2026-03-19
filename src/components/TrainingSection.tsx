"use client"

import { motion } from "framer-motion"
import { GlassCard } from "@/components/ui/GlassCard"
import { BookOpen, Calendar, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/Button"
import Image from "next/image"

const trainings = [
    {
        title: "Android Developer Pro : MoodBoard Application",
        type: "Certificate of Merit",
        description: "Intensive training program focused on Android development, covering everything from core components to advanced application lifecycle management.",
        date: "2025",
        link: "https://drive.google.com/file/d/1MMZxGET8csQJOXN3SoIn6HiinwUfOWOE/view",
        image: "/certificates/Training.png",
    },
]

export function TrainingSection() {
    return (
        <section id="training" className="py-24 relative z-10">
            <div className="container mx-auto px-6 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center text-gradient pb-2">
                        Training
                    </h2>

                    <div className="space-y-8">
                        {trainings.map((item, index) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: index * 0.2 }}
                            >
                                <GlassCard className="group overflow-hidden p-0 border border-white/10 hover:border-primary/40 transition-all duration-500">
                                    <div className="flex flex-col md:flex-row h-full w-full">
                                        {/* Left: Certificate image */}
                                        <div className="relative w-full md:w-1/2 min-h-[300px] md:min-h-[400px] overflow-hidden bg-black/30 shrink-0">
                                            <Image
                                                src={item.image}
                                                alt={item.title}
                                                fill
                                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                        </div>

                                        {/* Right: Info panel */}
                                        <div className="flex flex-col flex-1 p-8 md:p-10 bg-[#161821]/80 backdrop-blur-md md:w-1/2">
                                            {/* Type badge */}
                                            <div className="flex items-center gap-3 mb-6">
                                                <div className="p-2.5 rounded-xl bg-primary/20 border border-primary/30">
                                                    <BookOpen className="h-5 w-5 text-primary" />
                                                </div>
                                                <span className="text-sm font-bold tracking-widest uppercase text-primary">{item.type}</span>
                                            </div>

                                            {/* Title */}
                                            <h3 className="text-3xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors leading-tight">
                                                {item.title}
                                            </h3>

                                            {/* Description */}
                                            <p className="text-foreground/60 text-base leading-relaxed mb-6 flex-1">
                                                {item.description}
                                            </p>

                                            {/* Footer: year + link */}
                                            <div className="flex items-center gap-2 text-foreground/50 text-sm mb-6">
                                                <Calendar className="h-4 w-4" />
                                                {item.date}
                                            </div>

                                            <Button variant="glow" size="lg" asChild className="w-full group/btn text-base font-semibold py-6 rounded-xl">
                                                <a href={item.link} target="_blank" rel="noopener noreferrer">
                                                    Certificate <ExternalLink className="ml-2 h-5 w-5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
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
