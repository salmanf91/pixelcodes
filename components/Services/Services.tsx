"use client";

import { BrainCircuit, Code, Globe, Laptop, Smartphone, ShoppingCart, CircleCheck } from '../Icons';

const services = [
    {
        icon: <BrainCircuit size={40} />,
        title: 'AI Development',
        description: 'We build intelligent, data-driven systems that enhance automation, accuracy, and decision-making across business functions.',
        features: ['Generative AI Solutions', 'AI Chatbots & Virtual Assistants', 'Predictive Analytics & Machine Learning'],
        tech: ['OpenAI', 'Python']
    },
    {
        icon: <Code size={40} />,
        title: 'Software Development',
        description: 'From custom business tools to large-scale enterprise applications, we develop robust software that scales with your goals.',
        features: ['Custom Software Solutions', 'Enterprise Resource Planning (ERP)', 'Business Process Automation'],
        tech: ['Java', 'Python', 'Node.js']
    },
    {
        icon: <Globe size={40} />,
        title: 'Web Development',
        description: 'We craft secure, scalable, and AI-enhanced web platforms tailored to your operational and customer needs.',
        features: ['Progressive Web Apps (PWA)', 'Single Page Applications (SPA)', 'Enterprise Web Portals'],
        tech: ['React', 'Angular', 'Next.js', 'Vue.js']
    },
    {
        icon: <Laptop size={40} />,
        title: 'Web Application',
        description: 'We build fast, secure, and scalable web applications tailored to business workflows and user needs.',
        features: ['Custom Web Applications', 'Enterprise Portals', 'Frontend & Backend Development'],
        tech: ['React.js', 'Next.js', 'Node.js', 'Laravel']
    },
    {
        icon: <Smartphone size={40} />,
        title: 'Mobile Development',
        description: 'We build native and cross-platform mobile applications engineered for performance, usability, and scalability.',
        features: ['Android & iOS Development', 'Cross-Platform Apps', 'AI-Integrated Mobile Solutions'],
        tech: ['React Native', 'Flutter', 'Swift']
    },
    {
        icon: <ShoppingCart size={40} />,
        title: 'eCommerce Solutions',
        description: 'Our eCommerce solutions combine conversion optimization, automation, and intelligent analytics for growth.',
        features: ['B2B/B2C Online Stores', 'Marketplace Platforms', 'AI Recommendation Systems'],
        tech: ['Shopify', 'Magento', 'WooCommerce', 'Laravel']
    }
];

export default function Services() {
    return (
        <section className="py-12 md:py-16 lg:py-20 bg-[#f8fafc] content-visibility-auto" id="services">
            <div className="max-w-[1200px] 2xl:max-w-[1320px] mx-auto px-5 w-full">
                <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
                    <h2 style={{ fontSize: '30px', fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.3, color: '#000000' }}>
                        We offer a wide range of services meeting your specific business needs
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                    {services.map((service, index) => (
                        <div key={index} className="group bg-white p-6 md:p-8 rounded-3xl border border-[#f0f0f0] transition-all duration-500 ease-[cubic-bezier(0.165,0.84,0.44,1)] flex flex-col hover:-translate-y-2.5 hover:shadow-2xl">
                            <div className="w-16 h-16 md:w-[70px] md:h-[70px] bg-[#f8f9fa] rounded-2xl flex items-center justify-center text-dark mb-6 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                                {service.icon}
                            </div>
                            <h3 className="text-xl md:text-2xl font-bold text-[#0a0a0a] mb-4 transition-colors duration-300">{service.title}</h3>
                            <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-6 flex-grow">{service.description}</p>

                            <ul className="space-y-2.5 mb-6">
                                {service.features.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-2.5 text-xs md:text-sm text-[#0a0a0a] font-medium">
                                        <CircleCheck size={16} className="text-[#22c55e] shrink-0" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <div className="flex flex-wrap gap-2 pt-5 border-t border-gray-100">
                                {service.tech.map((t, i) => (
                                    <span key={i} className="text-[10px] md:text-[12px] font-bold text-gray-400 bg-gray-50 px-2.5 py-1 rounded-md uppercase tracking-tight">{t}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
