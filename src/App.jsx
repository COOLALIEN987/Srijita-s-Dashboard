import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Timeline from './components/Timeline';
import SkillsRadar from './components/SkillsRadar';
import Publications from './components/Publications';
import Extracurriculars from './components/Extracurriculars';
import { Moon, Sun } from 'lucide-react';

function App() {
    const [darkMode, setDarkMode] = useState(true);

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [darkMode]);

    return (
        <div className="min-h-screen font-sans selection:bg-primary/30">
            <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-background/80 border-b border-border">
                <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                    <span className="font-bold text-xl tracking-tight">SG.</span>
                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        className="p-2 rounded-full hover:bg-secondary transition-colors"
                    >
                        {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                    </button>
                </div>
            </nav>

            <main className="pt-24 pb-16 px-6 max-w-6xl mx-auto space-y-24">
                <Hero />
                <Timeline />
                <SkillsRadar />
                <Publications />
                <Extracurriculars />
            </main>

            <footer className="border-t border-border py-8 text-center text-muted-foreground">
                <p>© {new Date().getFullYear()} Srijita Ganguly. All rights reserved.</p>
            </footer>
        </div>
    );
}

export default App;
