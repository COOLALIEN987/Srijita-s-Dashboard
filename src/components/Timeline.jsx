import React from 'react';
import { motion } from 'framer-motion';

const experiences = [
    {
        role: "SEO and Business Analyst",
        company: "Unleashify",
        period: "01/2026 – Present",
        desc: "Keyword research, on-page SEO, and monitored Google Analytics. Supported decision-making through data analysis."
    },
    {
        role: "Campus Intrapreneur",
        company: "TimBuckDo",
        period: "08/2025 – Present",
        desc: "Promoted gig opportunities, onboarded peers, and supported brand-building on campus."
    },
    {
        role: "Research Intern",
        company: "CESS",
        period: "06/2025 – 11/2025",
        desc: "Conducted literature reviews on Bharatiya management principles and Indian Knowledge Systems (IKS)."
    },
    {
        role: "Content Writer",
        company: "Earth 5r",
        period: "01/2025 – 03/2025",
        desc: "Promoted environmental awareness, focusing on tree plantation and sustainability initiatives."
    },
    {
        role: "Fundraising Intern",
        company: "Pawzz",
        period: "11/2024 – 01/2025",
        desc: "Raised funds to support daily meals for 350+ stray dogs under the Fresh Food Initiative."
    },
    {
        role: "Script Writer",
        company: "Writer's Site",
        period: "03/2024 – 08/2024",
        desc: "Developed scripts optimized for visual storytelling and wrote blogs for social media platforms."
    }
];

const Timeline = () => {
    return (
        <section>
            <div className="mb-10">
                <h2 className="text-3xl font-bold mb-2">Professional Experience</h2>
                <div className="h-1 w-20 bg-primary rounded-full"></div>
            </div>

            <div className="relative border-l-2 border-border ml-3 md:ml-6 space-y-12 pb-4">
                {experiences.map((exp, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.5, delay: idx * 0.1 }}
                        className="relative pl-8 md:pl-12 group"
                    >
                        <div className="absolute w-4 h-4 bg-background border-2 border-primary rounded-full -left-[9px] top-1.5 group-hover:bg-primary transition-colors"></div>

                        <div className="p-6 rounded-2xl bg-card border border-border shadow-sm hover:shadow-md transition-shadow group-hover:border-primary/30">
                            <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-2">
                                <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                                <span className="text-sm font-medium px-3 py-1 bg-secondary text-secondary-foreground rounded-full w-fit">
                                    {exp.period}
                                </span>
                            </div>
                            <p className="text-primary font-medium mb-3">{exp.company}</p>
                            <p className="text-muted-foreground leading-relaxed">{exp.desc}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Timeline;
