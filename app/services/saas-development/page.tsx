"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import CTA from '@/components/CTA/CTA';
import { Cloud, Cpu, Database, Shield, Zap, BarChart, CircleCheck, RefreshCw, Layers } from '@/components/Icons';

const services = [
    {
        title: "Custom SaaS Application Development",
        desc: "Design and develop cloud-native solutions that are secure, scalable, and performance-driven tailored to your business needs.",
        icon: <Cpu size={24} />,
        metric: "01 / ENGINEERING"
    },
    {
        title: "Multi-Tenant Architecture",
        desc: "Serve multiple customers with secure, isolated data and controlled costs using high-availability SaaS platforms.",
        icon: <Layers size={24} />,
        metric: "02 / SCALABILITY"
    },
    {
        title: "Cloud Native Development",
        desc: "Built on AWS, Azure, and Google Cloud for resilience and global performance, ensuring your product grows seamlessly.",
        icon: <Cloud size={24} />,
        metric: "03 / INFRASTRUCTURE"
    },
    {
        title: "Security & Compliance",
        desc: "Enterprise-level protections meeting GDPR, HIPAA, and SOC 2 standards to earn customer confidence and trust.",
        icon: <Shield size={24} />,
        metric: "04 / TRUST"
    },
    {
        title: "Analytics & Reporting",
        desc: "Interactive dashboards and BI integrations to analyze user engagement, subscription metrics, and revenue trends.",
        icon: <BarChart size={24} />,
        metric: "05 / INSIGHTS"
    },
    {
        title: "Product Modernization",
        desc: "Transform legacy software into scalable SaaS using cloud-native technologies, microservices, and modern APIs.",
        icon: <RefreshCw size={24} />,
        metric: "06 / EVOLUTION"
    }
];

