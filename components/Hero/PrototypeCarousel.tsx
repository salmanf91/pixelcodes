"use client";

import { useState, useEffect } from "react";

const services = [
    {
        id: 0,
        label: "AI & ML",
        accent: "#22c55e",
        bg: "linear-gradient(135deg, #0a1628 0%, #112b72 100%)",
    },
    {
        id: 1,
        label: "Web Development",
        accent: "#3b82f6",
        bg: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
    },
    {
        id: 2,
        label: "Mobile Apps",
        accent: "#22c55e",
        bg: "linear-gradient(135deg, #0c1220 0%, #172554 100%)",
    },
    {
        id: 3,
        label: "E-Commerce",
        accent: "#3b82f6",
        bg: "linear-gradient(135deg, #0f172a 0%, #112b72 100%)",
    },
    {
        id: 4,
        label: "Custom Software",
        accent: "#22c55e",
        bg: "linear-gradient(135deg, #0a1628 0%, #112b72 100%)",
    },
    {
        id: 5,
        label: "Cloud & DevOps",
        accent: "#3b82f6",
        bg: "linear-gradient(135deg, #0f172a 0%, #112b72 100%)",
    },
];

/* ── AI & ML Wireframe ── */
function AIWireframe({ accent }: { accent: string }) {
    return (
        <div className="p-5 space-y-4 h-[380px] overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg" style={{ background: accent }}></div>
                    <div className="h-2.5 rounded-full w-20" style={{ background: `${accent}40` }}></div>
                </div>
                <div className="flex gap-2">
                    <div className="h-2 rounded-full w-8 bg-white/10"></div>
                    <div className="h-2 rounded-full w-8 bg-white/10"></div>
                </div>
            </div>

            {/* Neural Network Visualization */}
            <div className="relative h-[140px] flex items-center justify-center">
                <svg viewBox="0 0 200 100" className="w-full h-full opacity-80">
                    {/* Nodes Layer 1 */}
                    {[20, 40, 60, 80].map((y, i) => (
                        <circle key={`l1-${i}`} cx="30" cy={y} r="6" fill={accent} opacity={0.8} className="wf-icon" style={{ animationDelay: `${i * 0.2}s` }} />
                    ))}
                    {/* Nodes Layer 2 */}
                    {[25, 50, 75].map((y, i) => (
                        <circle key={`l2-${i}`} cx="100" cy={y} r="7" fill={accent} opacity={0.6} className="wf-icon" style={{ animationDelay: `${0.8 + i * 0.2}s` }} />
                    ))}
                    {/* Nodes Layer 3 */}
                    {[35, 65].map((y, i) => (
                        <circle key={`l3-${i}`} cx="170" cy={y} r="8" fill={accent} opacity={0.9} className="wf-icon" style={{ animationDelay: `${1.4 + i * 0.2}s` }} />
                    ))}
                    {/* Connections */}
                    {[20, 40, 60, 80].map((y1) =>
                        [25, 50, 75].map((y2, j) => (
                            <line key={`c1-${y1}-${j}`} x1="36" y1={y1} x2="93" y2={y2} stroke={accent} strokeWidth="0.5" opacity={0.2} />
                        ))
                    )}
                    {[25, 50, 75].map((y1) =>
                        [35, 65].map((y2, j) => (
                            <line key={`c2-${y1}-${j}`} x1="107" y1={y1} x2="162" y2={y2} stroke={accent} strokeWidth="0.5" opacity={0.2} />
                        ))
                    )}
                </svg>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-2">
                {["Accuracy", "Loss", "Epochs"].map((label, i) => (
                    <div key={label} className="rounded-lg p-2 bg-white/5 text-center">
                        <div className="text-[10px] text-white/40 mb-1">{label}</div>
                        <div className="wf-line h-3 rounded-full mx-auto w-[70%]" style={{ background: `${accent}60`, animationDelay: `${i * 0.3}s` }}></div>
                    </div>
                ))}
            </div>

            {/* Training Progress */}
            <div className="rounded-lg bg-white/5 p-2.5">
                <div className="flex justify-between mb-1.5">
                    <div className="text-[9px] text-white/40">Training Progress</div>
                    <div className="text-[9px]" style={{ color: accent }}>78%</div>
                </div>
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full rounded-full wf-line" style={{ width: '78%', background: accent, animationDelay: '0.5s' }}></div>
                </div>
            </div>
        </div>
    );
}

