import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Phone, BookOpen, Trophy, GraduationCap } from 'lucide-react';

const Hero = () => {
    return (
        <section className="py-12 md:py-20 flex flex-col md:flex-row items-center gap-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex-1 space-y-6"
            >
                <div className="space-y-2">
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
                        Srijita Ganguly
                    </h1>
                    <p className="text-xl md:text-2xl text-muted-foreground font-medium">
                        Economics Scholar, Researcher, & Author.
                    </p>
                </div>

                <p className="text-lg max-w-2xl leading-relaxed">
                    BSc. Economics (Honours) student at PES University bridging analytical rigor with creative storytelling to drive impactful research and business outcomes.
                </p>

                <div className="flex flex-wrap gap-4 pt-2">
                    <a href="mailto:srijitaganguly14@gmail.com" className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium">
                        <Mail className="w-4 h-4" /> Email Me
                    </a>
                    <a href="https://linkedin.com/in/srijita-ganguly-73550a1bb" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors font-medium border border-border">
                        <Linkedin className="w-4 h-4" /> LinkedIn
                    </a>
                    <a href="tel:+9107975291345" className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors font-medium border border-border">
                        <Phone className="w-4 h-4" /> +91 79752 91345
                    </a>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="w-full md:w-1/3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-4"
            >
                <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex items-center gap-4 hover:border-primary/50 transition-colors group">
                    <div className="p-3 bg-primary/10 rounded-xl text-primary group-hover:scale-110 transition-transform"><GraduationCap className="w-6 h-6" /></div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">CGPA</p>
                        <p className="text-2xl font-bold">8.5</p>
                        <p className="text-xs text-muted-foreground">PES University</p>
                    </div>
                </div>
                <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex items-center gap-4 hover:border-primary/50 transition-colors group">
                    <div className="p-3 bg-primary/10 rounded-xl text-primary group-hover:scale-110 transition-transform"><Trophy className="w-6 h-6" /></div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">Hackathons</p>
                        <p className="text-2xl font-bold">3</p>
                        <p className="text-xs text-muted-foreground">Top Finishes</p>
                    </div>
                </div>
                <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex items-center gap-4 hover:border-primary/50 transition-colors group">
                    <div className="p-3 bg-primary/10 rounded-xl text-primary group-hover:scale-110 transition-transform"><BookOpen className="w-6 h-6" /></div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">Publications</p>
                        <p className="text-2xl font-bold">5+</p>
                        <p className="text-xs text-muted-foreground">Novels, Poems & Research</p>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
