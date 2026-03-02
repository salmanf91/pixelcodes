"use client";

import { useState, useRef, useEffect } from 'react';

const categories = [
    {
        id: 'ai',
        label: 'AI',
        items: [
            { name: 'GPT', slug: 'openai' },
            { name: 'Prompt Engineering', slug: 'anthropic' },
            { name: 'Llama Index', slug: 'stackshare' },
            { name: 'Git Copilot', slug: 'github-copilot' }
        ]
    },
    {
        id: 'frontend',
        label: 'Frontend',
        items: [
            { name: 'React Native', slug: 'react' },
            { name: 'React', slug: 'react' },
            { name: 'Next.js', slug: 'next-dot-js' },
            { name: 'Flutter', slug: 'flutter' },
            { name: 'Angular', slug: 'angular' },
            { name: 'Vue.js', slug: 'vue-dot-js' },
            { name: 'Native iOS', slug: 'apple' },
            { name: 'Android', slug: 'android' }
        ]
    },
    {
        id: 'backend',
        label: 'Backend',
        items: [
            { name: 'Python', slug: 'python' },
            { name: 'Node.js', slug: 'node-dot-js' },
            { name: 'NestJS', slug: 'nestjs' },
            { name: 'PHP', slug: 'php' },
            { name: 'Spring Boot', slug: 'spring-boot' },
            { name: 'Django', slug: 'django' },
            { name: 'Firebase', slug: 'firebase' },
            { name: 'Laravel', slug: 'laravel' }
        ]
    },
    {
        id: 'database',
        label: 'Database',
        items: [
            { name: 'PostgreSQL', slug: 'postgresql' },
            { name: 'Redis', slug: 'redis' },
            { name: 'DynamoDB', slug: 'dynamodb' },
            { name: 'Firestore', slug: 'firebase' },
            { name: 'MariaDB', slug: 'mariadb' },
            { name: 'MongoDB', slug: 'mongodb' },
            { name: 'MySQL', slug: 'mysql' }
        ]
    },
    {
        id: 'qa',
        label: 'QA',
        items: [
            { name: 'Selenium', slug: 'selenium' },
            { name: 'Manual Testing', slug: 'simpleicons' }
        ]
    },
    {
        id: 'design',
        label: 'Web Design',
        items: [
            { name: 'Figma', slug: 'figma' }
        ]
    },
    {
        id: 'deployment',
        label: 'Deployment',
        items: [
            { name: 'Digital Ocean', slug: 'digital-ocean' },
            { name: 'AWS', slug: 'amazon-aws' }
        ]
    }
];

export default function Technologies() {
    const [activeTab, setActiveTab] = useState('ai');
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const activeContent = categories.find(cat => cat.id === activeTab);

    // Auto-scroll the active tab into view on mobile
    useEffect(() => {
        const activeElement = document.getElementById(`tab-${activeTab}`);
        if (activeElement && scrollContainerRef.current) {
            const container = scrollContainerRef.current;
            const scrollLeft = activeElement.offsetLeft - (container.offsetWidth / 2) + (activeElement.offsetWidth / 2);
            container.scrollTo({ left: scrollLeft, behavior: 'smooth' });
        }
    }, [activeTab]);

    return (
        <section className="py-12 md:py-16 lg:py-20 bg-white relative overflow-hidden" id="technologies">
            <div className="max-w-[1200px] 2xl:max-w-[1320px] mx-auto px-5 w-full">
                <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16">
                    <h2 className="mb-4 md:mb-5" style={{ fontSize: '30px', fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.3, color: '#000000' }}>Technologies We Master</h2>
                    <p className="section-desc mx-auto">
                        We leverage cutting-edge technologies to build future-ready solutions.
                        Our expertise spans across AI, modern web frameworks, and robust architectures.
                    </p>
                </div>

                {/* Tab Menu - Mobile Optimized */}
                <div className="relative mb-10 md:mb-16">
                    {/* Visual cues for scrolling on small screens */}
                    <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-white to-transparent z-10 lg:hidden pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white to-transparent z-10 lg:hidden pointer-events-none"></div>

                    <div
                        ref={scrollContainerRef}
                        className="flex overflow-x-auto pb-4 scrollbar-hide no-scrollbar snap-x snap-mandatory lg:justify-center"
                    >
                        <div className="inline-flex bg-gray-50/50 p-1.5 rounded-2xl md:rounded-full border border-gray-100 whitespace-nowrap mx-auto">
                            {categories.map((cat) => (
                                <button
                                    key={cat.id}
                                    id={`tab-${cat.id}`}
                                    className={`py-2 scale-90 md:scale-100 px-5 md:py-3 md:px-8 text-[13px] md:text-[15px] font-bold rounded-xl md:rounded-full cursor-pointer transition-all duration-300 snap-center ${activeTab === cat.id
                                        ? 'bg-primary text-white shadow-lg shadow-primary/25 translate-y-[-1px]'
                                        : 'text-gray-400 hover:text-dark'
                                        }`}
                                    onClick={() => setActiveTab(cat.id)}
                                >
                                    {cat.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="min-h-[180px]">
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-5">
                        {activeContent?.items.map((item, index) => (
                            <div
                                key={`${item.name}-${activeTab}`}
                                className="group bg-white p-5 md:p-6 rounded-[20px] flex flex-col items-center justify-center gap-3 border border-gray-50 transition-all duration-500 ease-out animate-fadeInUp shadow-sm hover:-translate-y-2 hover:shadow-xl hover:border-primary/20"
                                style={{ animationDelay: `${index * 40}ms` }}
                            >
                                <div className="w-12 h-12 md:w-14 md:h-14 bg-gray-50/80 rounded-2xl flex items-center justify-center p-3 md:p-3.5 transition-all duration-300 group-hover:bg-primary/10 group-hover:rotate-3">
                                    <img
                                        src={`https://api.iconify.design/simple-icons:${item.slug}.svg?color=%23112b72`}
                                        alt={item.name}
                                        className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
                                        onError={(e) => {
                                            const target = e.target as HTMLImageElement;
                                            if (!target.src.includes('lucide')) {
                                                target.src = `https://api.iconify.design/lucide:cpu.svg?color=%23112b72`;
                                            }
                                        }}
                                    />
                                </div>
                                <span className="text-[15px] font-medium text-dark text-center tracking-tight">{item.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
