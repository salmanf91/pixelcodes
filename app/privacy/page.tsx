"use client";

import React from 'react';
import Link from 'next/link';
import { Shield } from '@/components/Icons';

const sections = [
    {
        title: "Information We Collect",
        content: [
            {
                subtitle: "Information You Provide",
                text: "When you contact us through our website, request a consultation, or engage our services, we collect information such as your name, email address, phone number, company name, and project details. This information is collected directly from you through contact forms, email correspondence, or phone calls."
            },
            {
                subtitle: "Automatically Collected Information",
                text: "When you visit our website, we automatically collect certain technical information including your IP address, browser type and version, operating system, referral URLs, pages visited, and the date and time of your visits. This information is collected using cookies and similar tracking technologies."
            }
        ]
    },
    {
        title: "How We Use Your Information",
        content: [
            {
                subtitle: "Service Delivery",
                text: "We use your information primarily to respond to your inquiries, provide requested services, communicate about your projects, send service-related updates, and process any transactions. We only use your data for the purposes for which it was collected."
            },
            {
                subtitle: "Business Operations",
                text: "We may use aggregated, non-identifiable information for analytics to understand how our website is used, improve our services, and develop new offerings. This data does not identify individual users and is used solely for internal business purposes."
            }
        ]
    },
    {
        title: "Data Sharing & Disclosure",
        content: [
            {
                subtitle: "Third-Party Service Providers",
                text: "We may share your information with trusted third-party service providers who assist us in operating our website and conducting our business, such as hosting providers, analytics services, and communication tools. These parties are contractually obligated to keep your information confidential and use it only for the purposes we specify."
            },
            {
                subtitle: "Legal Requirements",
                text: "We may disclose your information if required to do so by law or in response to valid requests by public authorities, including courts, government agencies, or law enforcement. We will only disclose what is legally required and will notify you to the extent permitted by law."
            }
        ]
    },
    {
        title: "Data Security",
        content: [
            {
                subtitle: "Security Measures",
                text: "We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include encrypted data transmission, secure server infrastructure, and restricted access controls."
            },
            {
                subtitle: "Data Retention",
                text: "We retain your personal information for as long as necessary to provide our services, comply with legal obligations, resolve disputes, and enforce our agreements. When your data is no longer needed, we securely delete or anonymize it in accordance with our data retention policies."
            }
        ]
    },
    {
        title: "Your Rights",
        content: [
            {
                subtitle: "Access & Correction",
                text: "You have the right to request access to the personal information we hold about you, and to request that we correct any inaccurate or incomplete data. You may also request that we delete your personal information, subject to certain legal obligations that may require us to retain certain data."
            },
            {
                subtitle: "Opt-Out",
                text: "You may opt out of receiving marketing communications from us at any time by following the unsubscribe instructions in any email we send, or by contacting us directly. Please note that even after opting out, you may still receive transactional or service-related communications."
            }
        ]
    },
    {
        title: "Cookies",
        content: [
            {
                subtitle: "Use of Cookies",
                text: "Our website uses cookies to enhance your browsing experience, analyze site traffic, and understand where our visitors come from. Cookies are small data files stored on your device. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, some features of our website may not function properly."
            }
        ]
    },
    {
        title: "Changes to This Policy",
        content: [
            {
                subtitle: "Policy Updates",
                text: "We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements, or other factors. When we update the policy, we will revise the 'Last Updated' date at the top of this page. We encourage you to review this policy periodically to stay informed about how we protect your information."
            }
        ]
    }
];

export default function PrivacyPage() {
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
                        <span className="text-dark tracking-[0.2em]">Privacy Policy</span>
                    </div>

                    <div className="max-w-4xl mx-auto">
                        <h1 className="text-3xl md:text-5xl lg:text-[48px] font-medium text-dark tracking-[-0.04em] leading-[1.1] mb-8">
                            Your Privacy. <br />
                            <span className="text-gray-400">Our Commitment.</span>
                        </h1>

                        <div className="w-12 h-1 bg-primary mx-auto mb-10"></div>

                        <p className="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto leading-relaxed font-light">
                            We are committed to protecting your personal information and being transparent about how we collect, use, and safeguard your data.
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

            {/* INTRO STRIP */}
            <section className="py-16 bg-[#f4fcf9] border-b border-emerald-100">
                <div className="max-w-[1200px] 2xl:max-w-[1320px] mx-auto px-5">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { label: "Data Protection", desc: "Your data is encrypted and stored securely on protected infrastructure.", icon: <Shield size={22} /> },
                            { label: "Transparency", desc: "We clearly disclose what data we collect and exactly how it is used.", icon: <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg> },
                            { label: "Your Control", desc: "You have the right to access, correct, or delete your personal data at any time.", icon: <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg> }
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

            {/* POLICY CONTENT */}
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
                                                href={`#section-${i}`}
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

                        {/* Policy Sections */}
                        <div className="lg:col-span-9 flex flex-col gap-16">
                            <div className="p-8 md:p-12 bg-[#f0f7ff] rounded-[2rem] border border-blue-50">
                                <p className="text-base text-gray-500 leading-relaxed font-light">
                                    This Privacy Policy describes how <span className="font-bold text-dark">Pixelcodes</span> (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) collects, uses, and shares information about you when you visit our website or use our services. By using our website, you agree to the collection and use of information in accordance with this policy.
                                </p>
                            </div>

                            {sections.map((section, i) => (
                                <div key={i} id={`section-${i}`} className="scroll-mt-28">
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

                            {/* Contact for Privacy */}
                            <div className="p-8 md:p-12 bg-[#f4fcf9] rounded-[2rem] border border-emerald-100">
                                <h3 className="text-xl font-bold text-dark mb-4">Questions About This Policy?</h3>
                                <p className="text-gray-500 text-sm md:text-base leading-relaxed font-light mb-6">
                                    If you have any questions, concerns, or requests regarding this Privacy Policy or how we handle your data, please don&apos;t hesitate to contact us.
                                </p>
                                <a
                                    href="mailto:info@pixelcodes.in"
                                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-bold text-sm rounded-full hover:bg-dark transition-all uppercase tracking-wider"
                                >
                                    Contact Us
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