export default function SaaSDevelopment() {
    return (
        <div className="bg-white min-h-screen">
            {/* HERO SECTION */}
            <section className="pt-24 pb-20 md:pt-32 md:pb-24 bg-white relative overflow-hidden border-b border-gray-100">
                {/* Clean Architectural Background */}
                <div className="absolute inset-0 pointer-events-none opacity-[0.02]">
                    <div className="absolute top-0 left-1/4 w-[1px] h-full bg-dark"></div>
                    <div className="absolute top-0 left-3/4 w-[1px] h-full bg-dark"></div>
                </div>

                <div className="max-w-[1200px] 2xl:max-w-[1320px] mx-auto px-5 relative z-10 text-center">
                    <div className="inline-flex items-center justify-center gap-4 mb-10 text-[10px] uppercase font-bold tracking-[0.4em] text-gray-400">
                        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                        <span className="w-6 h-[1px] bg-gray-200"></span>
                        <span className="text-dark tracking-[0.2em]">SaaS Development</span>
                    </div>

                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="text-3xl md:text-5xl lg:text-[48px] font-medium text-dark tracking-[-0.04em] leading-[1.1] mb-8">
                            Scalable. Cloud-Native. <br />
                            <span className="text-gray-400">SaaS Engineering.</span>
                        </h1>

                        <div className="w-12 h-1 bg-primary mx-auto mb-10"></div>

                        <p className="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto leading-relaxed font-light">
                            Pixelcode partners with startups and enterprises to build high-availability SaaS applications designed for global growth.
                        </p>
                    </div>

                    <div className="mt-16 animate-bounce opacity-25">
                        <svg className="w-6 h-6 mx-auto text-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        </svg>
                    </div>
                </div>
            </section>

            {/* STRATEGIC MANIFESTO SECTION - GLASS GREEN THEME */}
            <section className="py-24 bg-[#f4fcf9] relative overflow-hidden border-y border-emerald-100">
                {/* Subtle Glass Blur Decorative Shapes */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -mr-48 -mt-48"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -ml-48 -mb-48"></div>

                <div className="max-w-[1200px] 2xl:max-w-[1320px] mx-auto px-5 w-full relative z-10">
                    <div className="text-center max-w-4xl mx-auto mb-10">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-dark tracking-tight leading-tight mb-8">
                            Engineering <span className="text-gray-400">Multi-Tenancy.</span>
                        </h2>
                        <p className="text-xl md:text-2xl text-dark leading-relaxed font-light max-w-4xl mx-auto">
                            Leveraging deep experience in <span className="font-bold text-primary">multi-tenant architecture</span> and modern cloud platforms to deliver secure, high-performing SaaS solutions.
                        </p>
                    </div>

                    <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24 mt-16">
                        {/* LHS: The Image */}
                        <div className="lg:w-1/4 flex justify-center">
                            <div className="relative group">
                                <div className="absolute inset-0 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-all duration-700"></div>
                                <Image
                                    src="/images/saas-development.png"
                                    alt="SaaS Architecture"
                                    width={300}
                                    height={300}
                                    className="relative z-10 opacity-20 grayscale brightness-110 group-hover:opacity-40 transition-all duration-700 group-hover:scale-105"
                                />
                            </div>
                        </div>

                        {/* RHS: The Execution Boxes */}
                        <div className="lg:w-3/4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="p-8 bg-white/70 backdrop-blur-md border border-white/50 rounded-3xl shadow-sm hover:shadow-md transition-all">
                                    <h4 className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-4">SaaS Engineering_</h4>
                                    <p className="text-gray-500 text-sm md:text-base leading-relaxed font-light">
                                        From custom SaaS platforms to API integrations, we deliver compliant solutions adhering to GDPR, HIPAA, and SOC 2 standards while ensuring reliable web and mobile experiences.
                                    </p>
                                </div>
                                <div className="p-8 bg-white/70 backdrop-blur-md border border-white/50 rounded-3xl shadow-sm hover:shadow-md transition-all">
                                    <h4 className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-4">Strategy & Scale_</h4>
                                    <p className="text-gray-500 text-sm md:text-base leading-relaxed font-light">
                                        We help you plan smarter—from monetization and subscriptions to tech stack selection—ensuring your SaaS product avoids pitfalls and hits the market with confidence.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ARCHITECTURAL SERVICE GRID - GLASS BLUE THEME */}
            <section className="py-24 bg-[#f0f7ff] relative overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none"></div>

                <div className="max-w-[1200px] 2xl:max-w-[1320px] mx-auto px-5 relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                        <div className="max-w-xl">
                            <h2 className="text-3xl md:text-[40px] font-medium text-dark tracking-tight leading-tight">
                                Full-Spectrum <br />
                                <span className="text-gray-400">SaaS capabilities.</span>
                            </h2>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 bg-blue-100 border border-blue-100 shadow-2xl shadow-blue-500/5">
                        {services.map((service, i) => (
                            <div key={i} className="group p-8 md:p-14 bg-white/80 backdrop-blur-sm hover:bg-white transition-all duration-500 relative">
                                <div className="absolute top-0 right-0 w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="absolute top-6 right-6 w-2 h-2 border-t border-r border-primary"></div>
                                </div>
                                <div className="absolute bottom-0 left-0 w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="absolute bottom-6 left-6 w-2 h-2 border-b border-l border-primary"></div>
                                </div>

                                <div className="mb-10 relative">
                                    <div className="w-14 h-14 bg-white border border-gray-100 flex items-center justify-center text-dark group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm">
                                        {service.icon}
                                    </div>
                                </div>

                                <div className="text-[10px] font-bold text-gray-300 uppercase tracking-[0.2em] mb-4 group-hover:text-primary transition-colors">{service.metric}</div>
                                <h3 className="text-xl font-bold text-dark mb-4 tracking-tight group-hover:translate-x-1 transition-transform">{service.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed font-light">
                                    {service.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ARCHITECTURAL MASTER STANDARDS - DYNAMIC TECH SPEC */}
            <section className="py-24 bg-[#f4fcf9] relative overflow-hidden">
                {/* Related Moving Cloud Elements (Background) */}
                <div className="absolute top-[12%] left-[8%] font-mono text-[11px] text-primary/10 rotate-12 animate-pulse select-none">{'MULTI_TENANT'}</div>
                <div className="absolute top-[30%] left-[18%] font-mono text-[16px] text-primary/10 -rotate-12 animate-bounce select-none" style={{ animationDuration: '6s' }}>{'CLOUD'}</div>
                <div className="absolute bottom-[25%] left-[12%] font-mono text-[14px] text-primary/10 rotate-45 select-none opacity-40">AUTO_SCALE</div>
                <div className="absolute top-[18%] right-[12%] font-mono text-[13px] text-primary/10 -rotate-12 animate-pulse select-none">{'API_GATEWAY'}</div>
                <div className="absolute bottom-[15%] right-[10%] font-mono text-[12px] text-primary/10 rotate-12 select-none">{'REST_GQL'}</div>
                <div className="absolute top-[55%] right-[20%] font-mono text-[24px] text-primary/10 -rotate-6 select-none animate-pulse">{'SaaS'}</div>

                {/* Architectural Crosshair Markers */}
                <div className="absolute top-12 left-12 text-primary/10 font-bold select-none text-xl">+</div>
                <div className="absolute bottom-12 right-12 text-primary/10 font-bold select-none text-xl">+</div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary/5 font-thin select-none text-[240px] pointer-events-none">+</div>

                <div className="max-w-[1200px] 2xl:max-w-[1320px] mx-auto px-5 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                        <div className="lg:col-span-6">
                            <div className="mb-12">
                                <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-dark tracking-tight leading-tight">
                                    Cloud-native <br />
                                    <span className="text-gray-400">compliance standards.</span>
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 gap-12 mt-12">
                                {[
                                    { l: "Reliability", v: "High-Avail", d: "Zero-downtime microservices designed for continuous global availability." },
                                    { l: "Data Integrity", v: "Isolated", d: "Secure tenant partitioning ensures data isolation across the entire stack." }
                                ].map((item, i) => (
                                    <div key={i} className="relative pl-10 border-l-2 border-primary/10 group hover:border-primary transition-colors duration-500">
                                        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-primary/20 group-hover:border-primary group-hover:scale-125 transition-all"></div>
                                        <h4 className="text-xl font-bold text-dark mb-2 flex items-center gap-3">
                                            {item.l}
                                            <span className="text-xs font-mono text-primary bg-primary/5 px-2 py-0.5 rounded-md">{item.v}</span>
                                        </h4>
                                        <p className="text-gray-500 text-base font-light leading-relaxed max-w-sm">{item.d}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="lg:col-span-6">
                            <div className="bg-white/90 backdrop-blur-xl rounded-[2.5rem] border border-white p-8 md:p-14 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.03)] relative overflow-hidden">
                                <div className="flex items-center justify-between mb-12">
                                    <h4 className="text-2xl font-bold text-dark tracking-tight">SaaS Compliance</h4>
                                    <Shield size={22} className="text-primary opacity-30" />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                                    {[
                                        { t: "GDPR & HIPAA", d: "Strict data privacy and health information compliance protocols." },
                                        { t: "SOC 2 Type II", d: "Rigorous security controls and operational excellence validation." },
                                        { t: "AWS / Azure / GCP", d: "Hardened cloud infrastructure orchestration for scale." },
                                        { t: "Microservices", d: "Modular architecture for independent feature development." },
                                        { t: "API-First Design", d: "Interoperable REST and GraphQL endpoints for integration." },
                                        { t: "Auto-Scale Logic", d: "Elastic resource allocation based on real-time user load." }
                                    ].map((spec, i) => (
                                        <div key={i} className="group cursor-default">
                                            <div className="flex items-start gap-3">
                                                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/20 group-hover:bg-primary transition-colors shrink-0"></div>
                                                <div>
                                                    <h5 className="text-[15px] font-bold text-dark mb-1 group-hover:text-primary transition-colors leading-tight">{spec.t}</h5>
                                                    <p className="text-[12px] text-gray-500 font-light leading-relaxed">{spec.d}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <CTA />
        </div>
    );
}
