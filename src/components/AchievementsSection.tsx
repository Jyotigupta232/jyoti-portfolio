"use client"

import { motion } from "framer-motion"
import { GlassCard } from "@/components/ui/GlassCard"
import { Trophy, Code2 } from "lucide-react"

export function AchievementsSection() {
    return (
        <section id="achievements" className="py-24 relative z-10">
            <div className="container mx-auto px-6 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center text-gradient">
                        Achievements
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        >
                            <GlassCard className="flex flex-col items-center justify-center p-12 text-center relative overflow-hidden group">
                                <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <Code2 className="h-20 w-20 text-yellow-500 mb-6 drop-shadow-[0_0_15px_rgba(234,179,8,0.5)] group-hover:scale-110 transition-transform" />
                                <h3 className="text-3xl font-extrabold text-foreground mb-2">
                                    200+
                                </h3>
                                <p className="text-lg text-foreground/80 font-medium">
                                    Coding Problems Solved
                                </p>
                            </GlassCard>
                        </motion.div>

                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        >
                            <GlassCard className="flex flex-col items-center justify-center p-12 text-center relative overflow-hidden group">
                                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <Trophy className="h-20 w-20 text-purple-500 mb-6 drop-shadow-[0_0_15px_rgba(168,85,247,0.5)] group-hover:scale-110 transition-transform" />
                                <h3 className="text-3xl font-extrabold text-foreground mb-2">
                                    5th Place
                                </h3>
                                <p className="text-lg text-foreground/80 font-medium">
                                    CTF Hackathon
                                </p>
                            </GlassCard>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
