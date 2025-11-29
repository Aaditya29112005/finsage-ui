import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { ArrowRight, PlayCircle } from "lucide-react";
import bitcoinCube from "@/assets/bitcoin_cube.jpg"; // Placeholder for 3D element

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(contentRef.current?.children || [], {
        y: 50,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        delay: 0.5,
      });

      gsap.from(imageRef.current, {
        x: 100,
        opacity: 0,
        duration: 1.5,
        ease: "power3.out",
        delay: 0.2,
      });

      gsap.to(imageRef.current, {
        y: -30,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-neon-cyan/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-neon-purple/5 rounded-full blur-[120px]" />

      <div className="container px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div ref={contentRef} className="space-y-8 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-navy-800/50 border border-neon-cyan/20 text-neon-cyan text-sm font-medium backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-cyan opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-cyan"></span>
              </span>
              The Future of Personal Finance
            </div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] text-white">
              Master Your Money with <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-purple glow-text">
                AI Precision
              </span>
            </h1>

            <p className="text-xl text-slate-400 leading-relaxed max-w-lg">
              Finsage is the ultimate AI-powered financial guardian. Track, plan, and grow your wealth with futuristic insights and blockchain-grade security.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button
                size="lg"
                className="h-14 px-8 text-lg rounded-full bg-neon-cyan text-navy-900 hover:bg-neon-cyan/90 shadow-[0_0_20px_-5px_rgba(100,255,218,0.5)] font-bold"
              >
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="h-14 px-8 text-lg rounded-full border-white/10 text-white hover:bg-white/5 hover:text-neon-cyan hover:border-neon-cyan/50 transition-all"
              >
                <PlayCircle className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>

            <div className="pt-8 flex items-center gap-8 text-sm text-slate-400">
              <div>
                <p className="text-2xl font-bold text-white">₹1B+</p>
                <p>Assets Tracked</p>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div>
                <p className="text-2xl font-bold text-white">500K+</p>
                <p>Smart Users</p>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div ref={imageRef} className="relative hidden lg:block h-[600px] w-full">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-full h-full max-w-[500px] max-h-[500px] perspective-1000">
                <div className="absolute inset-0 bg-gradient-to-tr from-neon-cyan/20 to-neon-purple/20 rounded-full blur-3xl animate-pulse" />
                {/* Placeholder for 3D Object - Using CSS 3D Cube or Image */}
                <img
                  src={bitcoinCube}
                  alt="Future Finance"
                  className="relative w-full h-full object-contain drop-shadow-[0_0_50px_rgba(100,255,218,0.2)]"
                />
                {/* Floating Elements */}
                <div className="absolute top-10 right-10 p-4 glass rounded-xl animate-float" style={{ animationDelay: "1s" }}>
                  <div className="text-neon-cyan font-bold">+24.5%</div>
                  <div className="text-xs text-slate-400">Portfolio Growth</div>
                </div>
                <div className="absolute bottom-20 left-0 p-4 glass rounded-xl animate-float" style={{ animationDelay: "2s" }}>
                  <div className="text-neon-purple font-bold">₹12,450</div>
                  <div className="text-xs text-slate-400">Monthly Savings</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
