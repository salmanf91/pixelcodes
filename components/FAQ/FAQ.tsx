"use client";

import React, { useState } from 'react';

const faqs = [
    {
        question: "How long does a typical project take?",
        answer: "Timelines vary depending on complexity, but a standard MVP or high-fidelity platform typically takes between 6 to 12 weeks. We prioritize agile development to deliver functional versions as early as possible."
    },
    {
        question: "What technology stacks do you specialize in?",
        answer: "We are experts in modern, scalable technologies including React, Next.js, TypeScript, Node.js, and Python. For mobile, we specialize in React Native and Flutter. We always choose the stack that best fits your long-term goals."
    },
    {
        question: "Do you provide post-launch support and maintenance?",
        answer: "Absolutely. We don't just 'hand over' the code. We offer dedicated maintenance packages that include performance monitoring, security updates, and feature enhancements to ensure your product continues to evolve."
    },
    {
        question: "How do you handle project communication?",
        answer: "Transparency is our core value. We use Slack for daily communication, Jira/Linear for task tracking, and weekly sync calls to demo progress. You will have direct access to the engineering team throughout the process."
    },
    {
        question: "Can you help with scaling an existing application?",
        answer: "Yes, we often help companies refactor legacy systems, migrate to the cloud, or optimize performance for better scalability. We can perform a technical audit of your current system to identify the best path forward."
    }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-16 md:py-20 bg-white" id="faq">
            <div className="max-w-[1200px] 2xl:max-w-[1320px] mx-auto px-5 w-full">

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">

                    {/* Left Column: Header */}
                    <div className="lg:col-span-4">
                        <span className="text-primary font-bold uppercase text-[10px] tracking-[0.3em] mb-3 block text-center lg:text-left">Support & Clarity</span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight text-dark mb-4 leading-[1.15] text-center lg:text-left">
                            Common <br className="hidden lg:block" />
                            <span className="text-gray-400">Questions.</span>
                        </h2>
                        <p className="text-gray-500 text-base leading-relaxed mb-6 text-center lg:text-left max-w-sm">
                            Everything you need to know about working with us.
                        </p>
                        <div className="hidden lg:block">
                            <a
                                href="#contact"
                                className="inline-flex items-center gap-2 text-dark font-bold hover:text-primary transition-all group text-sm"
                            >
                                Contact Support
                                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Right Column: FAQ Accordion */}
                    <div className="lg:col-span-8 space-y-3">
                        {faqs.map((faq, idx) => (
                            <div
                                key={idx}
                                className={`group rounded-[1.5rem] border transition-all duration-300 ${openIndex === idx ? 'bg-gray-50 border-gray-100 shadow-sm' : 'bg-white border-gray-100 hover:border-gray-200'
                                    }`}
                            >
                                <button
                                    onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                                    className="w-full py-5 px-7 flex items-center justify-between text-left focus:outline-none"
                                >
                                    <span className={`text-[17px] font-bold transition-colors ${openIndex === idx ? 'text-primary' : 'text-dark'
                                        }`}>
                                        {faq.question}
                                    </span>
                                    <div className={`w-7 h-7 rounded-full border flex items-center justify-center transition-all ${openIndex === idx ? 'bg-primary border-primary text-white rotate-180' : 'bg-white border-gray-100 text-gray-400'
                                        }`}>
                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </div>
                                </button>

                                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === idx ? 'max-h-96' : 'max-h-0'
                                    }`}>
                                    <div className="px-7 pb-6 pt-0">
                                        <p className="text-gray-500 leading-relaxed text-[15px]">
                                            {faq.answer}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Mobile Contact Link */}
                    <div className="lg:hidden text-center mt-4">
                        <a
                            href="#contact"
                            className="inline-flex items-center gap-2 text-dark font-bold hover:text-primary transition-all group"
                        >
                            Contact Support
                            <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </a>
                    </div>

                </div>

            </div>
        </section>
    );
}
