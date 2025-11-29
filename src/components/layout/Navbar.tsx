import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Dashboard", path: "/dashboard" },
        { name: "Analytics", path: "/analytics" },
        { name: "Planner", path: "/planner" },
        { name: "AI Advisor", path: "/advisor" },
    ];

    return (
        <nav
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-navy-900/80 backdrop-blur-md border-b border-white/5" : "bg-transparent"
                }`}
        >
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-cyan to-neon-blue flex items-center justify-center group-hover:shadow-[0_0_20px_rgba(100,255,218,0.5)] transition-all duration-300">
                            <span className="text-navy-900 font-bold text-xl">F</span>
                        </div>
                        <span className="text-2xl font-bold tracking-tight text-white group-hover:text-neon-cyan transition-colors">
                            Finsage
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`text-sm font-medium transition-colors hover:text-neon-cyan ${location.pathname === link.path ? "text-neon-cyan" : "text-slate-300"
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* CTA Buttons */}
                    <div className="hidden md:flex items-center gap-4">
                        <Link to="/login" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                            Sign In
                        </Link>
                        <Button className="bg-neon-cyan text-navy-900 hover:bg-neon-cyan/90 font-bold rounded-full px-6">
                            Get Started
                        </Button>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden text-white"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden absolute top-20 left-0 w-full bg-navy-900/95 backdrop-blur-xl border-b border-white/10 p-4 flex flex-col gap-4 animate-accordion-down">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className="flex items-center justify-between p-4 rounded-lg hover:bg-white/5 text-slate-300 hover:text-neon-cyan transition-all"
                            onClick={() => setIsOpen(false)}
                        >
                            {link.name}
                            <ChevronRight className="w-4 h-4" />
                        </Link>
                    ))}
                    <div className="flex flex-col gap-3 mt-4">
                        <Button variant="outline" className="w-full border-white/10 text-white hover:bg-white/5">
                            Sign In
                        </Button>
                        <Button className="w-full bg-neon-cyan text-navy-900 hover:bg-neon-cyan/90 font-bold">
                            Get Started
                        </Button>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
