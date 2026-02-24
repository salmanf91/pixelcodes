"use client";

import Link from "next/link";

export default function CTA() {
    return (
        <section className="relative py-12 md:py-16 lg:py-20 bg-dark overflow-hidden" id="cta" style={{ background: 'linear-gradient(135deg, #0a1628 0%, #112b72 50%, #1a3a8a 100%)' }}>
            {/* Decorative gradient orbs */}
            <div className="absolute w-[400px] h-[400px] bg-primary/15 blur-[120px] rounded-full -top-20 -left-20 animate-blob"></div>
            <div className="absolute w-[350px] h-[350px] bg-blue-500/10 blur-[100px] rounded-full -bottom-16 -right-16 animate-blob" style={{ animationDelay: '2s' }}></div>
            <div className="absolute w-[200px] h-[200px] bg-primary/10 blur-[80px] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-blob" style={{ animationDelay: '4s' }}></div>

            {/* Subtle grid pattern overlay */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)`,
                    backgroundSize: '40px 40px',
                }}
            ></div>

            <div className="relative z-10 max-w-[1200px] 2xl:max-w-[1320px] mx-auto px-5 w-full text-center">
                {/* Accent label */}
                <div className="inline-flex items-center gap-2 mb-6">
                    <span className="w-8 h-[2px] bg-primary"></span>
                    <span className="text-primary font-bold text-sm uppercase tracking-[0.2em]">Let&apos;s Build Together</span>
                    <span className="w-8 h-[2px] bg-primary"></span>
                </div>

                {/* Main heading */}
                <h2 className="mb-4 lg:mb-6" style={{ fontSize: '30px', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.3, color: '#ffffff' }}>
                    Imagine. Engineer. Transform.
                </h2>

                {/* Description lines */}
                <p className="text-lg md:text-xl lg:text-2xl text-gray-300 font-normal leading-relaxed max-w-2xl mx-auto mb-2">
                    We transform ideas into scalable, intelligent digital solutions.
                </p>
                <p className="text-base md:text-lg text-gray-400 font-normal leading-relaxed max-w-xl mx-auto mb-8 lg:mb-10">
                    Get a free discovery session and consulting to start your project today.
                </p>

                {/* CTA Button */}
                <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2 px-7 py-3 bg-primary text-white font-bold text-sm md:text-base tracking-wider rounded-full border-2 border-primary transition-all duration-300 hover:bg-white hover:border-primary hover:text-primary uppercase"
                >
                    <span>LET&apos;S TALK</span>
                    <svg
                        className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                        viewBox="0 0 20 20"
                        fill="none"
                    >
                        <path d="M4 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>

                </Link>
            </div>
        </section>
    );
}
