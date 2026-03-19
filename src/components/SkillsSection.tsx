"use client"

import { motion } from "framer-motion"
import { GlassCard } from "@/components/ui/GlassCard"
import { 
    Code2, 
    Layout, 
    Database, 
    Wrench, 
    Cpu
} from "lucide-react"

const skillCategories = [
    {
        title: "Languages",
        icon: <Code2 className="w-5 h-5 text-cyan-400" />,
        skills: [
            { name: "C++", color: "bg-blue-400" },
            { name: "Python", color: "bg-green-500" },
            { name: "Java", color: "bg-orange-500" },
        ]
    },
    {
        title: "Tools & Platforms",
        icon: <Wrench className="w-5 h-5 text-cyan-400" />,
        skills: [
            { name: "MySQL", color: "bg-blue-500" },
            { name: "Git", color: "bg-orange-600" },
            { name: "GitHub", color: "bg-white" },
            { name: "VS Code", color: "bg-blue-400" },
            { name: "Jupyter Notebook", color: "bg-orange-400" },
            { name: "MS Excel", color: "bg-green-600" },
        ]
    },
    {
        title: "Core CS Fundamentals",
        icon: <Cpu className="w-5 h-5 text-cyan-400" />,
        skills: [
            { name: "DBMS", color: "bg-gray-300" },
            { name: "OS", color: "bg-gray-300" },
            { name: "CN", color: "bg-gray-300" },
            { name: "SQL", color: "bg-blue-400" },
            { name: "OOPs", color: "bg-gray-300" },
        ]
    }
]

export function SkillsSection() {
    return (
        <section id="skills" className="py-24 relative z-10">
            <div className="container mx-auto px-6 max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center text-gradient pb-2">
                        Tech Stack & Skills
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {skillCategories.map((category, index) => (
                            <motion.div
                                key={category.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="h-full"
                            >
                                <GlassCard className="h-full p-8 bg-[#161821]/80 hover:border-primary/40 transition-all duration-300 border border-white/5">
                                    <div className="flex items-center gap-4 mb-8">
                                        <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
                                            {category.icon}
                                        </div>
                                        <h3 className="text-xl font-bold text-foreground">
                                            {category.title}
                                        </h3>
                                    </div>
                                    
                                    <div className="flex flex-wrap gap-3">
                                        {category.skills.map(skill => (
                                            <div 
                                                key={skill.name} 
                                                className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-black/40 border border-white/5 hover:border-white/10 transition-colors cursor-default"
                                            >
                                                <div className={`w-1.5 h-1.5 rounded-full ${skill.color} shadow-sm`} />
                                                <span className="text-sm font-medium text-foreground/90">{skill.name}</span>
                                            </div>
                                        ))}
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
