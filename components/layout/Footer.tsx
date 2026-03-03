"use client";

import React from 'react';
import Link from 'next/link';

const footerLinks = {
    services: [
        { label: "SaaS Development", href: "/services/saas-development" },
        { label: "Web Development", href: "#" },
        { label: "Mobile App Development", href: "#" },
        { label: "MVP Development", href: "/services/mvp-development" },
        { label: "Custom Dashboards", href: "#" },
        { label: "API Management", href: "#" },
        { label: "UI/UX Design", href: "/services/ui-ux-design" },
        { label: "SEO & Performance", href: "#" },
        { label: "Software Testing", href: "/services/software-testing" },
        { label: "Automation Services", href: "#" },
        { label: "Cloud Hosting", href: "#" },
        { label: "Maintenance & Support", href: "#" },
    ],
    about: [
        { label: "Home", href: "/" },
        { label: "Our Story", href: "#" },
        { label: "Our Partnership", href: "#" },
        { label: "Contact Us", href: "/contact" },
        { label: "Privacy Policy", href: "/privacy" },
    ]
};

export default function Footer() {
    return (
        <footer className="bg-white text-dark pt-16 pb-8 border-t border-gray-100" id="footer">
            <div className="max-w-[1200px] 2xl:max-w-[1320px] mx-auto px-5 w-full">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">

                    {/* Column 1: Brand & Contact */}
                    <div className="md:col-span-3 flex flex-col items-center md:items-start text-center md:text-left gap-6">
                        <Link href="/" className="inline-block overflow-hidden">
                            <div className="w-10 h-10 overflow-hidden">
                                <img
                                    src="https://www.pixelcodes.in/img/pixelcodes-logo.svg"
                                    alt="Pixelcodes Icon"
                                    className="h-10 w-auto max-w-none object-left"
                                    style={{ clipPath: 'inset(0 65% 0 0)' }}
                                />
                            </div>
                        </Link>

                        <div className="flex flex-col items-center md:items-start gap-5">
                            <p className="text-gray-500 text-[14px] leading-relaxed max-w-xs font-medium italic">
                                We transform ideas into scalable, intelligent digital solutions.
                            </p>

                            <div className="flex flex-col items-center md:items-start gap-1.5">
                                <span className="text-gray-400 font-bold uppercase text-[10px] tracking-widest">Office Address</span>
                                <p className="text-dark font-medium leading-relaxed text-[15px]">
                                    City Arcade Building,<br />
                                    Bendoorwell, Mangalore
                                </p>
                            </div>

                            <div className="flex flex-col items-center md:items-start gap-1.5 w-full">
                                <span className="text-gray-400 font-bold uppercase text-[10px] tracking-widest">Connect</span>
                                <div className="flex flex-col items-center md:items-start gap-1">
                                    <a href="mailto:info@pixelcodes.in" className="text-dark font-medium hover:text-primary transition-colors text-[15px]">info@pixelcodes.in</a>
                                    <a href="tel:+918748077464" className="text-dark font-medium hover:text-primary transition-colors text-[15px]">+91 87480 77464</a>
                                </div>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="flex items-center justify-center md:justify-start gap-3 pt-2">
                            <a
                                href="https://www.instagram.com/pixelcodes.in/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-9 h-9 rounded-xl bg-dark/5 flex items-center justify-center hover:bg-dark transition-all group"
                            >
                                <svg className="w-5 h-5 text-dark group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.85-.07-3.26-.149-4.771-1.699-4.919-4.919-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                </svg>
                            </a>
                            <a
                                href="https://www.linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-9 h-9 rounded-xl bg-dark/5 flex items-center justify-center hover:bg-dark transition-all group"
                            >
                                <svg className="w-5 h-5 text-dark group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Column 2: Services Grid */}
                    <div className="md:col-span-6 flex flex-col items-center md:items-start gap-8 py-8 md:py-0 border-y md:border-y-0 border-gray-50 md:border-none">
                        <h4 className="text-gray-400 font-bold uppercase text-[10px] tracking-[0.2em] text-center md:text-left">Services</h4>
                        <div className="grid grid-cols-2 gap-x-6 sm:gap-x-8 gap-y-3 w-full">
                            {footerLinks.services.map((link, idx) => (
                                <Link
                                    key={idx}
                                    href={link.href}
                                    className="text-gray-500 hover:text-primary transition-all text-[13px] md:text-sm flex items-center gap-2 group"
                                >
                                    <span className="w-1.5 h-1.5 bg-gray-100 rounded-full group-hover:bg-primary transition-all"></span>
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Column 3: About & Navigation */}
                    <div className="md:col-span-3 flex flex-col items-center md:items-start gap-8 pt-4 md:pt-0">
                        <h4 className="text-gray-400 font-bold uppercase text-[10px] tracking-[0.2em] text-center md:text-left">Quick Links</h4>
                        <div className="flex flex-col items-center md:items-start gap-4">
                            {footerLinks.about.map((link, idx) => (
                                <Link
                                    key={idx}
                                    href={link.href}
                                    className="text-dark font-medium hover:text-primary transition-all text-sm inline-flex items-center gap-3 group"
                                >
                                    <span className="h-[2px] w-4 bg-gray-100 group-hover:w-6 transition-all group-hover:bg-primary"></span>
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="mt-10 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400 font-medium text-center md:text-left">
                    <p>© {new Date().getFullYear()} Pixelcodes. All rights reserved.</p>
                    <div className="flex items-center justify-center md:justify-start gap-6 text-gray-500">
                        <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
                        <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
