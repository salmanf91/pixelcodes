"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Shield, Globe, Activity } from '@/components/Icons';

const contactDetails = [
    {
        label: "Office Address",
        value: "City Arcade Building, Bendoorwell, Mangalore",
        icon: (
            <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
            </svg>
        )
    },
    {
        label: "Email Us",
        value: "info@pixelcodes.in",
        href: "mailto:info@pixelcodes.in",
        icon: (
            <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
        )
    },
    {
        label: "Call Us",
        value: "+91 87480 77464",
        href: "tel:+918748077464",
        icon: (
            <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.07 9.81a19.79 19.79 0 0 1-3.07-8.64A2 2 0 0 1 3 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 16l.92.92Z" />
            </svg>
        )
    }
];

const services = [
    "SaaS Development",
    "MVP Development",
    "Application Development",
    "Software Development",
    "Software Testing",
    "UI/UX Design",
    "Other"
];

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div className="bg-white min-h-screen">
            {/* HERO SECTION */}
            <section className="pt-24 pb-20 md:pt-32 md:pb-24 bg-white relative overflow-hidden border-b border-gray-100">
                <div className="absolute inset-0 pointer-events-none opacity-[0.02]">
                    <div className="absolute top-0 left-1/4 w-[1px] h-full bg-dark"></div>
                    <div className="absolute top-0 left-3/4 w-[1px] h-full bg-dark"></div>
                </div>

                <div className="max-w-[1200px] 2xl:max-w-[1320px] mx-auto px-5 relative z-10 text-center">
                    <div className="inline-flex items-center justify-center gap-4 mb-10 text-[10px] uppercase font-bold tracking-[0.4em] text-gray-400">
                        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                        <span className="w-6 h-[1px] bg-gray-200"></span>
                        <span className="text-dark tracking-[0.2em]">Contact Us</span>
                    </div>

                    <div className="max-w-4xl mx-auto">
                        <h1 className="text-3xl md:text-5xl lg:text-[48px] font-medium text-dark tracking-[-0.04em] leading-[1.1] mb-8">
                            Let&apos;s Build Something <br />
                            <span className="text-gray-400">Great Together.</span>
                        </h1>

                        <div className="w-12 h-1 bg-primary mx-auto mb-10"></div>

                        <p className="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto leading-relaxed font-light">
                            Tell us about your project and we&apos;ll get back to you within 24 hours with a free discovery session.
                        </p>
                    </div>

                    <div className="mt-16 animate-bounce opacity-25">
                        <svg className="w-6 h-6 mx-auto text-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        </svg>
                    </div>
                </div>
            </section>

            {/* CONTACT INFO STRIP */}
            <section className="py-16 bg-[#f4fcf9] border-b border-emerald-100">
                <div className="max-w-[1200px] 2xl:max-w-[1320px] mx-auto px-5">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {contactDetails.map((item, i) => (
                            <div key={i} className="flex items-start gap-5 p-8 bg-white/70 backdrop-blur-md border border-white/50 rounded-3xl shadow-sm hover:shadow-md transition-all group">
                                <div className="w-12 h-12 bg-primary/5 border border-primary/10 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                                    {item.icon}
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-2">{item.label}</p>
                                    {item.href ? (
                                        <a href={item.href} className="text-dark font-medium text-sm md:text-base hover:text-primary transition-colors leading-relaxed">
                                            {item.value}
                                        </a>
                                    ) : (
                                        <p className="text-dark font-medium text-sm md:text-base leading-relaxed">{item.value}</p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CONTACT FORM + INFO */}
            <section className="py-24 bg-[#f0f7ff] relative overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none"></div>

                <div className="max-w-[1200px] 2xl:max-w-[1320px] mx-auto px-5 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

                        {/* LHS: Info */}
                        <div className="lg:col-span-4">
                            <div className="mb-10">
                                <h2 className="text-3xl md:text-4xl font-medium text-dark tracking-tight leading-tight mb-6">
                                    Start your <br />
                                    <span className="text-gray-400">project today.</span>
                                </h2>
                                <p className="text-gray-500 text-base font-light leading-relaxed">
                                    Whether you have a detailed brief or just a rough idea, we&apos;re here to help turn it into a fully engineered digital product.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 gap-10 mt-12">
                                {[
                                    { l: "Response Time", v: "< 24h", d: "We reply to every inquiry within one business day." },
                                    { l: "Discovery Session", v: "Free", d: "Complimentary strategy call for all new projects." }
                                ].map((item, i) => (
                                    <div key={i} className="relative pl-10 border-l-2 border-primary/10 group hover:border-primary transition-colors duration-500">
                                        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-primary/20 group-hover:border-primary group-hover:scale-125 transition-all"></div>
                                        <h4 className="text-xl font-bold text-dark mb-2 flex items-center gap-3">
                                            {item.l}
                                            <span className="text-xs font-mono text-primary bg-primary/5 px-2 py-0.5 rounded-md">{item.v}</span>
                                        </h4>
                                        <p className="text-gray-500 text-sm font-light leading-relaxed">{item.d}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-14 p-8 bg-white/90 backdrop-blur-xl rounded-[2.5rem] border border-white shadow-sm">
                                <div className="flex items-center justify-between mb-8">
                                    <h4 className="text-lg font-bold text-dark tracking-tight">What We Offer</h4>
                                    <Shield size={18} className="text-primary opacity-30" />
                                </div>
                                <div className="flex flex-col gap-4">
                                    {["Custom Software Engineering", "AI & Cloud Solutions", "UI/UX & Mobile Apps", "QA & Testing Services", "Ongoing Maintenance"].map((item, i) => (
                                        <div key={i} className="flex items-center gap-3 group cursor-default">
                                            <div className="w-1.5 h-1.5 rounded-full bg-primary/20 group-hover:bg-primary transition-colors shrink-0"></div>
                                            <span className="text-[13px] text-gray-500 font-light group-hover:text-dark transition-colors">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* RHS: Form */}
                        <div className="lg:col-span-8">
                            <div className="bg-white/90 backdrop-blur-xl rounded-[2.5rem] border border-white p-8 md:p-14 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.03)]">
                                {submitted ? (
                                    <div className="flex flex-col items-center justify-center text-center py-16 gap-6">
                                        <div className="w-16 h-16 bg-primary/10 flex items-center justify-center">
                                            <svg width={32} height={32} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                                                <circle cx="12" cy="12" r="10" />
                                                <path d="m9 12 2 2 4-4" />
                                            </svg>
                                        </div>
                                        <h3 className="text-2xl font-bold text-dark tracking-tight">Message Received!</h3>
                                        <p className="text-gray-500 font-light max-w-sm leading-relaxed">
                                            Thanks for reaching out. Our team will get back to you within 24 hours with next steps.
                                        </p>
                                        <button
                                            onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', phone: '', company: '', service: '', message: '' }); }}
                                            className="mt-4 inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-bold text-sm rounded-full hover:bg-dark transition-all"
                                        >
                                            Send Another Message
                                        </button>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="text-2xl font-bold text-dark tracking-tight">Send Us a Message</h3>
                                            <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">Free Consultation</span>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="flex flex-col gap-2">
                                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Full Name *</label>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    required
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    placeholder="John Smith"
                                                    className="px-5 py-3.5 bg-gray-50 border border-gray-100 text-dark text-sm font-medium placeholder:text-gray-300 focus:outline-none focus:border-primary transition-colors rounded-xl"
                                                />
                                            </div>
                                            <div className="flex flex-col gap-2">
                                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Email Address *</label>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    required
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    placeholder="john@company.com"
                                                    className="px-5 py-3.5 bg-gray-50 border border-gray-100 text-dark text-sm font-medium placeholder:text-gray-300 focus:outline-none focus:border-primary transition-colors rounded-xl"
                                                />
                                            </div>
                                            <div className="flex flex-col gap-2">
                                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Phone Number</label>
                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    value={formData.phone}
                                                    onChange={handleChange}
                                                    placeholder="+91 98765 43210"
                                                    className="px-5 py-3.5 bg-gray-50 border border-gray-100 text-dark text-sm font-medium placeholder:text-gray-300 focus:outline-none focus:border-primary transition-colors rounded-xl"
                                                />
                                            </div>
                                            <div className="flex flex-col gap-2">
                                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Company Name</label>
                                                <input
                                                    type="text"
                                                    name="company"
                                                    value={formData.company}
                                                    onChange={handleChange}
                                                    placeholder="Your Company"
                                                    className="px-5 py-3.5 bg-gray-50 border border-gray-100 text-dark text-sm font-medium placeholder:text-gray-300 focus:outline-none focus:border-primary transition-colors rounded-xl"
                                                />
                                            </div>
                                        </div>

                                        <div className="flex flex-col gap-2">
                                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Service Interested In</label>
                                            <select
                                                name="service"
                                                value={formData.service}
                                                onChange={handleChange}
                                                className="px-5 py-3.5 bg-gray-50 border border-gray-100 text-dark text-sm font-medium focus:outline-none focus:border-primary transition-colors rounded-xl appearance-none"
                                            >
                                                <option value="">Select a service...</option>
                                                {services.map((s, i) => <option key={i} value={s}>{s}</option>)}
                                            </select>
                                        </div>

                                        <div className="flex flex-col gap-2">
                                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Project Details *</label>
                                            <textarea
                                                name="message"
                                                required
                                                rows={5}
                                                value={formData.message}
                                                onChange={handleChange}
                                                placeholder="Tell us about your project, goals, and timeline..."
                                                className="px-5 py-3.5 bg-gray-50 border border-gray-100 text-dark text-sm font-medium placeholder:text-gray-300 focus:outline-none focus:border-primary transition-colors rounded-xl resize-none"
                                            />
                                        </div>

                                        <button
                                            type="submit"
                                            className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary text-white font-bold text-sm tracking-wider rounded-full border-2 border-primary transition-all duration-300 hover:bg-dark hover:border-dark uppercase w-full md:w-auto md:self-start"
                                        >
                                            <span>Send Message</span>
                                            <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 20 20" fill="none">
                                                <path d="M4 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </button>
                                    </form>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* BOTTOM CTA STRIP */}
            <section className="relative py-12 md:py-16 bg-dark overflow-hidden" style={{ background: 'linear-gradient(135deg, #0a1628 0%, #112b72 50%, #1a3a8a 100%)' }}>
                <div className="absolute w-[400px] h-[400px] bg-primary/15 blur-[120px] rounded-full -top-20 -left-20 animate-blob"></div>
                <div className="absolute w-[350px] h-[350px] bg-blue-500/10 blur-[100px] rounded-full -bottom-16 -right-16 animate-blob" style={{ animationDelay: '2s' }}></div>
                <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)`, backgroundSize: '40px 40px' }}></div>

                <div className="relative z-10 max-w-[1200px] 2xl:max-w-[1320px] mx-auto px-5 w-full text-center">
                    <div className="inline-flex items-center gap-2 mb-6">
                        <span className="w-8 h-[2px] bg-primary"></span>
                        <span className="text-primary font-bold text-sm uppercase tracking-[0.2em]">Prefer Email?</span>
                        <span className="w-8 h-[2px] bg-primary"></span>
                    </div>
                    <h2 className="mb-4 text-white font-bold text-2xl md:text-3xl tracking-tight">Reach us directly at</h2>
                    <a href="mailto:info@pixelcodes.in" className="text-2xl md:text-3xl font-bold text-primary hover:text-white transition-colors tracking-tight">
                        info@pixelcodes.in
                    </a>
                </div>
            </section>
        </div>
    );
}
