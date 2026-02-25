import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

const data = [
    { subject: 'R Software', A: 85, fullMark: 100 },
    { subject: 'JMP', A: 80, fullMark: 100 },
    { subject: 'Canva', A: 95, fullMark: 100 },
    { subject: 'Adv. Excel', A: 90, fullMark: 100 },
    { subject: 'Tableau', A: 85, fullMark: 100 },
    { subject: 'MS Office', A: 95, fullMark: 100 },
];

const softSkills = [
    "Analytical Writing",
    "Creative Writing",
    "Public Speaking",
    "Economic Research",
    "Qualitative Coding",
    "Literature Review"
];

const SkillsRadar = () => {
    return (
        <section>
            <div className="mb-10">
                <h2 className="text-3xl font-bold mb-2">Skills & Toolkit</h2>
                <div className="h-1 w-20 bg-primary rounded-full"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-center bg-card p-8 rounded-3xl border border-border shadow-sm">

                <div className="h-[350px] w-full relative">
                    <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
                            <PolarGrid stroke="hsl(var(--border))" />
                            <PolarAngleAxis dataKey="subject" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                            <Radar name="Skills" dataKey="A" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.3} />
                        </RadarChart>
                    </ResponsiveContainer>
                </div>

                <div className="space-y-8">
                    <div>
                        <h3 className="text-xl font-bold mb-4">Soft Skills & Research</h3>
                        <div className="flex flex-wrap gap-3">
                            {softSkills.map((skill, i) => (
                                <motion.span
                                    key={i}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg font-medium text-sm border border-border/50 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all cursor-default"
                                >
                                    {skill}
                                </motion.span>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-xl font-bold mb-4">Languages</h3>
                        <p className="text-muted-foreground leading-relaxed">
                            English, Hindi, Kannada, Bengali, Malayalam, French
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default SkillsRadar;
