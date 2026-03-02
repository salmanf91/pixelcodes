"use client";

import Link from "next/link";
import Image from "next/image";
import { navigation, NavigationItem } from "./navigationData";
import MegaMenu from "./MegaMenu";
import { useState, useEffect } from "react";
import { Menu, X, ChevronRight, ChevronDown } from "../Icons";

export default function Header() {
    const [activeMenu, setActiveMenu] = useState<string | null>(null);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [expandedMobileItem, setExpandedMobileItem] = useState<string | null>(null);

    const activeItem = navigation.find(
        (item) => item.key === activeMenu
    );

    // Close mobile menu on resize to desktop
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setIsMobileMenuOpen(false);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isMobileMenuOpen]);

    const toggleMobileItem = (key: string) => {
        setExpandedMobileItem(expandedMobileItem === key ? null : key);
    };

    return (
        <>
            <header
                className="sticky top-0 bg-white/80 backdrop-blur-md z-[1000] border-b border-gray-100/10 shadow-[0_2px_20px_-5px_rgba(0,0,0,0.05)]"
                onMouseLeave={() => setActiveMenu(null)}
            >
                <div className="max-w-[1200px] 2xl:max-w-[1320px] mx-auto px-5 w-full">
                    <div className="flex items-center justify-between h-[80px] lg:h-[95px]">
                        <Link href="/" className="block shrink-0" onClick={() => setIsMobileMenuOpen(false)}>
                            <Image
                                src="/logo.svg"
                                alt="Pixelcodes Logo"
                                width={160}
                                height={42}
                                priority
                                className="w-[130px] lg:w-[160px] h-auto"
                            />
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden lg:flex items-center gap-10">
                            {navigation.map((item) => (
                                <div
                                    key={item.key}
                                    className="relative h-full flex items-center py-8"
                                    onMouseEnter={() => setActiveMenu(item.key)}
                                >
                                    <Link href="#" className="group relative text-[15px] font-semibold text-dark flex items-center gap-[6px] transition-colors py-1">
                                        {item.label}
                                        <span className="absolute bottom-0 left-0 w-full h-[2px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                                        {item.megaMenu && (
                                            <span className="w-[14px] h-[14px] opacity-50 group-hover:text-primary transition-colors">
                                                <svg viewBox="0 0 20 20" fill="none">
                                                    <path d="M5 7L10 12L15 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                                </svg>
                                            </span>
                                        )}
                                    </Link>
                                </div>
                            ))}
                        </nav>

                        <div className="flex items-center gap-4">
                            <Link href="/contact" className="hidden lg:block py-3 px-7 bg-primary text-white rounded-full font-bold text-[15px] transition-all duration-300 hover:-translate-y-[2px] hover:shadow-[0_10px_20px_rgba(34,197,94,0.2)]">
                                Get connected
                            </Link>

                            {/* Mobile Menu Toggle */}
                            <button
                                className="lg:hidden p-2 text-dark hover:text-primary transition-colors"
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            >
                                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Desktop Mega Menu Overlay */}
                <div className="hidden lg:block">
                    {activeItem?.megaMenu && activeItem.sections && (
                        <MegaMenu sections={activeItem.sections} />
                    )}
                </div>
            </header>

            {/* Mobile Menu Side Drawer - Outside header to avoid backdrop-blur containing block issue */}
            <div
                className={`fixed inset-0 top-[80px] bg-white z-[999] transition-transform duration-300 ease-in-out lg:hidden overflow-y-auto ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
            >
                <div className="p-6 space-y-2">
                    {navigation.map((item) => (
                        <div key={item.key} className="border-b border-gray-50 pb-2">
                            <div
                                className="flex items-center justify-between py-4"
                                onClick={() => item.megaMenu ? toggleMobileItem(item.key) : setIsMobileMenuOpen(false)}
                            >
                                <Link
                                    href={item.megaMenu ? "#" : "/"}
                                    className="text-lg font-bold text-dark hover:text-primary transition-colors"
                                >
                                    {item.label}
                                </Link>
                                {item.megaMenu && (
                                    <button className={`p-1 transform transition-transform ${expandedMobileItem === item.key ? 'rotate-180' : ''}`}>
                                        <ChevronDown size={20} className="text-gray-400" />
                                    </button>
                                )}
                            </div>

                            {/* Mobile Submenu (Accordion) */}
                            {item.megaMenu && expandedMobileItem === item.key && (
                                <div className="pl-4 pb-4 space-y-6 mt-2 animate-fadeIn">
                                    {item.sections?.map((section, idx) => (
                                        <div key={idx}>
                                            <h4 className="text-[12px] font-bold text-primary uppercase tracking-widest mb-2">{section.title}</h4>
                                            <div className="flex flex-col gap-3">
                                                {section.items?.map((subItem, sIdx) => (
                                                    <div key={sIdx} className="space-y-1">
                                                        <Link
                                                            href={subItem.href || "#"}
                                                            className="text-dark font-medium hover:text-primary flex items-center justify-between group"
                                                            onClick={() => setIsMobileMenuOpen(false)}
                                                        >
                                                            <span className="text-[14px]">{subItem.title}</span>
                                                            <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                                                        </Link>
                                                        {subItem.description && (
                                                            <p className="text-[12px] text-text-gray leading-tight">
                                                                {subItem.description}
                                                            </p>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}

                    <div className="pt-8 pb-10">
                        <Link
                            href="/contact"
                            className="w-full flex justify-center py-4 bg-primary text-white rounded-2xl font-bold text-lg shadow-lg shadow-primary/20"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            Get connected
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}