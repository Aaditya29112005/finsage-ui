import { Link } from "react-router-dom";
import { Twitter, Linkedin, Github, Mail } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-navy-900 border-t border-white/5 pt-20 pb-10">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="space-y-4">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-cyan to-neon-blue flex items-center justify-center">
                                <span className="text-navy-900 font-bold text-lg">F</span>
                            </div>
                            <span className="text-xl font-bold text-white">Finsage</span>
                        </Link>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            The next generation of personal finance. Powered by AI, secured by blockchain technology.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Platform</h4>
                        <ul className="space-y-4 text-sm text-slate-400">
                            <li><Link to="/dashboard" className="hover:text-neon-cyan transition-colors">Dashboard</Link></li>
                            <li><Link to="/analytics" className="hover:text-neon-cyan transition-colors">Analytics</Link></li>
                            <li><Link to="/advisor" className="hover:text-neon-cyan transition-colors">AI Advisor</Link></li>
                            <li><Link to="/pricing" className="hover:text-neon-cyan transition-colors">Pricing</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Company</h4>
                        <ul className="space-y-4 text-sm text-slate-400">
                            <li><Link to="/about" className="hover:text-neon-cyan transition-colors">About Us</Link></li>
                            <li><Link to="/careers" className="hover:text-neon-cyan transition-colors">Careers</Link></li>
                            <li><Link to="/blog" className="hover:text-neon-cyan transition-colors">Blog</Link></li>
                            <li><Link to="/contact" className="hover:text-neon-cyan transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Stay Updated</h4>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="bg-navy-800 border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-neon-cyan w-full"
                            />
                            <button className="bg-neon-cyan text-navy-900 px-4 py-2 rounded-lg font-bold hover:bg-neon-cyan/90 transition-colors">
                                Go
                            </button>
                        </div>
                        <div className="flex gap-4 mt-6">
                            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
                            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
                            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
                            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Mail className="w-5 h-5" /></a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
                    <p>© 2024 Finsage AI. All rights reserved.</p>
                    <div className="flex gap-8">
                        <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
