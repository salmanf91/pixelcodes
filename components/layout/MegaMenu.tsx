import Link from 'next/link';
import { NavigationSection } from "./navigationData";

interface MegaMenuProps {
    sections: NavigationSection[];
}

export default function MegaMenu({ sections }: MegaMenuProps) {
    return (
        <div className="absolute top-full left-0 w-full h-[calc(100vh-80px)] lg:h-[calc(100vh-95px)] bg-white border-t border-gray-100 shadow-[0_20px_40px_rgba(0,0,0,0.06)] z-50 animate-fadeIn overflow-y-auto overflow-x-hidden">
            <div className="max-w-[1200px] 2xl:max-w-[1320px] mx-auto px-5 py-16 w-full h-full flex flex-col justify-start">
                <div className="grid grid-cols-4 gap-x-12 gap-y-16">
                    {sections.map((section, index) => (
                        <div key={index} className="flex flex-col gap-6">
                            <h4 className="text-[12px] font-extrabold text-primary uppercase tracking-[0.2em] relative inline-block">
                                {section.title}
                                <span className="absolute -bottom-2 left-0 w-8 h-[2px] bg-primary/30 rounded-full"></span>
                            </h4>

                            <div className="flex flex-col gap-4">
                                {section.items.map((item, i) => (
                                    <Link
                                        key={i}
                                        href={item.href || '#'}
                                        className="group cursor-pointer transition-all duration-300 transform hover:translate-x-1 block"
                                    >
                                        <p className="font-semibold text-dark mb-1 transition-colors duration-300 group-hover:text-primary text-[15px] leading-tight">
                                            {item.title}
                                        </p>
                                        {item.description && (
                                            <p className="text-[13px] text-text-gray leading-relaxed max-w-[280px] transition-opacity">
                                                {item.description}
                                            </p>
                                        )}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}