import Image from 'next/image';

export default function About() {
    return (
        <section className="py-12 md:py-16 lg:py-20 bg-[#f8fafc] relative overflow-hidden" id="about">
            {/* Background Decoration */}
            <div className="absolute inset-0 opacity-[0.4]" style={{ backgroundImage: 'radial-gradient(#22c55e 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}></div>

            <div className="max-w-[1200px] 2xl:max-w-[1320px] mx-auto px-5 w-full relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] items-center gap-12 lg:gap-16 xl:gap-24">
                    <div className="relative order-2 lg:order-1">
                        {/* Modular Ecosystem Stack */}
                        <div className="relative mx-auto lg:mx-0 w-full max-w-[500px] aspect-square flex items-center justify-center">

                            {/* Central Hub Connector */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-[1px] h-[300px] bg-gradient-to-b from-transparent via-primary/30 to-transparent"></div>
                                <div className="w-[300px] h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
                            </div>

                            {/* Card 1: The Core (Background) */}
                            <div className="absolute top-[10%] left-[15%] w-[240px] p-5 rounded-3xl bg-white/40 backdrop-blur-xl border border-white/60 shadow-xl -rotate-6 z-10 transition-transform hover:scale-105 duration-500">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-xl bg-dark text-white flex items-center justify-center font-bold">01</div>
                                    <div className="h-2 w-20 bg-dark/10 rounded-full"></div>
                                </div>
                                <div className="space-y-2">
                                    <div className="h-1.5 w-full bg-dark/5 rounded-full"></div>
                                    <div className="h-1.5 w-[80%] bg-dark/5 rounded-full"></div>
                                </div>
                                <div className="mt-4 flex justify-end">
                                    <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                                    </div>
                                </div>
                            </div>

                            {/* Card 2: AI Intelligence (Middle) */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] p-6 rounded-[32px] bg-dark text-white shadow-2xl z-30 transition-transform hover:scale-105 duration-500">
                                <div className="flex items-center justify-between mb-6">
                                    <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center text-primary">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0012 18.75c-1.03 0-1.9.4-2.593 1.026l-.547-.547z" /></svg>
                                    </div>
                                    <span className="text-[10px] font-mono text-primary uppercase tracking-[0.2em]">Active_Layer</span>
                                </div>
                                <h3 className="text-lg font-bold mb-2">Cognitive Core</h3>
                                <p className="text-xs text-white/50 leading-relaxed mb-4">Autonomous decision-making engine & neural processing unit.</p>
                                <div className="flex gap-1">
                                    {[0, 1, 2, 3, 4, 5].map(i => <div key={i} className="flex-1 h-3 rounded-sm bg-white/5 overflow-hidden">
                                        <div className="h-full bg-primary/40 animate-pulse" style={{ animationDelay: `${i * 0.2}s`, width: `${30 + (i * 10)}%` }}></div>
                                    </div>)}
                                </div>
                            </div>

                            {/* Card 3: Global Scale (Foreground) */}
                            <div className="absolute bottom-[12%] right-[10%] w-[220px] p-5 rounded-3xl bg-white/80 backdrop-blur-md border border-white shadow-xl rotate-3 z-40 transition-transform hover:scale-105 duration-500">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9h18" /></svg>
                                    </div>
                                    <div className="text-[10px] font-bold text-dark uppercase tracking-wider">Edge Deployment</div>
                                </div>
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center">
                                        <div className="h-1 w-16 bg-gray-100 rounded-full"></div>
                                        <div className="text-[9px] font-mono text-gray-400">99.9% Up</div>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <div className="h-1 w-20 bg-gray-100 rounded-full"></div>
                                        <div className="text-[9px] font-mono text-gray-400">Global</div>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Blobs */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/5 rounded-full blur-[100px] -z-10 animate-pulse"></div>
                        </div>
                    </div>

                    <div className="order-1 lg:order-2">
                        <h2 className="mb-6 lg:mb-8" style={{ fontSize: '30px', fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.3, color: '#000000' }}>
                            Building the Future <br />
                            With Modern Engineering.
                        </h2>
                        <p className="text-base md:text-lg leading-relaxed text-gray-600 mb-8 lg:mb-10">
                            PixelCodes is a dynamic technology startup born from the desire to push the boundaries
                            of what's possible. We specialize in rapid development and intelligent engineering,
                            helping visionaries transform their most ambitious ideas into market-ready digital realities.
                        </p>

                        <div className="space-y-6 lg:space-y-10 mt-10">
                            {[
                                { title: 'Rapid Prototyping', desc: 'Accelerated development cycles powered by an agile engineering DNA.', icon: '⚡' },
                                { title: 'AI-First Intelligence', desc: 'Embedding neural capabilities to future-proof your digital landscape.', icon: '🧠' },
                                { title: 'Scalable Ecosystems', desc: 'Architecting for the long haul with extreme precision and modularity.', icon: '🚀' }
                            ].map((benefit, i) => (
                                <div key={i} className="group relative pl-8">
                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-gray-100 rounded-full group-hover:bg-primary transition-colors duration-300"></div>
                                    <div className="flex items-start gap-3 mb-1">
                                        <span className="text-xl">{benefit.icon}</span>
                                        <h4 className="text-lg md:text-xl font-bold text-dark">{benefit.title}</h4>
                                    </div>
                                    <p className="text-sm md:text-base text-gray-500 leading-relaxed max-w-lg">{benefit.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
