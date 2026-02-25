import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Book, PenTool } from 'lucide-react';

const research = [
    {
        title: "Human-Centric Innovation and the Transition from Industry 4.0 to 5.0 in SMEs",
        status: "Presented & Under Review (Q1)",
        venue: "Lingaya's Vidyapeeth & J&K Economic Association"
    },
    {
        title: "Sectoral Analysis of Environmental Compliance in India",
        status: "Presented & Under Review",
        venue: "International Conference on Law & Economics"
    }
];

const creative = [
    {
        type: "Novel",
        title: "The Boy: When the Heart Doesn't Speak",
        icon: <Book className="w-5 h-5" />
    },
    {
        type: "Poem Anthology (My Notes App)",
        title: "Told but Untold",
        icon: <PenTool className="w-5 h-5" />
    },
    {
        type: "Poem Anthology (My Notes App)",
        title: "The Silent Echoes",
        icon: <PenTool className="w-5 h-5" />
    }
];

const Publications = () => {
    return (
        <section>
            <div className="mb-10">
                <h2 className="text-3xl font-bold mb-2">Research & Publications</h2>
                <div className="h-1 w-20 bg-primary rounded-full"></div>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <h3 className="text-xl font-bold text-muted-foreground flex items-center gap-2"><FileText className="w-5 h-5" /> Academic Manuscripts</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                        {research.map((item, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -5 }}
                                className="p-6 rounded-2xl bg-card border border-border flex flex-col justify-between h-full hover:shadow-lg transition-all hover:border-primary/40 group"
                            >
                                <div>
                                    <h4 className="font-bold text-lg mb-3 leading-tight group-hover:text-primary transition-colors">{item.title}</h4>
                                    <p className="text-sm text-muted-foreground mb-4">{item.venue}</p>
                                </div>
                                <span className="inline-block px-3 py-1 bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 text-xs font-semibold rounded-full w-fit">
                                    {item.status}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="space-y-6">
                    <h3 className="text-xl font-bold text-muted-foreground flex items-center gap-2"><Book className="w-5 h-5" /> Creative Corner</h3>
                    <div className="bg-gradient-to-br from-primary/10 to-secondary/30 p-6 rounded-2xl border border-primary/20 h-[calc(100%-3rem)] flex flex-col gap-4">
                        {creative.map((item, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ scale: 1.02 }}
                                className="p-4 bg-background/60 backdrop-blur-sm border border-border/50 rounded-xl flex items-start gap-4"
                            >
                                <div className="p-2 bg-primary/10 rounded-lg text-primary shrink-0">
                                    {item.icon}
                                </div>
                                <div>
                                    <h5 className="font-bold text-sm leading-snug">{item.title}</h5>
                                    <p className="text-xs text-muted-foreground mt-1">{item.type}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Publications;
