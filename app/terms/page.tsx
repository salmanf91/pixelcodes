"use client";

import React from 'react';
import Link from 'next/link';
import { Shield } from '@/components/Icons';

const sections = [
    {
        title: "Acceptance of Terms",
        content: [
            {
                subtitle: "Agreement to Terms",
                text: "By accessing or using the Pixelcodes website and services, you confirm that you are at least 18 years of age, have read and understood these Terms of Service, and agree to be bound by them. If you are using our services on behalf of a company or organization, you represent that you have the authority to bind that entity to these terms."
            },
            {
                subtitle: "Modifications",
                text: "We reserve the right to modify these Terms of Service at any time. Changes will be effective immediately upon posting to the website. Your continued use of our services after any modifications constitutes your acceptance of the updated terms. We encourage you to review these terms periodically."
            }
        ]
    },
    {
        title: "Services",
        content: [
            {
                subtitle: "Scope of Services",
                text: "Pixelcodes provides software engineering and digital product development services including, but not limited to, custom software development, SaaS engineering, MVP development, UI/UX design, mobile app development, web development, software testing, and related consulting services. The specific scope, deliverables, timeline, and fees for any engagement will be defined in a separate Statement of Work or service agreement."
            },
            {
                subtitle: "Service Changes",
                text: "We reserve the right to modify, suspend, or discontinue any aspect of our services at any time. We will make reasonable efforts to provide advance notice of significant changes. Pixelcodes shall not be liable to you or any third party for any modification, suspension, or discontinuation of services."
            }
        ]
    },
    {
        title: "Intellectual Property",
        content: [
            {
                subtitle: "Client Ownership",
                text: "Upon full payment for services rendered, Pixelcodes transfers to the client all intellectual property rights in the custom work product created specifically for that client under the applicable engagement, including source code, designs, and documentation. This transfer is subject to any third-party components, open-source libraries, or pre-existing Pixelcodes tools incorporated into the deliverables."
            },
            {
                subtitle: "Pixelcodes Property",
                text: "Pixelcodes retains ownership of all pre-existing intellectual property, proprietary tools, frameworks, methodologies, and know-how that existed prior to any engagement or that are developed independently. This includes internal frameworks, development tools, and reusable components that may be incorporated into client deliverables under a non-exclusive license."
            },
            {
                subtitle: "Website Content",
                text: "All content on the Pixelcodes website, including text, graphics, logos, images, and software, is the property of Pixelcodes and is protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works without our express written permission."
            }
        ]
    },
    {
        title: "Confidentiality",
        content: [
            {
                subtitle: "Mutual Confidentiality",
                text: "Both parties agree to keep confidential any non-public information disclosed in the course of an engagement, including technical specifications, business strategies, financial information, and any other proprietary information. This obligation survives the termination of any service agreement for a period of three (3) years."
            },
            {
                subtitle: "Exceptions",
                text: "Confidentiality obligations do not apply to information that is or becomes publicly available through no breach of these terms, was already known prior to disclosure, is independently developed without reference to the confidential information, or is required to be disclosed by law or regulatory authority."
            }
        ]
    },
    {
        title: "Payment Terms",
        content: [
            {
                subtitle: "Fees and Payment",
                text: "Fees for services are as agreed in the applicable Statement of Work or service agreement. Unless otherwise agreed, payment schedules will be outlined in the project contract. Invoices are due within the payment period specified therein. Late payments may incur interest charges as specified in the agreement."
            },
            {
                subtitle: "Taxes",
                text: "All fees are exclusive of applicable taxes, including GST or any other taxes as may be applicable. The client is responsible for paying all applicable taxes in addition to the agreed service fees."
            }
        ]
    },
    {
        title: "Limitation of Liability",
        content: [
            {
                subtitle: "Disclaimer of Warranties",
                text: "Our services are provided on an 'as is' and 'as available' basis. To the maximum extent permitted by law, Pixelcodes disclaims all warranties, express or implied, including warranties of merchantability, fitness for a particular purpose, and non-infringement. We do not warrant that our services will be uninterrupted, error-free, or free of viruses."
            },
            {
                subtitle: "Limitation of Damages",
                text: "In no event shall Pixelcodes be liable for any indirect, incidental, special, consequential, or punitive damages, including lost profits or data, arising from your use of our services, even if we have been advised of the possibility of such damages. Our total liability for any claims arising from these terms or our services shall not exceed the amounts paid by you in the three months preceding the claim."
            }
        ]
    },
    {
        title: "Termination",
        content: [
            {
                subtitle: "Termination by Either Party",
                text: "Either party may terminate a service engagement as specified in the applicable project agreement. Generally, termination requires written notice and payment for all work completed up to the termination date. Pixelcodes reserves the right to immediately terminate services if the client breaches these terms or the project agreement."
            },
            {
                subtitle: "Effect of Termination",
                text: "Upon termination, all outstanding payments for work completed become immediately due. Each party will return or destroy the other's confidential information as requested. Provisions of these terms that by their nature should survive termination shall continue in effect, including confidentiality, intellectual property, and limitation of liability."
            }
        ]
    },
    {
        title: "Governing Law",
        content: [
            {
                subtitle: "Jurisdiction",
                text: "These Terms of Service shall be governed by and construed in accordance with the laws of India. Any disputes arising from these terms or our services shall be subject to the exclusive jurisdiction of the courts located in Mangalore, Karnataka, India. By using our services, you consent to the personal jurisdiction of such courts."
            }
        ]
    }
];

