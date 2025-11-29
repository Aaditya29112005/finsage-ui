import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
    { label: "Total Value Locked", value: "₹500M+" },
    { label: "Total Users", value: "120K+" },
    { label: "Daily Transactions", value: "50K+" },
    { label: "Supported Assets", value: "25+" },
];

const StatsSection = () => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Horizontal scroll effect for stats
            gsap.to(containerRef.current, {
                x: () => -(containerRef.current?.scrollWidth || 0) + window.innerWidth,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1,
                },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="py-24 overflow-hidden bg-background border-y border-white/5"
        >
            <div className="container px-4 mb-12">
                <h2 className="text-3xl md:text-5xl font-bold text-center">
                    Trusted by the <span className="text-primary">Community</span>
                </h2>
            </div>

            <div
                ref={containerRef}
                className="flex items-center gap-12 md:gap-24 px-4 w-max"
            >
                {[...stats, ...stats].map((stat, index) => (
                    <div key={index} className="flex flex-col items-center justify-center min-w-[200px]">
                        <span className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-foreground to-foreground/20">
                            {stat.value}
                        </span>
                        <span className="text-lg md:text-xl text-muted-foreground mt-2 uppercase tracking-wider">
                            {stat.label}
                        </span>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default StatsSection;
