import Link from 'next/link';
import PrototypeCarousel from './PrototypeCarousel';

export default function Hero() {
    return (
        <section className="pt-8 pb-12 md:pb-16 lg:pb-20 bg-gradient-to-b from-gray-50/50 to-white overflow-hidden">
            <div className="max-w-[1200px] 2xl:max-w-[1320px] mx-auto px-5 w-full">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16 xl:gap-24">
                    <div className="flex-1 flex flex-col text-center lg:text-left lg:-translate-y-6">
                        <h1 className="text-4xl md:text-5xl lg:text-[56px] xl:text-[68px] leading-[1.05] font-extrabold text-dark mb-6 lg:mb-8 tracking-[-0.03em]">
                            Imagine. <br />
                            <span className="text-primary italic">Engineer.</span><br /> Transform.
                        </h1>

                        <div className="max-w-xl mx-auto lg:mx-0 relative">
                            <p className="text-lg md:text-xl text-dark/70 font-medium leading-relaxed">
                                We transform ideas into <span className="text-dark font-bold">scalable</span> and <span className="relative inline-block text-primary font-bold">AI-powered<span className="absolute bottom-1 left-0 w-full h-2 bg-primary/10 -z-10"></span></span> intelligent digital solutions.
                            </p>
                        </div>
                    </div>

                    <div className="flex-1 relative flex justify-center items-center w-full min-h-[420px] lg:min-h-[500px]">
                        {/* Decorative Orbs */}
                        <div className="absolute w-[300px] h-[300px] bg-[#22c55e]/20 blur-[100px] rounded-full -top-10 -right-10 animate-blob"></div>
                        <div className="absolute w-[250px] h-[250px] bg-blue-500/10 blur-[80px] rounded-full -bottom-10 -left-10 animate-blob animation-delay-2000"></div>

                        {/* Prototype Carousel */}
                        <PrototypeCarousel />
                    </div>
                </div>
            </div>
        </section>
    );
}