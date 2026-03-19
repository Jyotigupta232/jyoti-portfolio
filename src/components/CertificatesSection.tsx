"use client"

import { motion } from "framer-motion"
import { GlassCard } from "@/components/ui/GlassCard"
import { ExternalLink, Award, Calendar } from "lucide-react"
import { Button } from "@/components/ui/Button"
import Image from "next/image"

const certificates = [
    {
        name: "Google Cloud Gen AI",
        issuer: "Google",
        date: "2025",
        link: "https://drive.google.com/file/d/1Hv6hj27diI-SO95xRS4pliup4jKR_kn_/view",
        image: "/certificates/googlecloud.png",
    },
    {
        name: "IBM SQL Data Science",
        issuer: "IBM",
        date: "2025",
        link: "https://drive.google.com/file/d/1T3O6xB5yk9yse_bqnbVnCPIGlYSYvNsP/view",
        image: "/certificates/ibm.png",
    },
    {
        name: "NPTEL Cloud Computing",
        issuer: "NPTEL",
        date: "2025",
        link: "https://drive.google.com/file/d/1RyzNNebfYr49PlJlojAo_lirgaC9tmga/view",
        image: "/certificates/nptel j.png",
    },
    {
        name: "Skillcraft Data Science Internship",
        issuer: "Skillcraft",
        date: "2025",
        link: "https://drive.google.com/file/d/1oPbkM-3f1f-receZaLHe-7dIZR4edc8B/view",
        image: "/certificates/skillcraft.png",
    },
]

export function CertificatesSection() {
    return (
        <section id="certificates" className="py-24 relative z-10">
            <div className="container mx-auto px-6 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center text-gradient pb-2">
                        Certificates
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {certificates.map((cert, index) => (
                            <motion.div
                                key={cert.name}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="h-full"
                            >
                                <GlassCard className="group overflow-hidden p-0 border border-white/10 hover:border-primary/40 transition-all duration-500 h-full flex flex-col bg-[#161821]/80 backdrop-blur-md">
                                    {/* Top: Certificate image */}
                                    <div className="relative w-full h-56 sm:h-64 overflow-hidden bg-black/30 shrink-0">
                                        <Image
                                            src={cert.image}
                                            alt={cert.name}
                                            fill
                                            className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                        />
                                    </div>

                                    {/* Bottom: Info panel */}
                                    <div className="flex flex-col flex-1 p-6 sm:p-8">
                                        {/* Issuer badge */}
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-xl bg-primary/20 border border-primary/30">
                                                <Award className="h-4 w-4 text-primary" />
                                            </div>
                                            <span className="text-sm font-bold tracking-widest uppercase text-foreground">{cert.issuer}</span>
                                        </div>

                                        {/* Title */}
                                        <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-8 group-hover:text-primary transition-colors leading-tight flex-1">
                                            {cert.name}
                                        </h3>

                                        {/* Footer: year + link */}
                                        <div className="flex items-center justify-between mt-auto">
                                            <span className="text-xs font-semibold text-foreground/50 bg-white/5 px-4 py-1.5 rounded-full border border-white/10">
                                                {cert.date}
                                            </span>
                                            <a
                                                href={cert.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 transition-colors group/link"
                                            >
                                                Certificate
                                                <ExternalLink className="h-4 w-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                                            </a>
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