export default function TermsPage() {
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
                        <span className="text-dark tracking-[0.2em]">Terms of Service</span>
                    </div>

                    <div className="max-w-4xl mx-auto">
                        <h1 className="text-3xl md:text-5xl lg:text-[48px] font-medium text-dark tracking-[-0.04em] leading-[1.1] mb-8">
                            Clear Terms. <br />
                            <span className="text-gray-400">Fair Agreements.</span>
                        </h1>

                        <div className="w-12 h-1 bg-primary mx-auto mb-10"></div>

                        <p className="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto leading-relaxed font-light">
                            These terms govern your use of Pixelcodes services and our website. Please read them carefully before engaging with us.
                        </p>

                        <p className="mt-6 text-sm text-gray-400 font-medium">Last Updated: May 2026</p>
                    </div>

                    <div className="mt-16 animate-bounce opacity-25">
                        <svg className="w-6 h-6 mx-auto text-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        </svg>
                    </div>
                </div>
            </section>

            {/* KEY PRINCIPLES STRIP */}
            <section className="py-16 bg-[#f4fcf9] border-b border-emerald-100">
                <div className="max-w-[1200px] 2xl:max-w-[1320px] mx-auto px-5">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { label: "Fair & Transparent", desc: "Our terms are written in plain language so you always know where you stand.", icon: <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2v5Z" /><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1" /></svg> },
                            { label: "IP Protection", desc: "Client-commissioned work is yours upon full payment — no ambiguity.", icon: <Shield size={22} /> },
                            { label: "Mutual Respect", desc: "We build long-term partnerships based on transparency and accountability.", icon: <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 11H7" /><path d="M11 7 7 11l4 4" /><path d="M22 12A10 10 0 1 1 12 2" /></svg> }
                        ].map((item, i) => (
                            <div key={i} className="flex items-start gap-5 p-8 bg-white/70 backdrop-blur-md border border-white/50 rounded-3xl shadow-sm hover:shadow-md transition-all group">
                                <div className="w-12 h-12 bg-primary/5 border border-primary/10 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                                    {item.icon}
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-2">{item.label}</p>
                                    <p className="text-gray-500 text-sm font-light leading-relaxed">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* TERMS CONTENT */}
            <section className="py-24 bg-white">
                <div className="max-w-[1200px] 2xl:max-w-[1320px] mx-auto px-5">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

                        {/* Table of Contents */}
                        <div className="lg:col-span-3">
                            <div className="sticky top-28">
                                <div className="bg-[#f4fcf9] rounded-[2rem] border border-emerald-100 p-8">
                                    <h4 className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-6">Contents</h4>
                                    <div className="flex flex-col gap-3">
                                        {sections.map((s, i) => (
                                            <a
                                                key={i}
                                                href={`#term-${i}`}
                                                className="text-[13px] text-gray-500 hover:text-primary transition-colors font-light leading-relaxed flex items-center gap-2 group"
                                            >
                                                <span className="w-1 h-1 rounded-full bg-gray-200 group-hover:bg-primary transition-colors shrink-0"></span>
                                                {s.title}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Terms Sections */}
                        <div className="lg:col-span-9 flex flex-col gap-16">
                            <div className="p-8 md:p-12 bg-[#f0f7ff] rounded-[2rem] border border-blue-50">
                                <p className="text-base text-gray-500 leading-relaxed font-light">
                                    These Terms of Service (&quot;Terms&quot;) govern your access to and use of the website and services provided by <span className="font-bold text-dark">Pixelcodes</span>. Please read these Terms carefully before accessing or using our services. If you do not agree to all of these terms, you may not access or use our services.
                                </p>
                            </div>

                            {sections.map((section, i) => (
                                <div key={i} id={`term-${i}`} className="scroll-mt-28">
                                    <div className="flex items-center gap-4 mb-8">
                                        <div className="w-8 h-8 bg-primary/10 flex items-center justify-center text-primary text-xs font-bold font-mono shrink-0">
                                            {String(i + 1).padStart(2, '0')}
                                        </div>
                                        <h2 className="text-2xl font-bold text-dark tracking-tight">{section.title}</h2>
                                    </div>

                                    <div className="flex flex-col gap-8 pl-12">
                                        {section.content.map((item, j) => (
                                            <div key={j} className="relative pl-8 border-l border-gray-100 hover:border-primary/30 transition-colors">
                                                <h3 className="text-base font-bold text-dark mb-3">{item.subtitle}</h3>
                                                <p className="text-gray-500 text-sm md:text-base leading-relaxed font-light">{item.text}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}

                            {/* Contact for Terms */}
                            <div className="p-8 md:p-12 bg-[#f4fcf9] rounded-[2rem] border border-emerald-100">
                                <h3 className="text-xl font-bold text-dark mb-4">Questions About These Terms?</h3>
                                <p className="text-gray-500 text-sm md:text-base leading-relaxed font-light mb-6">
                                    If you have any questions about these Terms of Service or need clarification on any provision, please contact us before using our services.
                                </p>
                                <div className="flex flex-wrap gap-4">
                                    <a
                                        href="mailto:info@pixelcodes.in"
                                        className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-bold text-sm rounded-full hover:bg-dark transition-all uppercase tracking-wider"
                                    >
                                        Email Us
                                    </a>
                                    <Link
                                        href="/contact"
                                        className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 text-dark font-bold text-sm rounded-full hover:border-primary hover:text-primary transition-all uppercase tracking-wider"
                                    >
                                        Contact Page
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
