"use client";

import React from 'react';
import Link from 'next/link';

const processSteps = [
    {
        number: "01",
        title: "Discovery & Strategy",
        description: "We dive deep into your vision, target audience, and market landscape to define a clear roadmap for success.",
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
        ),
        color: "bg-blue-500"
    },
    {
        number: "02",
        title: "Design & Architecture",
        description: "Crafting intuitive user experiences and robust technical architectures that are built to scale from day one.",
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
            </svg>
        ),
        color: "bg-primary"
    },
    {
        number: "03",
        title: "Agile Engineering",
        description: "Turning designs into reality with clean, efficient code through rapid development cycles and continuous testing.",
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
        ),
        color: "bg-purple-500"
    },
    {
        number: "04",
        title: "Launch & Growth",
        description: "Seamless deployment followed by ongoing optimization and support to ensure your product thrives in the wild.",
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z" />
            </svg>
        ),
        color: "bg-orange-500"
    }
];

export default function Process() {
    return (
        <section className="py-20 md:py-28 bg-white overflow-hidden" id="process">
            <div className="max-w-[1200px] 2xl:max-w-[1320px] mx-auto px-5 w-full">

                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
                    <span className="text-primary font-bold uppercase text-[10px] tracking-[0.3em] mb-4 block">Our Methodology</span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight text-dark mb-6 leading-[1.15]">
                        How We Bring Your <br />
                        <span className="text-gray-400">Ideas to Reality.</span>
                    </h2>
                    <p className="text-gray-500 text-base md:text-lg leading-relaxed">
                        A systematic, engineering-first approach designed to maximize speed without compromising on quality or scalability.
                    </p>
                </div>

                {/* Steps Container */}
                <div className="relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden lg:block absolute top-1/2 left-0 w-full h-[1px] bg-gray-100 -translate-y-1/2 z-0"></div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 relative z-10">
                        {processSteps.map((step, idx) => (
                            <div key={idx} className="group flex flex-col items-center text-center">
                                {/* Icon & Number Circle */}
                                <div className="relative mb-8">
                                    <div className="w-20 h-20 rounded-[2rem] bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-dark group-hover:text-white group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500 ease-out shadow-sm group-hover:shadow-2xl group-hover:shadow-dark/20 relative z-10">
                                        {step.icon}
                                    </div>

                                    {/* Number Tag */}
                                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-white border border-gray-100 flex items-center justify-center shadow-md z-20 overflow-hidden group-hover:border-primary transition-colors">
                                        <span className="text-[11px] font-bold text-dark group-hover:text-primary transition-colors">{step.number}</span>
                                    </div>

                                    {/* Pulse Effect */}
                                    <div className={`absolute inset-0 ${step.color} opacity-0 group-hover:opacity-10 rounded-[2rem] blur-xl transition-opacity duration-500`}></div>
                                </div>

                                {/* Content */}
                                <div className="space-y-4 px-4">
                                    <h4 className="text-xl font-bold text-dark group-hover:text-primary transition-colors duration-300">
                                        {step.title}
                                    </h4>
                                    <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-600 transition-colors">
                                        {step.description}
                                    </p>
                                </div>

                                {/* Arrow (Mobile/Tablet) */}
                                {(idx < 3) && (
                                    <div className="md:hidden mt-8 text-gray-200">
                                        <svg className="w-6 h-6 mx-auto animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                                        </svg>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Tech-First Commitment Callout */}
                <div className="mt-12 md:mt-16 p-8 rounded-[2.5rem] bg-[#f8fafc] border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left transition-all hover:shadow-xl hover:shadow-gray-200/50 duration-500">
                    <div className="max-w-md">
                        <h5 className="text-dark font-bold text-lg mb-2">Built for the future.</h5>
                        <p className="text-gray-500 text-sm">We leverage a modular engineering DNA to ensure your product remains agile, scalable, and technically superior.</p>
                    </div>
                    <div className="flex gap-4 items-center">
                        <div className="flex -space-x-3">
                            {[
                                <svg key="1" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
                                <svg key="2" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
                                <svg key="3" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.823.362l-1.178.944a2 2 0 01-3.125-1.223V5.838c0-1.1.9-2 2-2h1.44c1.1 0 2 .9 2 2v10.162" /></svg>
                            ].map((icon, i) => (
                                <div key={i} className="w-12 h-12 rounded-full border-2 border-white bg-white text-dark flex items-center justify-center shadow-sm z-10">
                                    {icon}
                                </div>
                            ))}
                        </div>
                        <div className="flex flex-col justify-center ml-2">
                            <span className="text-dark font-bold text-sm">Core Engineering</span>
                            <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Pillars of Quality</span>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
