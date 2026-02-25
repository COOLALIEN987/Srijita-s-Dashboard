import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Users, Award, Mic } from 'lucide-react';

const accomplishments = [
    {
        title: "Best Paper Presenter Award",
        desc: "International Conference (2024)",
        icon: <Award className="w-6 h-6" />
    },
    {
        title: "Hackathons",
        desc: "1st Position (2025), 8th Position (2025), 11th Position (2024)",
        icon: <Trophy className="w-6 h-6" />
    },
    {
        title: "Top 50 Nationwide",
        desc: "National Poetry Competition",
        icon: <Award className="w-6 h-6" />
    },
    {
        title: "Anchoring & Event Hosting",
        desc: "Anchored academic conferences, panel discussions, college fests, and startup events",
        icon: <Mic className="w-6 h-6" />
    },
    {
        title: "Community & Leadership",
        desc: "Active volunteer in CSR and CMS initiatives. Member of PES Linguista Club, The Grimms Reader Club",
        icon: <Users className="w-6 h-6" />
    }
];

const Extracurriculars = () => {
    return (
        <section>
            <div className="mb-10">
                <h2 className="text-3xl font-bold mb-2">Extracurriculars & Achievements</h2>
                <div className="h-1 w-20 bg-primary rounded-full"></div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {accomplishments.map((acc, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ y: -5, scale: 1.01 }}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: i * 0.1 }}
                        className="p-6 bg-card border border-border rounded-2xl shadow-sm hover:shadow-md transition-all group flex flex-col gap-4"
                    >
                        <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                            {acc.icon}
                        </div>
                        <div>
                            <h3 className="font-bold text-lg mb-1">{acc.title}</h3>
                            <p className="text-muted-foreground text-sm leading-relaxed">{acc.desc}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Extracurriculars;
