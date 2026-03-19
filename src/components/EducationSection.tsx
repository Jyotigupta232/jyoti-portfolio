"use client"

import { motion } from "framer-motion"
import { GlassCard } from "@/components/ui/GlassCard"
import { GraduationCap, Calendar } from "lucide-react"

const education = [
    {
        period: "2023 — Present",
        degree: "B.Tech in Computer Science and Engineering",
        institution: "Lovely Professional University",
        grade: "CGPA: 8.27",
        current: true,
    },
    {
        period: "2021 — 2023",
        degree: "Senior Secondary Education (Class XII)",
        institution: "Vidyagyan School, Ghaziabad, Uttar Pradesh",
        grade: "Percentage: 88.2%",
        current: false,
    },
    {
        period: "Apr' 20 — May' 21",
        degree: "Matriculation (Class X)",
        institution: "Vidyagyan School, Ghaziabad, Uttar Pradesh",
        grade: "Percentage: 94.6%",
        current: false,
    },
]

export function EducationSection() {
    return (
        <section id="education" className="py-24 relative z-10">
            <div className="container mx-auto px-6 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center text-gradient pb-2">
                        Education Journey
                    </h2>

                    <div className="relative border-l-2 border-primary/30 pl-8 space-y-10">
                        {education.map((edu, index) => (
                            <motion.div
                                key={edu.degree}
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: index * 0.2 }}
                                className="relative"
                            >
                                {/* Timeline dot */}
                                <div className={`absolute top-6 -left-[41px] w-4 h-4 rounded-full border-4 border-background ${edu.current ? 'bg-primary shadow-[0_0_10px_rgba(139,92,246,0.8)]' : 'bg-primary/50'}`} />

                                <GlassCard className="p-8 hover:scale-[1.02] transition-transform duration-300">
                                    <div className="flex items-start justify-between mb-3">
                                        <div className="flex items-center text-primary text-sm font-semibold">
                                            <Calendar className="w-4 h-4 mr-2" /> {edu.period}
                                        </div>
                                        <span className="text-xs font-semibold text-white bg-primary px-2 py-1 rounded-md">
                                            {edu.grade}
                                        </span>
                                    </div>
                                    <h3 className="text-2xl font-bold text-foreground mb-1">
                                        {edu.degree}
                                    </h3>
                                    <div className="flex items-center text-foreground/70 font-medium">
                                        <GraduationCap className="w-4 h-4 mr-2" /> {edu.institution}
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
