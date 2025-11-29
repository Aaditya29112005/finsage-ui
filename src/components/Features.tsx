import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Card } from "@/components/ui/card";
import {
  Brain,
  TrendingUp,
  Zap,
  PieChart,
  Shield,
  Sparkles,
} from "lucide-react";
import aiAdvisor from "@/assets/ai-advisor.jpg";
import forecasting from "@/assets/forecasting.jpg";

gsap.registerPlugin(ScrollTrigger);

const Features = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);

  const features = [
    {
      icon: Brain,
      title: "GPT-4 Financial Advisor",
      description:
        "Natural language insights and personalized recommendations powered by advanced AI",
      color: "primary",
    },
    {
      icon: TrendingUp,
      title: "Prophet Forecasting",
      description:
        "Income & expense predictions with 80% confidence intervals using ML models",
      color: "secondary",
    },
    {
      icon: Zap,
      title: "Real-time Analysis",
      description:
        "Instant anomaly detection and risk assessment for your finances",
      color: "accent",
    },
    {
      icon: PieChart,
      title: "RL Budget Optimizer",
      description:
        "PyTorch-powered neural network for intelligent budget allocation",
      color: "primary",
    },
    {
      icon: Shield,
      title: "Volatility Management",
      description:
        "Smart strategies for handling unpredictable gig economy income",
      color: "secondary",
    },
    {
      icon: Sparkles,
      title: "Self-Evolving System",
      description:
        "Continuously learning AI that adapts to your financial patterns",
      color: "accent",
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.from(titleRef.current, {
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
          end: "bottom 60%",
          toggleActions: "play none none reverse",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      // Staggered cards animation
      gsap.from(cardsRef.current?.children || [], {
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 75%",
          end: "bottom 50%",
          toggleActions: "play none none reverse",
        },
        y: 60,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
      });

      // Showcase image parallax and reveal
      gsap.from(showcaseRef.current, {
        scrollTrigger: {
          trigger: showcaseRef.current,
          start: "top 80%",
          end: "bottom 40%",
          scrub: 1,
        },
        y: 100,
        scale: 0.9,
        opacity: 0,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 md:py-32 relative">
      <div className="container px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2
            ref={titleRef}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Powered by{" "}
            <span className="text-gradient">Cutting-Edge AI</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Advanced machine learning models working together to guard your
            financial future
          </p>
        </div>

        {/* Features Grid */}
        <div
          ref={cardsRef}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="p-6 bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 group hover:shadow-lg hover:shadow-primary/10"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="space-y-2 flex-1">
                    <h3 className="text-xl font-semibold">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Showcase Section */}
        <div
          ref={showcaseRef}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          <div className="space-y-6">
            <h3 className="text-3xl md:text-5xl font-bold leading-tight">
              AI That Understands{" "}
              <span className="text-gradient">Your Journey</span>
            </h3>
            <p className="text-lg text-muted-foreground">
              Built specifically for gig workers and freelancers who face
              income volatility. Our AI learns your patterns, predicts your
              needs, and evolves with your financial journey.
            </p>
            <ul className="space-y-3">
              {[
                "Personalized financial recommendations",
                "Predictive income modeling",
                "Smart expense categorization",
                "Risk-aware budget planning",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="relative aspect-square rounded-2xl overflow-hidden">
                <img
                  src={aiAdvisor}
                  alt="AI Advisor"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
              </div>
              <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
                <p className="text-sm font-medium mb-1">AI Confidence</p>
                <p className="text-2xl font-bold text-primary">94.2%</p>
              </Card>
            </div>
            <div className="space-y-4 mt-8">
              <Card className="p-4 bg-card/50 backdrop-blur-sm border-secondary/20">
                <p className="text-sm font-medium mb-1">Active Users</p>
                <p className="text-2xl font-bold text-secondary">10K+</p>
              </Card>
              <div className="relative aspect-square rounded-2xl overflow-hidden">
                <img
                  src={forecasting}
                  alt="Forecasting Dashboard"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
