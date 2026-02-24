"use client";

import React, { useState, useEffect } from 'react';

const testimonials = [
    {
        name: "David Chen",
        role: "CTO",
        company: "TechGrowth",
        content: "Pixelcodes transformed our legacy systems into a high-performance cloud architecture. Their engineering precision is unmatched. Highly recommended.",
        logo: "TECHGROWTH"
    },
    {
        name: "Sarah Miller",
        role: "Founder",
        company: "Bloom Digital",
        content: "Working with the AI team was a game-changer. They engineered a intelligent system that cut our operational costs by 40%. Exceptionally talented team.",
        logo: "BLOOM"
    },
    {
        name: "Marcus Wright",
        role: "Director",
        company: "GlobalLogix",
        content: "The attention to detail and proactive communication made this the smoothest development partner experience we've ever had. True professionals.",
        logo: "GLOBALLOGIX"
    }
];

const StarRating = () => {
    return (
        <div className="flex justify-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-3.5 h-3.5 text-[#fbbf24] fill-[#fbbf24]" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
            ))}
        </div>
    );
};

export default function Testimonials() {
    const [activeIndex, setActiveIndex] = useState(0);

    // Auto-slide for the slider effect
    useEffect(() => {
        const timer = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="py-12 md:py-16 bg-[#F2FBF6] relative overflow-hidden" id="testimonials">
            <div className="max-w-[1200px] 2xl:max-w-[1320px] mx-auto px-5 w-full relative z-10">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-8 md:mb-10">
                    <h2 className="mb-4" style={{ fontSize: '32px', fontWeight: 600, letterSpacing: '-0.02em', color: '#000000' }}>
                        Testimonials
                    </h2>
                    <p className="text-base md:text-lg leading-relaxed text-gray-500 max-w-2xl mx-auto font-medium">
                        Global companies trust us to deliver tailored solutions. We go above and beyond to ensure every project is a 5-star experience.
                    </p>
                </div>

                {/* Slider Container */}
                <div className="relative h-[280px] md:h-[320px] w-full overflow-visible">
                    {testimonials.map((item, index) => {
                        // Calculate relative position (-1, 0, 1)
                        let diff = index - activeIndex;
                        if (diff > 1) diff -= testimonials.length;
                        if (diff < -1) diff += testimonials.length;

                        const isActive = diff === 0;
                        const isPrev = diff === -1;
                        const isNext = diff === 1;

                        let style = {};
                        let classes = "absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[800px] transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ";

                        if (isActive) {
                            classes += "opacity-100 scale-100 z-30 translate-x-[-50%]";
                        } else if (isPrev) {
                            classes += "opacity-30 scale-[0.8] z-10 blur-[2px] translate-x-[-120%] lg:translate-x-[-135%]";
                        } else if (isNext) {
                            classes += "opacity-30 scale-[0.8] z-10 blur-[2px] translate-x-[20%] lg:translate-x-[35%]";
                        } else {
                            classes += "opacity-0 scale-75 z-0 translate-x-[-50%]";
                        }

                        return (
                            <div key={index} className={classes}>
                                <div className="bg-white px-8 py-8 md:px-10 md:py-10 rounded-[32px] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.04)] w-full text-center border border-white/50 flex flex-col items-center">
                                    <div className="mb-4 text-xs font-black italic tracking-tighter text-gray-300 opacity-60">
                                        {item.logo}
                                    </div>
                                    <StarRating />
                                    <p className="text-[16px] md:text-[19px] font-medium text-dark/80 leading-[1.6] mb-6 md:mb-8 max-w-2xl mx-auto tracking-tight">
                                        "{item.content}"
                                    </p>
                                    <h4 className="text-[13px] md:text-[14px] font-semibold italic text-gray-400">
                                        {item.role} - {item.name}, {item.company}
                                    </h4>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Dot Indicators */}
                <div className="flex justify-center items-center gap-2 mt-4 md:mt-6 mb-4">
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setActiveIndex(index)}
                            className={`transition-all duration-300 rounded-full ${activeIndex === index
                                ? "w-8 h-2 bg-primary"
                                : "w-2 h-2 bg-gray-200 hover:bg-gray-300"
                                }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
