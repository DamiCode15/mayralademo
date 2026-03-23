import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import AnimatedLogo from './AnimatedLogo';

const navItems = [
    { name: 'Galería', href: '#galeria' },
    { name: 'Intención', href: '#intencion' },
    { name: 'Historia', href: '#historia' },
    { name: 'Contacto', href: '#contacto' },
];

export default function LiquidNavbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { scrollY } = useScroll();

    // Smooth transform for the barrel effect strength based on scroll
    const scrollSpring = useSpring(scrollY, { stiffness: 100, damping: 30 });
    const widthRaw = useTransform(scrollSpring, [0, 100], [90, 80]); // Example: changing width on scroll

    // Barrel distortion simulation using CSS variables and complex shadows
    const barrelStyle = {
        background: 'rgba(255, 255, 255, 0.05)', // Very transparent
        backdropFilter: 'blur(6px) saturate(120%)',
        WebkitBackdropFilter: 'blur(6px) saturate(120%)', // Consistency
        boxShadow: `
            0 10px 40px rgba(0,0,0,0.1),
            inset 0 0 0 1px rgba(255,255,255,0.1),
            inset 0 0 20px 2px rgba(255,255,255,0.05)
        `,
        // Creating the refraction edge effect
        border: '0.5px solid rgba(255,255,255,0.15)',
    };

    return (
        <>
            {/* SVG Filter for distortion if needed, though backdrop-filter is clearer for glass */}
            <svg style={{ position: 'absolute', width: 0, height: 0 }}>
                <defs>
                    <filter id="liquid-distortion">
                        <feTurbulence type="fractalNoise" baseFrequency="0.01" numOctaves="3" result="noise" />
                        <feDisplacementMap in="SourceGraphic" in2="noise" scale="10" />
                    </filter>
                </defs>
            </svg>

            <header className="fixed top-6 left-0 right-0 z-50 flex justify-center pointer-events-none">
                <motion.div
                    className={`pointer-events-auto relative mx-auto transition-all duration-500 ease-out`}
                    initial={{ y: -100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    style={{
                        padding: '0.5rem',
                    }}
                >
                    {/* The "Glass" Container */}
                    <motion.div
                        className={`
                            relative overflow-hidden flex flex-col
                            ${isMobileMenuOpen ? 'rounded-3xl' : 'rounded-full'}
                        `}
                        style={{
                            ...barrelStyle,
                        }}
                        layout
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    >
                        {/* Highlights/Reflections for "Barrel" Look */}
                        <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0_2px_15px_rgba(255,255,255,0.5)] z-0" />
                        <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-white/60 to-transparent z-0 opacity-50" />
                        <div className="absolute bottom-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent z-0 opacity-30" />

                        {/* Top Bar Content */}
                        <div className={`relative z-10 flex items-center justify-between px-3 md:px-4 py-2 transition-all ${isMobileMenuOpen ? 'w-[90vw] md:w-[600px]' : 'gap-4 md:gap-6 w-fit min-w-[300px] md:min-w-[320px]'}`}>

                            {/* Logo */}
                            <a href="/" className="flex items-center gap-3 group relative shrink-0">
                                <div className="relative">
                                    <div className="absolute inset-0 bg-white/20 blur-md rounded-full group-hover:bg-white/40 transition-all opacity-0 group-hover:opacity-100" />
                                    <AnimatedLogo className="w-10 h-10 relative z-10 group-hover:scale-110 transition-transform duration-300" />
                                </div>
                                <span className="text-xl font-serif font-bold text-primary hidden sm:block drop-shadow-sm">
                                    Daphne<span className="text-dark">Mailen</span>
                                </span>
                            </a>

                            {/* Desktop Nav */}
                            {!isMobileMenuOpen && (
                                <nav className="hidden md:flex items-center gap-1">
                                    {navItems.map((item) => (
                                        <a
                                            key={item.name}
                                            href={item.href}
                                            className="relative px-4 py-2 text-dark/80 hover:text-primary transition-colors font-medium text-sm group"
                                        >
                                            <span className="relative z-10">{item.name}</span>
                                            {/* Hover "Liquid" Bubble */}
                                            <motion.span
                                                className="absolute inset-0 rounded-full bg-white/30 -z-0 scale-0 group-hover:scale-100 transition-transform duration-300 origin-center"
                                                style={{ backdropFilter: 'blur(4px)' }}
                                            />
                                        </a>
                                    ))}
                                    <a
                                        href="#contacto"
                                        className="ml-2 bg-primary/90 hover:bg-primary text-white px-5 py-2 rounded-full transition-all text-sm font-medium shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5"
                                    >
                                        Pedir Ahora
                                    </a>
                                </nav>
                            )}

                            {/* Mobile Toggle */}
                            <button
                                className="md:hidden text-dark p-2 rounded-full hover:bg-white/20 transition-colors"
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            >
                                <motion.div animate={isMobileMenuOpen ? "open" : "closed"}>
                                    {isMobileMenuOpen ? (
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    ) : (
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                        </svg>
                                    )}
                                </motion.div>
                            </button>
                        </div>

                        {/* Mobile Menu Content */}
                        <AnimatePresence>
                            {isMobileMenuOpen && (
                                <motion.nav
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="flex flex-col space-y-2 pt-2 pb-6 px-4 md:hidden"
                                >
                                    <div className="h-px w-full bg-black/5 mx-auto my-2" />
                                    {navItems.map((item) => (
                                        <a
                                            key={item.name}
                                            href={item.href}
                                            className="text-dark/80 hover:text-primary hover:bg-white/30 p-3 rounded-xl transition-all font-medium text-center text-lg shadow-sm"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            {item.name}
                                        </a>
                                    ))}
                                    <a
                                        href="#contacto"
                                        className="mt-2 bg-primary text-white p-3 rounded-xl hover:bg-primary/90 transition-colors text-center font-bold shadow-md"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        Pedir Ahora
                                    </a>
                                </motion.nav>
                            )}
                        </AnimatePresence>

                    </motion.div>
                </motion.div>
            </header>
        </>
    );
}