/* ── Web Development Wireframe ── */
function WebWireframe({ accent }: { accent: string }) {
    return (
        <div className="p-5 space-y-4 h-[380px] overflow-hidden">
            {/* Browser Chrome */}
            <div className="rounded-lg bg-white/5 px-3 py-2 flex items-center gap-2 border-b border-white/5">
                <div className="flex gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#ff5f57]"></span>
                    <span className="w-2 h-2 rounded-full bg-[#febc2e]"></span>
                    <span className="w-2 h-2 rounded-full bg-[#28c840]"></span>
                </div>
                <div className="flex-1 mx-4 h-4 bg-white/10 rounded-md"></div>
            </div>

            {/* Code Editor Split */}
            <div className="grid grid-cols-[1fr_1fr] rounded-lg overflow-hidden">
                {/* Code Side */}
                <div className="p-3 border-r border-white/5 space-y-1.5 bg-[#0d1117]">
                    <div className="text-[8px] text-white/20 mb-2 font-mono">index.tsx</div>
                    {[
                        { indent: 0, w: "60%", color: "#60a5fa" },
                        { indent: 1, w: "75%", color: accent },
                        { indent: 2, w: "55%", color: "#22c55e" },
                        { indent: 2, w: "70%", color: `${accent}80` },
                        { indent: 2, w: "45%", color: "#94a3b8" },
                        { indent: 1, w: "30%", color: "#60a5fa" },
                        { indent: 0, w: "20%", color: "#60a5fa" },
                        { indent: 0, w: "50%", color: accent },
                        { indent: 1, w: "65%", color: "#22c55e" },
                        { indent: 1, w: "40%", color: "#94a3b8" },
                    ].map((line, i) => (
                        <div key={i} className="flex items-center gap-1" style={{ paddingLeft: `${line.indent * 10}px` }}>
                            <span className="text-[7px] text-white/10 w-3 text-right">{i + 1}</span>
                            <div className="wf-line h-1.5 rounded-full" style={{ width: line.w, background: line.color, opacity: 0.6, animationDelay: `${i * 0.1}s` }}></div>
                        </div>
                    ))}
                </div>

                {/* Preview Side */}
                <div className="p-3 space-y-2.5 bg-white/[0.02]">
                    <div className="text-[8px] text-white/20 mb-2">Preview</div>
                    <div className="wf-line h-3 rounded-full w-[65%]" style={{ background: `${accent}50`, animationDelay: '0.2s' }}></div>
                    <div className="wf-line h-2 rounded-full w-[80%] bg-white/10" style={{ animationDelay: '0.4s' }}></div>
                    <div className="wf-btn w-16 h-5 rounded-md" style={{ background: accent, animationDelay: '0.6s' }}></div>
                    <div className="grid grid-cols-2 gap-1.5 mt-2">
                        {[0, 1, 2, 3].map(i => (
                            <div key={i} className="wf-card rounded-md p-1.5 bg-white/5 space-y-1" style={{ animationDelay: `${0.8 + i * 0.1}s` }}>
                                <div className="w-full h-6 rounded bg-white/5"></div>
                                <div className="h-1 bg-white/10 rounded-full w-[70%]"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

/* ── Mobile App Wireframe ── */
function MobileWireframe({ accent }: { accent: string }) {
    return (
        <div className="p-4 h-[380px] overflow-hidden flex gap-3">
            {/* Code / Simulator Panel */}
            <div className="flex-1 rounded-xl overflow-hidden border border-white/10 bg-[#0d1117] flex flex-col">
                {/* IDE Header */}
                <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/5 bg-white/[0.03]">
                    <span className="w-2 h-2 rounded-full bg-[#ff5f57]"></span>
                    <span className="w-2 h-2 rounded-full bg-[#febc2e]"></span>
                    <span className="w-2 h-2 rounded-full bg-[#28c840]"></span>
                    <span className="text-[7px] text-white/20 ml-2 font-mono">App.tsx</span>
                </div>
                {/* Code Lines */}
                <div className="p-3 space-y-1.5 flex-1">
                    {[
                        { indent: 0, w: "55%", color: "#60a5fa" },
                        { indent: 1, w: "70%", color: accent },
                        { indent: 2, w: "50%", color: "#22c55e" },
                        { indent: 2, w: "65%", color: `${accent}80` },
                        { indent: 2, w: "40%", color: "#94a3b8" },
                        { indent: 1, w: "25%", color: "#60a5fa" },
                        { indent: 0, w: "60%", color: accent },
                        { indent: 1, w: "45%", color: "#22c55e" },
                        { indent: 2, w: "55%", color: "#94a3b8" },
                        { indent: 2, w: "35%", color: `${accent}60` },
                        { indent: 1, w: "20%", color: "#60a5fa" },
                        { indent: 0, w: "30%", color: "#60a5fa" },
                    ].map((line, i) => (
                        <div key={i} className="flex items-center gap-1" style={{ paddingLeft: `${line.indent * 8}px` }}>
                            <span className="text-[6px] text-white/10 w-2.5 text-right font-mono">{i + 1}</span>
                            <div className="wf-line h-1 rounded-full" style={{ width: line.w, background: line.color, opacity: 0.5, animationDelay: `${i * 0.08}s` }}></div>
                        </div>
                    ))}
                </div>
                {/* Terminal section */}
                <div className="border-t border-white/5 p-2 space-y-1">
                    <div className="text-[6px] text-white/20 font-mono">▶ Running on device...</div>
                    <div className="flex items-center gap-1">
                        <span className="text-[6px]" style={{ color: '#28c840' }}>✓</span>
                        <div className="wf-line h-1 rounded-full w-[60%]" style={{ background: '#28c84060', animationDelay: '1s' }}></div>
                    </div>
                    <div className="flex items-center gap-1">
                        <span className="text-[6px]" style={{ color: accent }}>⟳</span>
                        <div className="wf-line h-1 rounded-full w-[40%]" style={{ background: `${accent}40`, animationDelay: '1.2s' }}></div>
                    </div>
                </div>
            </div>

            {/* Phone Device */}
            <div className="w-[130px] shrink-0 rounded-[24px] border-[3px] overflow-hidden shadow-xl self-center" style={{ borderColor: `${accent}30`, background: `linear-gradient(180deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.2) 100%)` }}>
                {/* Notch */}
                <div className="flex justify-center pt-1.5 pb-0.5">
                    <div className="w-10 h-2.5 rounded-full" style={{ background: `${accent}15` }}></div>
                </div>

                {/* App Content */}
                <div className="px-2 pb-2 space-y-1.5">
                    {/* Header */}
                    <div className="flex items-center justify-between py-0.5">
                        <div className="wf-line h-2 rounded-full w-10" style={{ background: `${accent}60`, animationDelay: '0.3s' }}></div>
                        <div className="w-3.5 h-3.5 rounded-full" style={{ background: `${accent}30` }}></div>
                    </div>

                    {/* Hero Card */}
                    <div className="wf-card rounded-md p-1.5 space-y-1" style={{ background: `${accent}15`, animationDelay: '0.5s' }}>
                        <div className="h-8 rounded" style={{ background: `${accent}20` }}></div>
                        <div className="h-1 rounded-full w-[70%]" style={{ background: `${accent}40` }}></div>
                    </div>

                    {/* Action Row */}
                    <div className="grid grid-cols-3 gap-0.5">
                        {[0, 1, 2].map(i => (
                            <div key={i} className="wf-card flex flex-col items-center gap-0.5 p-1 rounded bg-white/5" style={{ animationDelay: `${0.7 + i * 0.1}s` }}>
                                <div className="wf-icon w-3 h-3 rounded" style={{ background: `${accent}30`, animationDelay: `${0.8 + i * 0.1}s` }}></div>
                                <div className="h-0.5 rounded-full w-5 bg-white/10"></div>
                            </div>
                        ))}
                    </div>

                    {/* List Items */}
                    {[0, 1, 2].map(i => (
                        <div key={i} className="wf-card flex items-center gap-1.5 p-1 rounded bg-white/5" style={{ animationDelay: `${1 + i * 0.1}s` }}>
                            <div className="w-5 h-5 rounded shrink-0" style={{ background: `${accent}20` }}></div>
                            <div className="flex-1 space-y-0.5">
                                <div className="h-1 bg-white/15 rounded-full w-[80%]"></div>
                                <div className="h-0.5 bg-white/5 rounded-full w-[55%]"></div>
                            </div>
                        </div>
                    ))}

                    {/* Bottom Nav */}
                    <div className="flex justify-around pt-1 border-t border-white/5">
                        {[0, 1, 2, 3].map(i => (
                            <div key={i} className="w-3 h-3 rounded wf-icon" style={{ background: i === 0 ? `${accent}50` : 'rgba(255,255,255,0.08)', animationDelay: `${1.3 + i * 0.1}s` }}></div>
                        ))}
                    </div>
                </div>

                {/* Home Indicator */}
                <div className="flex justify-center pb-1">
                    <div className="w-8 h-0.5 rounded-full bg-white/20"></div>
                </div>
            </div>
        </div>
    );
}

/* ── E-Commerce Wireframe ── */
function EcommerceWireframe({ accent }: { accent: string }) {
    return (
        <div className="p-5 space-y-4 h-[380px] overflow-hidden">
            {/* Top Bar */}
            <div className="flex items-center justify-between">
                <div className="wf-line h-3 rounded-full w-16" style={{ background: `${accent}60`, animationDelay: '0s' }}></div>
                <div className="flex items-center gap-3">
                    <div className="h-3 rounded-full w-24 bg-white/10"></div>
                    <div className="relative">
                        <div className="w-5 h-5 rounded-md bg-white/10"></div>
                        <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full text-[6px] flex items-center justify-center text-white" style={{ background: accent }}>3</div>
                    </div>
                </div>
            </div>

            {/* Featured Banner */}
            <div className="wf-card rounded-xl h-16 flex items-center px-4 gap-3" style={{ background: `${accent}15`, animationDelay: '0.2s' }}>
                <div className="flex-1 space-y-1.5">
                    <div className="h-2.5 rounded-full w-[60%]" style={{ background: `${accent}50` }}></div>
                    <div className="h-1.5 rounded-full w-[80%] bg-white/10"></div>
                </div>
                <div className="w-10 h-10 rounded-lg" style={{ background: `${accent}25` }}></div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-3 gap-2">
                {[0, 1, 2, 3, 4, 5].map(i => (
                    <div key={i} className="wf-card rounded-lg bg-white/5 overflow-hidden" style={{ animationDelay: `${0.4 + i * 0.1}s` }}>
                        <div className="h-14 w-full" style={{ background: `${accent}${10 + i * 3}` }}></div>
                        <div className="p-1.5 space-y-1">
                            <div className="h-1.5 bg-white/15 rounded-full w-[80%]"></div>
                            <div className="h-1.5 rounded-full w-[50%]" style={{ background: `${accent}40` }}></div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Cart Summary */}
            <div className="flex items-center justify-between rounded-lg p-2.5 bg-white/5">
                <div className="space-y-1">
                    <div className="text-[8px] text-white/30">Total</div>
                    <div className="wf-line h-2.5 rounded-full w-14" style={{ background: `${accent}50`, animationDelay: '1s' }}></div>
                </div>
                <div className="wf-btn px-4 py-1.5 rounded-md text-[8px] text-white font-bold" style={{ background: accent }}>Checkout</div>
            </div>
        </div>
    );
}

/* ── Custom Software Wireframe ── */
function DashboardWireframe({ accent }: { accent: string }) {
    return (
        <div className="p-5 space-y-4 h-[380px] overflow-hidden">
            {/* Sidebar + Main */}
            <div className="grid grid-cols-[48px_1fr] h-[336px] rounded-lg overflow-hidden">
                {/* Sidebar */}
                <div className="bg-white/5 border-r border-white/5 py-3 flex flex-col items-center gap-3">
                    <div className="w-6 h-6 rounded-lg" style={{ background: accent }}></div>
                    <div className="w-[1px] h-3 bg-white/10"></div>
                    {[0, 1, 2, 3, 4].map(i => (
                        <div key={i} className="wf-icon w-5 h-5 rounded-md" style={{ background: i === 0 ? `${accent}40` : 'rgba(255,255,255,0.06)', animationDelay: `${i * 0.15}s` }}></div>
                    ))}
                </div>

                {/* Main Content */}
                <div className="p-3 space-y-3">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                        <div className="wf-line h-3 w-24 rounded-full" style={{ background: `${accent}40`, animationDelay: '0s' }}></div>
                        <div className="w-5 h-5 rounded-full bg-white/10"></div>
                    </div>

                    {/* Stats Row */}
                    <div className="grid grid-cols-3 gap-2">
                        {[0, 1, 2].map(i => (
                            <div key={i} className="wf-card rounded-lg bg-white/5 p-2 space-y-1" style={{ animationDelay: `${0.2 + i * 0.1}s` }}>
                                <div className="text-[7px] text-white/25">Metric</div>
                                <div className="wf-line h-3 rounded-full w-[60%]" style={{ background: `${accent}50`, animationDelay: `${0.3 + i * 0.1}s` }}></div>
                                <div className="h-1 bg-white/8 rounded-full w-[80%]"></div>
                            </div>
                        ))}
                    </div>

                    {/* Chart */}
                    <div className="rounded-lg bg-white/5 p-2.5">
                        <div className="flex items-end gap-1 h-16">
                            {[30, 55, 40, 70, 50, 85, 60, 75, 45, 90, 65, 80].map((h, i) => (
                                <div
                                    key={i}
                                    className="flex-1 rounded-t-sm wf-line"
                                    style={{
                                        height: `${h}%`,
                                        background: i === 9 ? accent : `${accent}25`,
                                        animationDelay: `${0.5 + i * 0.06}s`,
                                    }}
                                ></div>
                            ))}
                        </div>
                    </div>

                    {/* Table */}
                    <div className="space-y-1">
                        {[0, 1, 2].map(i => (
                            <div key={i} className="wf-card flex items-center gap-2 rounded-md bg-white/[0.03] p-1.5" style={{ animationDelay: `${1 + i * 0.1}s` }}>
                                <div className="w-4 h-4 rounded-md" style={{ background: `${accent}20` }}></div>
                                <div className="h-1.5 bg-white/10 rounded-full flex-1"></div>
                                <div className="h-1.5 rounded-full w-8" style={{ background: `${accent}30` }}></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

/* ── Cloud & DevOps Wireframe ── */
function CloudWireframe({ accent }: { accent: string }) {
    return (
        <div className="p-5 space-y-4 h-[380px] overflow-hidden">
            {/* Header */}
            <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-md" style={{ background: accent }}></div>
                <div className="wf-line h-2.5 rounded-full w-20" style={{ background: `${accent}40`, animationDelay: '0s' }}></div>
            </div>

            {/* Pipeline */}
            <div className="flex items-center gap-1.5">
                {["Build", "Test", "Deploy", "Monitor"].map((step, i) => (
                    <div key={step} className="flex items-center gap-1.5 flex-1">
                        <div className="wf-card flex-1 rounded-lg p-2 text-center" style={{ background: i < 3 ? `${accent}15` : 'rgba(255,255,255,0.04)', animationDelay: `${0.2 + i * 0.15}s` }}>
                            <div className="wf-icon w-4 h-4 rounded-md mx-auto mb-1" style={{ background: i < 3 ? `${accent}40` : 'rgba(255,255,255,0.08)', animationDelay: `${0.3 + i * 0.15}s` }}></div>
                            <div className="text-[7px]" style={{ color: i < 3 ? accent : 'rgba(255,255,255,0.2)' }}>{step}</div>
                        </div>
                        {i < 3 && <div className="text-white/15 text-[10px]">→</div>}
                    </div>
                ))}
            </div>

            {/* Terminal */}
            <div className="rounded-lg bg-black/40 border border-white/5 overflow-hidden">
                <div className="flex items-center gap-1 px-2.5 py-1.5 border-b border-white/5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff5f57]"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#febc2e]"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#28c840]"></span>
                    <span className="text-[7px] text-white/20 ml-2">terminal</span>
                </div>
                <div className="p-2.5 space-y-1 font-mono">
                    {[
                        { prefix: "$", text: "60%", color: accent },
                        { prefix: "✓", text: "50%", color: "#28c840" },
                        { prefix: "$", text: "70%", color: accent },
                        { prefix: "⟳", text: "40%", color: "#febc2e" },
                    ].map((line, i) => (
                        <div key={i} className="flex items-center gap-1.5">
                            <span className="text-[7px]" style={{ color: line.color }}>{line.prefix}</span>
                            <div className="wf-line h-1.5 rounded-full" style={{ width: line.text, background: `${line.color}40`, animationDelay: `${0.5 + i * 0.15}s` }}></div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Infrastructure */}
            <div className="grid grid-cols-3 gap-2">
                {["Server", "DB", "CDN"].map((item, i) => (
                    <div key={item} className="wf-card rounded-lg bg-white/5 p-2 text-center" style={{ animationDelay: `${1 + i * 0.1}s` }}>
                        <div className="wf-icon w-6 h-6 rounded-lg mx-auto mb-1" style={{ background: `${accent}20`, animationDelay: `${1.1 + i * 0.1}s` }}></div>
                        <div className="text-[7px] text-white/30">{item}</div>
                        <div className="mt-1 h-1 rounded-full mx-auto w-8" style={{ background: `${accent}40` }}></div>
                    </div>
                ))}
            </div>
        </div>
    );
}

const wireframes = [AIWireframe, WebWireframe, MobileWireframe, EcommerceWireframe, DashboardWireframe, CloudWireframe];

export default function PrototypeCarousel() {
    const [active, setActive] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setActive((prev) => (prev + 1) % services.length);
        }, 4000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="relative w-full h-full flex flex-col items-center justify-center z-10">
            {/* Slides */}
            <div className="relative w-full max-w-[480px] h-[380px]">
                {services.map(({ id, accent, bg }) => {
                    const WireframeComponent = wireframes[id];
                    return (
                        <div
                            key={id}
                            className="absolute inset-0 transition-all duration-700 ease-in-out"
                            style={{
                                opacity: active === id ? 1 : 0,
                                transform: active === id ? 'scale(1) translateY(0)' : 'scale(0.92) translateY(12px)',
                                pointerEvents: active === id ? 'auto' : 'none',
                            }}
                        >
                            <div
                                className="rounded-2xl overflow-hidden shadow-2xl border border-white/10"
                                style={{ background: bg }}
                            >
                                <WireframeComponent accent={accent} />
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Indicators + Active Label */}
            <div className="flex flex-col items-center gap-2 mt-5">
                <div className="flex items-center gap-2">
                    {services.map(({ id, accent: dotColor }) => (
                        <button
                            key={id}
                            onClick={() => setActive(id)}
                            className="transition-all duration-300 rounded-full"
                            style={{
                                width: active === id ? 24 : 8,
                                height: 8,
                                background: active === id ? dotColor : '#d1d5db',
                            }}
                            aria-label={services[id].label}
                        />
                    ))}
                </div>
                <span
                    className="text-[12px] font-semibold tracking-wide transition-all duration-300"
                    style={{ color: services[active].accent }}
                >
                    {services[active].label}
                </span>
            </div>
        </div>
    );
}
