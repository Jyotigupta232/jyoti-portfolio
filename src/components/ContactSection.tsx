"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/Button"
import { GlassCard } from "@/components/ui/GlassCard"
import { Github, Linkedin, Mail, Send, Loader2 } from "lucide-react"
import Link from "next/link"
import { sendContactMessage } from "@/app/actions/contact"

export function ContactSection() {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)

        try {
            const result = await sendContactMessage(formData)
            if (result.success) {
                alert(result.message)
                setFormData({ name: "", email: "", message: "" })
            }
        } catch (error) {
            alert("Something went wrong. Please try again later.")
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <section id="contact" className="py-24 relative z-10 bg-gradient-to-t from-primary/10 to-transparent">
            <div className="container mx-auto px-6 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-12"
                >
                    {/* Left Side: Text and Socials */}
                    <div className="flex flex-col">
                        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gradient">
                            Let&apos;s Connect
                        </h2>
                        <p className="text-lg text-foreground/70 mb-10 leading-relaxed">
                            I am always open to discussing new projects, creative ideas, or opportunities to be part of your visions. Feel free to reach out to me!
                        </p>

                        <div className="flex items-center gap-6 mb-12">
                            <Button variant="outline" size="lg" asChild className="glass hover:bg-white/10 w-14 h-14 rounded-full p-0">
                                <Link href="https://github.com/Jyotigupta232" target="_blank">
                                    <Github size={24} />
                                    <span className="sr-only">GitHub</span>
                                </Link>
                            </Button>
                            <Button variant="outline" size="lg" asChild className="glass hover:bg-white/10 w-14 h-14 rounded-full p-0">
                                <Link href="https://www.linkedin.com/in/jyoti-gupta243/" target="_blank">
                                    <Linkedin size={24} />
                                    <span className="sr-only">LinkedIn</span>
                                </Link>
                            </Button>
                            <Button variant="outline" size="lg" asChild className="glass hover:bg-white/10 w-14 h-14 rounded-full p-0">
                                <Link href="mailto:jyoti26jyoti31@gmail.com">
                                    <Mail size={24} />
                                    <span className="sr-only">Email</span>
                                </Link>
                            </Button>
                        </div>

                        <div className="mt-auto text-sm text-foreground/50 hidden md:block">
                            © {new Date().getFullYear()} Jyoti Gupta. All rights reserved.
                        </div>
                    </div>

                    {/* Right Side: Contact Form */}
                    <GlassCard className="p-8 border-t-2 border-t-primary/30">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium mb-2 text-foreground/80">
                                    Your Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    required
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                    placeholder="John Doe"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium mb-2 text-foreground/80">
                                    Your Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    required
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                    placeholder="john@example.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium mb-2 text-foreground/80">
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    required
                                    rows={4}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                                    placeholder="Tell me about your project..."
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                />
                            </div>
                            <Button type="submit" variant="glow" className="w-full group" disabled={isSubmitting}>
                                {isSubmitting ? (
                                    <>
                                        Sending...
                                        <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                                    </>
                                ) : (
                                    <>
                                        Send Message
                                        <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                    </>
                                )}
                            </Button>
                        </form>
                    </GlassCard>

                    <div className="text-sm text-foreground/50 md:hidden text-center mt-8">
                        © {new Date().getFullYear()} Jyoti Gupta. All rights reserved.
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
