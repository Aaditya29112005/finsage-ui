import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Shield, Zap, PieChart, Brain } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const features = [
    {
        title: "Smart Tracking",
        description: "Automated income and expense tracking with AI categorization.",
        icon: Zap,
        color: "text-neon-cyan",
        bg: "bg-neon-cyan/10",
    },
    {
        title: "AI Insights",
        description: "Get personalized financial advice and spending optimization tips.",
        icon: Brain,
        color: "text-neon-purple",
        bg: "bg-neon-purple/10",
    },
    {
        title: "Secure Planning",
        description: "Bank-grade security for your budget plans and financial goals.",
        icon: Shield,
        color: "text-neon-blue",
        bg: "bg-neon-blue/10",
    },
    {
        title: "Visual Analytics",
        description: "Stunning charts and graphs to visualize your financial health.",
        icon: PieChart,
        color: "text-white",
        bg: "bg-white/10",
    },
];

const FeatureGrid = () => {
    const gridRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".feature-card", {
                y: 50,
                opacity: 0,
                stagger: 0.1,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: gridRef.current,
                    start: "top 80%",
                },
            });
        }, gridRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className="py-32 px-4 relative">
            <div className="container mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white">
                        Powered by <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-purple">Advanced AI</span>
                    </h2>
                    <p className="text-xl text-slate-400">
                        Everything you need to take full control of your financial future.
                    </p>
                </div>

                <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="feature-card group relative p-8 rounded-3xl glass-card overflow-hidden"
                        >
                            <div className={`w-14 h-14 rounded-2xl ${feature.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                                <feature.icon className={`w-7 h-7 ${feature.color}`} />
                            </div>

                            <h3 className="text-2xl font-bold mb-3 text-white">{feature.title}</h3>
                            <p className="text-slate-400 text-lg leading-relaxed">
                                {feature.description}
                            </p>

                            {/* Hover Glow Effect */}
                            <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-neon-cyan/20 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeatureGrid;
